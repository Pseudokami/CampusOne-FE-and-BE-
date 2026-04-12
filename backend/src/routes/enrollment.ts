import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/enrollment/history/:studentId - Get enrollment history for payment page
router.get('/history/:studentId', async (req, res) => {
  const { studentId } = req.params;
  try {
    const { data: studentAccount } = await supabase
      .from('student_accounts')
      .select('id')
      .eq('applicant_id', studentId)
      .maybeSingle();

    if (!studentAccount) return res.json([]);

    const { data, error } = await supabase
      .from('class_enrollments')
      .select(`
        id,
        enrollment_status,
        enrolled_at,
        class_assignments!inner(
          section,
          schedule,
          subjects!inner(code, name, units)
        )
      `)
      .eq('student_id', studentAccount.id)
      .order('enrolled_at', { ascending: false });

    if (error) throw error;

    res.json((data || []).map((e: any) => ({
      id: e.id,
      status: e.enrollment_status,
      enrolledAt: e.enrolled_at,
      subjectCode: e.class_assignments?.subjects?.code,
      subjectName: e.class_assignments?.subjects?.name,
      units: e.class_assignments?.subjects?.units ?? 0,
      section: e.class_assignments?.section,
      schedule: e.class_assignments?.schedule,
    })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/enrollment/offerings - Get subjects assigned to student's program (from curriculum)
router.get('/offerings', async (req, res) => {
  const { studentId, program, yearLevel } = req.query as { studentId?: string; program?: string; yearLevel?: string };
  
  try {
    // Get student's program and year level if not provided
    let studentProgram = program;
    let studentYearLevel = yearLevel ? parseInt(yearLevel) : undefined;
    
    if (studentId && (!program || !yearLevel)) {
      const { data: student } = await supabase
        .from('student_accounts')
        .select('applicant_id')
        .eq('id', studentId)
        .maybeSingle();
      
      if (student?.applicant_id) {
        const { data: programSelection } = await supabase
          .from('program_selections')
          .select('college_program, school_level')
          .eq('applicant_id', student.applicant_id)
          .maybeSingle();
        
        if (programSelection) {
          studentProgram = programSelection.college_program;
          // Map school_level to year level number
          const levelMap: Record<string, number> = {
            'Freshman': 1, 'Sophomore': 2, 'Junior': 3, 'Senior': 4
          };
          studentYearLevel = levelMap[programSelection.school_level] ?? 1;
        }
      }
    }
    
    // If still no program/year level, return empty array
    if (!studentProgram || !studentYearLevel) {
      return res.json([]);
    }
    
    // Get curriculum subjects for this program and year level
    const { data: curriculumSubjects, error } = await supabase
      .from('curriculum')
      .select('id, program, year_level, term, subject_id, subjects!inner(id, code, name, units, description)')
      .eq('program', studentProgram)
      .eq('year_level', studentYearLevel);
    
    if (error) throw error;
    
    // Get class assignments for these subjects
    const subjectIds = (curriculumSubjects || []).map((cs: any) => cs.subject_id);
    
    if (subjectIds.length === 0) {
      return res.json([]);
    }
    
    const { data: classAssignments } = await supabase
      .from('class_assignments')
      .select('id, subject_id, section, schedule, room, max_students, is_active')
      .in('subject_id', subjectIds)
      .eq('is_active', true);
    
    // Count enrollments for each class assignment
    const { data: enrollmentCounts } = await supabase
      .from('class_enrollments')
      .select('class_assignment_id')
      .eq('enrollment_status', 'enrolled');
    
    const countMap: Record<string, number> = {};
    (enrollmentCounts || []).forEach((ec: any) => {
      countMap[ec.class_assignment_id] = (countMap[ec.class_assignment_id] || 0) + 1;
    });
    
    // Combine curriculum with class assignments
    const offerings = (curriculumSubjects || []).map((cs: any) => {
      const assignment = (classAssignments || []).find((ca: any) => ca.subject_id === cs.subject_id);
      
      return {
        id: assignment?.id || cs.id,
        subject_id: cs.subject_id,
        subjectCode: cs.subjects.code,
        subjectTitle: cs.subjects.name,
        units: cs.subjects.units,
        description: cs.subjects.description,
        term: cs.term,
        section: assignment?.section || 'TBA',
        schedule: assignment?.schedule || 'TBA',
        room: assignment?.room || 'TBA',
        slotsTotal: assignment?.max_students || 0,
        slotsTaken: assignment ? (countMap[assignment.id] || 0) : 0,
        isFull: assignment ? ((countMap[assignment.id] || 0) >= assignment.max_students) : false,
        hasAssignment: !!assignment,
      };
    });
    
    res.json(offerings);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/enrollment/submit - Enroll student in selected class assignments
router.post('/submit', async (req, res) => {
  const { studentId, classAssignmentIds } = req.body;
  
  try {
    // Validate input
    if (!studentId || !classAssignmentIds || classAssignmentIds.length === 0) {
      return res.status(400).json({ 
        error: 'Missing required fields: studentId and classAssignmentIds' 
      });
    }
    
    // Check if student is already enrolled in any of these classes
    const { data: existing } = await supabase
      .from('class_enrollments')
      .select('class_assignment_id')
      .eq('student_id', studentId)
      .in('class_assignment_id', classAssignmentIds)
      .eq('enrollment_status', 'enrolled');
    
    if (existing && existing.length > 0) {
      return res.status(400).json({
        error: 'Student is already enrolled in one or more of these classes',
        existingEnrollments: existing
      });
    }
    
    // Check class capacity
    const { data: classAssignments } = await supabase
      .from('class_assignments')
      .select('id, max_students')
      .in('id', classAssignmentIds);
    
    // Count current enrollments for each class
    const { data: enrollmentCounts } = await supabase
      .from('class_enrollments')
      .select('class_assignment_id')
      .in('class_assignment_id', classAssignmentIds)
      .eq('enrollment_status', 'enrolled');
    
    const countMap: Record<string, number> = {};
    (enrollmentCounts || []).forEach((ec: any) => {
      countMap[ec.class_assignment_id] = (countMap[ec.class_assignment_id] || 0) + 1;
    });
    
    // Check if any class is full
    const fullClasses = (classAssignments || []).filter((ca: any) => {
      const currentCount = countMap[ca.id] || 0;
      return currentCount >= ca.max_students;
    });
    
    if (fullClasses.length > 0) {
      return res.status(400).json({
        error: 'One or more classes are full',
        fullClasses: fullClasses.map((c: any) => c.id)
      });
    }
    
    // Create enrollment records
    const enrollments = classAssignmentIds.map((classAssignmentId: string) => ({
      student_id: studentId,
      class_assignment_id: classAssignmentId,
      enrollment_status: 'enrolled',
      enrolled_at: new Date().toISOString()
    }));

    const { data, error } = await supabase
      .from('class_enrollments')
      .insert(enrollments)
      .select(`
        id,
        enrollment_status,
        enrolled_at,
        class_assignments!inner(
          section,
          schedule,
          room,
          subjects!inner(code, name, units)
        )
      `);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Successfully enrolled in classes',
      enrollments: data,
      count: data?.length || 0
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/enrollment/status/:studentId - Check if student is already enrolled
router.get('/status/:studentId', async (req, res) => {
  const { studentId } = req.params;
  const { schoolYear, term } = req.query as { schoolYear?: string; term?: string };
  
  try {
    // Get student's class enrollments
    const { data: enrollments, error } = await supabase
      .from('class_enrollments')
      .select(`
        id,
        enrollment_status,
        enrolled_at,
        class_assignment_id,
        class_assignments!inner(
          subject_id,
          section,
          schedule,
          room,
          subjects!inner(code, name, units)
        )
      `)
      .eq('student_id', studentId)
      .eq('enrollment_status', 'enrolled');
    
    if (error) throw error;
    
    // Calculate total units
    const totalUnits = (enrollments || []).reduce((sum: number, e: any) => {
      return sum + (e.class_assignments?.subjects?.units || 0);
    }, 0);
    
    // Check if student has any active enrollments
    const isEnrolled = enrollments && enrollments.length > 0;
    
    res.json({
      isEnrolled,
      enrollmentCount: enrollments?.length || 0,
      totalUnits,
      enrollments: (enrollments || []).map((e: any) => ({
        id: e.id,
        status: e.enrollment_status,
        enrolledAt: e.enrolled_at,
        classAssignmentId: e.class_assignment_id,
        subject: {
          code: e.class_assignments?.subjects?.code,
          name: e.class_assignments?.subjects?.name,
          units: e.class_assignments?.subjects?.units,
        },
        section: e.class_assignments?.section,
        schedule: e.class_assignments?.schedule,
        room: e.class_assignments?.room,
      }))
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
