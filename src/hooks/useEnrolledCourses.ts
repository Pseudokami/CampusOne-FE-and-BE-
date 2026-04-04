import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchStudent, fetchEnrollmentStatus, isEnrollmentError } from '../api/enrollment';
import { resolveTerm } from '../utils/termResolver';
import { supabase } from '../lib/supabase';

export type EnrolledCourse = {
  offeringId: string;
  subjectCode: string;
  subjectTitle: string;
  units: number;
  section: string;
  schedule: string | null;
  room: string | null;
  instructor: string | null;
};

export function useEnrolledCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState('');
  const [schoolYear, setSchoolYear] = useState('');

  useEffect(() => {
    if (!user?.id) { setLoading(false); return; }
    const load = async () => {
      const termResult = resolveTerm();
      if ('code' in termResult) { setLoading(false); return; }
      setTerm(termResult.term);
      setSchoolYear(termResult.schoolYear);

      const studentResult = await fetchStudent(user.id);
      if (isEnrollmentError(studentResult)) { setLoading(false); return; }

      const statusResult = await fetchEnrollmentStatus(studentResult.id, termResult.schoolYear, termResult.term);
      if (!statusResult || isEnrollmentError(statusResult)) { setLoading(false); return; }

      const offeringIds = statusResult.items.map((i) => i.offeringId);
      if (offeringIds.length === 0) { setLoading(false); return; }

      const { data } = await supabase
        .from('subject_offerings')
        .select('id, section, schedule, room, instructor, subjects!inner(code, title, units)')
        .in('id', offeringIds);

      if (data) {
        setCourses(data.map((row: any) => ({
          offeringId: row.id,
          subjectCode: row.subjects?.code ?? '—',
          subjectTitle: row.subjects?.title ?? '—',
          units: row.subjects?.units ?? 0,
          section: row.section ?? '—',
          schedule: row.schedule ?? null,
          room: row.room ?? null,
          instructor: row.instructor ?? null,
        })));
      }
      setLoading(false);
    };
    load();
  }, [user?.id]);

  return { courses, loading, term, schoolYear };
}
