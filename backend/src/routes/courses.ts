import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/courses/:userId
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    // class_enrollments.student_id stores the auth user ID directly
    const { data: enrollments, error } = await supabase
      .from('class_enrollments')
      .select(`
        id,
        class_assignments!inner(
          id,
          section,
          schedule,
          room,
          subjects!inner(code, name, units)
        )
      `)
      .eq('student_id', userId)
      .eq('enrollment_status', 'enrolled');

    if (error) throw error;

    const courses = (enrollments || []).map((e: any) => ({
      offeringId: e.class_assignments.id,
      subjectCode: e.class_assignments.subjects.code,
      subjectName: e.class_assignments.subjects.name,
      units: e.class_assignments.subjects.units,
      section: e.class_assignments.section,
      schedule: e.class_assignments.schedule,
      room: e.class_assignments.room,
      instructor: null,
    }));

    const totalUnits = courses.reduce((sum: number, c: any) => sum + c.units, 0);

    res.json({ courses, totalUnits });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
