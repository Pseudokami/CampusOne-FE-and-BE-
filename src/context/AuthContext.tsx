import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  contact_number: string | null;
  address: string | null;
  date_of_birth: string | null;
  avatar_url: string | null;
  role: string;
  campus: string | null;
  studentAccountId: string | null;
  applicantId: string | null;
  program: string | null;
  applicantStatus: string | null;
};

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (data) {
      // Also fetch student_account linked to this profile's email
      const { data: studentAccount } = await supabase
        .from('student_accounts')
        .select('id, applicant_id, applicant_profiles(program, status)')
        .eq('email', data.email)
        .maybeSingle();

      setProfile({
        id: data.id,
        full_name: data.full_name ?? null,
        email: data.email ?? null,
        contact_number: data.contact_number ?? null,
        address: data.address ?? null,
        date_of_birth: data.date_of_birth ?? null,
        avatar_url: data.avatar_url ?? null,
        role: data.role,
        campus: data.campus ?? null,
        studentAccountId: studentAccount?.id ?? null,
        applicantId: studentAccount?.applicant_id ?? null,
        program: (studentAccount as any)?.applicant_profiles?.program ?? null,
        applicantStatus: (studentAccount as any)?.applicant_profiles?.status ?? null,
      });
    }
  };

  const refreshSession = async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      console.log('refreshSession data:', data);
      console.log('refreshSession error:', error);

      if (error) throw error;
      setSession(data.session ?? null);
    } catch (error) {
      console.error('refreshSession failed:', error);
      setSession(null);
    }
  };

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        console.log('INITIAL SESSION:', data.session);
        console.log('INITIAL SESSION ERROR:', error);

        if (error) throw error;

        if (mounted) {
          setSession(data.session ?? null);
          if (data.session?.user?.id) fetchProfile(data.session.user.id);
        }
      } catch (error) {
        console.error('Auth init failed:', error);
        if (mounted) {
          setSession(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    init();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event: AuthChangeEvent, nextSession: Session | null) => {
        console.log('AUTH EVENT:', event);
        console.log('SESSION USER:', nextSession?.user?.id);
        console.log('NEXT SESSION:', nextSession);

        if (mounted) {
          setSession(nextSession ?? null);
          if (nextSession?.user?.id) {
            // small delay so the session token is ready for RLS
            setTimeout(() => fetchProfile(nextSession.user.id), 0);
          } else {
            setProfile(null);
          }
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      refreshSession,
    }),
    [loading, session, profile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
