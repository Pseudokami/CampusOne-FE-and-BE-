import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/profile/:userId
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    const [apRes, piRes, abRes, psRes, arRes, saRes] = await Promise.all([
      supabase.from('applicant_profiles').select('*').eq('id', userId).maybeSingle(),
      supabase.from('parent_information').select('*').eq('applicant_id', userId).maybeSingle(),
      supabase.from('academic_background').select('*').eq('applicant_id', userId).order('completion_year', { ascending: false }),
      supabase.from('program_selections').select('*').eq('applicant_id', userId).maybeSingle(),
      supabase.from('alumni_relatives').select('*').eq('applicant_id', userId),
      supabase.from('student_accounts').select('student_number').eq('applicant_id', userId).maybeSingle(),
    ]);

    res.json({
      applicant: apRes.data,
      parent: piRes.data,
      academic: abRes.data || [],
      program: psRes.data,
      alumni: arRes.data || [],
      studentNumber: saRes.data?.student_number || null,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/profile/:userId
router.put('/:userId', async (req, res) => {
  const { userId } = req.params;
  const { first_name, last_name, middle_name, mobile_number, address } = req.body;

  try {
    const full_name = `${first_name} ${middle_name} ${last_name}`.replace(/\s+/g, ' ').trim();
    
    const { data, error } = await supabase
      .from('applicant_profiles')
      .update({
        first_name,
        last_name,
        middle_name,
        mobile_number,
        address,
        full_name,
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
