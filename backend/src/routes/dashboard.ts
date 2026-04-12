import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/dashboard/:userId
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    // Get user name from applicant_profiles (your actual table)
    const { data: ap } = await supabase
      .from('applicant_profiles')
      .select('first_name, last_name')
      .eq('id', userId)
      .maybeSingle();

    const name = ap ? `${ap.first_name} ${ap.last_name}` : '';

    // Try to get student ID from student_accounts (your actual table)
    const { data: studentAccount } = await supabase
      .from('student_accounts')
      .select('id, student_number')
      .eq('applicant_id', userId)
      .maybeSingle();

    let enrolledCourses = 0;
    let enrolledUnits = 0;

    if (studentAccount) {
      // Get current enrollment stats from class_enrollments
      const { data: enrollments } = await supabase
        .from('class_enrollments')
        .select('class_assignment_id, class_assignments!inner(subject_id, subjects!inner(units))')
        .eq('student_id', studentAccount.id)
        .eq('enrollment_status', 'enrolled');

      if (enrollments && enrollments.length > 0) {
        enrolledCourses = enrollments.length;
        enrolledUnits = enrollments.reduce((sum: number, e: any) => {
          return sum + (e.class_assignments?.subjects?.units ?? 0);
        }, 0);
      }
    }

    res.json({
      name,
      enrolledCourses,
      enrolledUnits,
      cartSubjects: 0,
      cartUnits: 0,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
