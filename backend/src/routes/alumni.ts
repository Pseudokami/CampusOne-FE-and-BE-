import { Router } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

const DOC_FEES: Record<string, number> = {
  'TOR': 150,
  'Diploma': 200,
  'Good Moral': 75,
  'Certificate of Completion': 100,
  'Authentication': 125,
};

// GET /api/alumni/health
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'alumni' });
});

// GET /api/alumni/profile/:actorUuid
// Reads from alumni_reg_activity_logs (EDA table — no FK)
router.get('/profile/:actorUuid', async (req, res) => {
  const { actorUuid } = req.params;
  try {
    const { data, error } = await supabase
      .from('alumni_reg_activity_logs')
      .select('full_name, email, graduation_year, program, proof_reference, created_at')
      .eq('actor_uuid', actorUuid)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Alumni profile not found' });

    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/alumni/register
// Creates registration log entry (for backend-driven registration)
// Action: alumni.registration.submitted.v1
router.post('/register', async (req, res) => {
  const { actor_uuid, email, full_name, graduation_year, program, is_legacy_registration } = req.body;

  if (!actor_uuid || !email) {
    return res.status(400).json({ error: 'actor_uuid and email are required' });
  }

  try {
    const logId = crypto.randomUUID();
    const referenceNumber = `ALM-${new Date().getFullYear()}-${actor_uuid.slice(0, 8).toUpperCase()}`;

    const { error } = await supabase.from('alumni_reg_activity_logs').insert({
      log_id: logId,
      created_at: new Date().toISOString(),
      actor_uuid,
      action_type: 'alumni.registration.submitted.v1',
      status_code: 100,
      email,
      full_name: full_name || '',
      graduation_year: graduation_year || null,
      program: program || '',
      academic_unit: program || '',
      is_legacy_registration: is_legacy_registration ?? false,
      proof_reference: referenceNumber,
    });

    if (error) throw error;

    res.json({ success: true, log_id: logId, reference_number: referenceNumber });
  } catch (err: any) {
    // Log failure with status_code 501 per architecture rules
    await supabase.from('alumni_reg_activity_logs').insert({
      log_id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      actor_uuid: req.body.actor_uuid || 'unknown',
      action_type: 'alumni.registration.submitted.v1',
      status_code: 501,
      email: req.body.email || '',
    });
    res.status(500).json({ error: err.message });
  }
});

// POST /api/alumni/records/request
// Action: alumni.record.requested.v1
// Writes to: alumni_record_requests (EDA table — no FK)
router.post('/records/request', async (req, res) => {
  const { actor_uuid, document_type } = req.body;

  if (!actor_uuid || !document_type) {
    return res.status(400).json({ error: 'actor_uuid and document_type are required' });
  }

  const feeAmount = DOC_FEES[document_type] ?? 100;

  try {
    const logId = crypto.randomUUID();

    const { error } = await supabase.from('alumni_record_requests').insert({
      log_id: logId,
      created_at: new Date().toISOString(),
      actor_uuid,
      action_type: 'alumni.record.requested.v1',
      status_code: 100,
      document_type,
      fee_amount: feeAmount,
      payment_status: 'PENDING',
      notes: 'Submitted via Alumni Portal',
    });

    if (error) throw error;

    res.json({ success: true, log_id: logId, fee_amount: feeAmount, payment_status: 'PENDING' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/alumni/records/:actorUuid
// Reads from: alumni_record_requests
router.get('/records/:actorUuid', async (req, res) => {
  const { actorUuid } = req.params;
  try {
    const { data, error } = await supabase
      .from('alumni_record_requests')
      .select('log_id, document_type, fee_amount, payment_status, created_at, notes')
      .eq('actor_uuid', actorUuid)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
