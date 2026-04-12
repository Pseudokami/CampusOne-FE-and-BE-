import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/grades/:userId
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    // Get student info from applicant_profiles
    const { data: ap } = await supabase
      .from('applicant_profiles')
      .select('first_name, last_name, program')
      .eq('id', userId)
      .maybeSingle();

    const studentName = ap ? `${ap.first_name} ${ap.last_name}` : '';
    const program = ap?.program ?? '';

    // Get student ID from student_accounts
    const { data: studentAccount } = await supabase
      .from('student_accounts')
      .select('id')
      .eq('applicant_id', userId)
      .maybeSingle();

    if (!studentAccount) {
      return res.json({
        studentName,
        program,
        grades: [],
        totalUnits: 0,
        gwa: '0.00',
      });
    }

    // Get grades
    const { data: gradesData } = await supabase
      .from('grades')
      .select('final_grade, remarks, subjects!inner(code, title, units)')
      .eq('student_id', studentAccount.id);

    const grades = (gradesData || []).map((r: any) => ({
      code: r.subjects?.code ?? '—',
      subject: r.subjects?.title ?? '—',
      units: r.subjects?.units ?? 0,
      grade: r.final_grade != null ? String(r.final_grade) : '—',
      remarks: r.remarks ?? '—',
    }));

    const totalUnits = grades.reduce((sum, g) => sum + g.units, 0);
    
    const numericGrades = grades
      .map(g => parseFloat(g.grade))
      .filter(g => !isNaN(g));
    
    const gwa = numericGrades.length > 0
      ? (numericGrades.reduce((sum, g) => sum + g, 0) / numericGrades.length).toFixed(2)
      : '0.00';

    res.json({
      studentName,
      program,
      grades,
      totalUnits,
      gwa,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/grades/:userId/deficiencies
router.get('/:userId/deficiencies', async (req, res) => {
  const { userId } = req.params;
  try {
    const { data: studentAccount } = await supabase
      .from('student_accounts')
      .select('id')
      .eq('applicant_id', userId)
      .maybeSingle();

    if (!studentAccount) return res.json([]);

    const { data, error } = await supabase
      .from('grades')
      .select('final_grade, remarks, subjects!inner(code, title)')
      .eq('student_id', studentAccount.id)
      .in('remarks', ['Failed', 'Incomplete']);

    if (error) throw error;

    res.json((data || []).map((d: any) => ({
      code: d.subjects?.code ?? '—',
      title: d.subjects?.title ?? '—',
      finalGrade: d.final_grade ?? null,
      remarks: d.remarks,
    })));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/grades/:userId/graduation
router.get('/:userId/graduation', async (req, res) => {
  const { userId } = req.params;
  try {
    const { data: ap } = await supabase
      .from('applicant_profiles')
      .select('first_name, last_name, program')
      .eq('id', userId)
      .maybeSingle();

    const studentName = ap ? `${ap.first_name} ${ap.last_name}` : '';
    const program = ap?.program ?? '';

    const { data: studentAccount } = await supabase
      .from('student_accounts')
      .select('id, year_level')
      .eq('applicant_id', userId)
      .maybeSingle();

    if (!studentAccount) {
      return res.json({ studentName, program, yearLevel: null, grades: [] });
    }

    const { data: gradesData, error } = await supabase
      .from('grades')
      .select('final_grade, remarks, subjects!inner(code, title, units)')
      .eq('student_id', studentAccount.id)
      .not('final_grade', 'is', null);

    if (error) throw error;

    res.json({
      studentName,
      program,
      yearLevel: studentAccount.year_level ?? null,
      grades: (gradesData || []).map((g: any) => ({
        code: g.subjects?.code ?? '—',
        title: g.subjects?.title ?? '—',
        units: g.subjects?.units ?? 0,
        finalGrade: g.final_grade,
        remarks: g.remarks,
      })),
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
