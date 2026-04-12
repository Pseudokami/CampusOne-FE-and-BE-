import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

// GET /api/subjects - Get all subjects from catalog
router.get('/', async (req, res) => {
  try {
    // Get all subjects from subjects table
    const { data: subjects, error } = await supabase
      .from('subjects')
      .select('id, code, name, description, units, semester, school_year, is_active')
      .eq('is_active', true)
      .order('code');

    if (error) throw error;

    // Transform to match expected format
    const formattedSubjects = (subjects || []).map((s: any) => ({
      id: s.id,
      subjectCode: s.code,
      subjectTitle: s.name,
      description: s.description,
      units: s.units,
      semester: s.semester,
      schoolYear: s.school_year,
    }));

    res.json(formattedSubjects);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/subjects/user/:userId
router.get('/user/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    const { data: ap } = await supabase
      .from('applicant_profiles')
      .select('first_name, last_name')
      .eq('id', userId)
      .maybeSingle();

    const userName = ap ? `${ap.first_name} ${ap.last_name}` : '';

    res.json({ userName });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
