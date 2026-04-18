import { supabase } from '@/lib/supabase';

export interface SupabaseResponse<T> {
  data: T | null;
  error: { message: string } | null;
}

// ─── Step 1: Create Supabase auth account + log registration event ─────────────
// Action type: alumni.registration.submitted.v1
// Writes to: alumni_reg_activity_logs (EDA table — no FK, 5-col template)
export async function createAlumniAccount(dto: {
  email: string;
  password: string;
}): Promise<SupabaseResponse<{ id: string }>> {
  // 1. Create Supabase auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: dto.email,
    password: dto.password,
  });

  if (authError) return { data: null, error: { message: authError.message } };
  if (!authData.user) return { data: null, error: { message: 'Account creation failed. Try again.' } };

  const actorUuid = authData.user.id;

  // 2. Write registration event to alumni_reg_activity_logs (EDA pattern)
  const { error: logError } = await supabase.from('alumni_reg_activity_logs').insert({
    log_id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    actor_uuid: actorUuid,
    action_type: 'alumni.registration.submitted.v1',
    status_code: 100,
    email: dto.email,
    is_legacy_registration: false,
  });

  if (logError) {
    // Auth user was created but log failed — return partial success with note
    console.error('Alumni log write failed:', logError.message);
  }

  return { data: { id: actorUuid }, error: null };
}

// ─── Step 2: Update alumni profile details in the log table ───────────────────
// Action type: alumni.profile.updated.v1
// Updates: alumni_reg_activity_logs row by actor_uuid
export async function updateAlumniProfile(
  actorUuid: string,
  dto: {
    first_name: string;
    last_name: string;
    graduation_year: number;
    department: string;
  }
): Promise<SupabaseResponse<{ reference_number: string }>> {
  const referenceNumber = `ALM-${new Date().getFullYear()}-${actorUuid.slice(0, 8).toUpperCase()}`;
  const fullName = `${dto.first_name} ${dto.last_name}`.trim();

  const { error } = await supabase
    .from('alumni_reg_activity_logs')
    .update({
      full_name: fullName,
      graduation_year: dto.graduation_year,
      program: dto.department,
      academic_unit: dto.department,
      proof_reference: referenceNumber,
      action_type: 'alumni.profile.updated.v1',
      status_code: 100,
    })
    .eq('actor_uuid', actorUuid);

  if (error) return { data: null, error: { message: error.message } };
  return { data: { reference_number: referenceNumber }, error: null };
}

// ─── Get alumni profile from log table ────────────────────────────────────────
export async function getAlumniProfile(actorUuid: string): Promise<SupabaseResponse<{
  full_name: string;
  email: string;
  graduation_year: number;
  program: string;
  proof_reference: string;
}>> {
  const { data, error } = await supabase
    .from('alumni_reg_activity_logs')
    .select('full_name, email, graduation_year, program, proof_reference')
    .eq('actor_uuid', actorUuid)
    .maybeSingle();

  if (error) return { data: null, error: { message: error.message } };
  return { data, error: null };
}

// ─── Get alumni record requests ────────────────────────────────────────────────
export async function getAlumniRecordRequests(actorUuid: string): Promise<SupabaseResponse<Array<{
  log_id: string;
  document_type: string;
  fee_amount: number;
  payment_status: string;
  created_at: string;
}>>> {
  const { data, error } = await supabase
    .from('alumni_record_requests')
    .select('log_id, document_type, fee_amount, payment_status, created_at')
    .eq('actor_uuid', actorUuid)
    .order('created_at', { ascending: false });

  if (error) return { data: null, error: { message: error.message } };
  return { data: data || [], error: null };
}

// ─── Submit alumni record request ─────────────────────────────────────────────
// Action type: alumni.record.requested.v1
const DOC_FEES: Record<string, number> = {
  'TOR': 150,
  'Diploma': 200,
  'Good Moral': 75,
  'Certificate of Completion': 100,
  'Authentication': 125,
};

export async function requestAlumniRecord(actorUuid: string, documentType: string): Promise<SupabaseResponse<{ log_id: string }>> {
  const logId = crypto.randomUUID();
  const feeAmount = DOC_FEES[documentType] ?? 100;

  const { error } = await supabase.from('alumni_record_requests').insert({
    log_id: logId,
    created_at: new Date().toISOString(),
    actor_uuid: actorUuid,
    action_type: 'alumni.record.requested.v1',
    status_code: 100,
    document_type: documentType,
    fee_amount: feeAmount,
    payment_status: 'PENDING',
    notes: `Request submitted via Alumni Portal`,
  });

  if (error) return { data: null, error: { message: error.message } };
  return { data: { log_id: logId }, error: null };
}
