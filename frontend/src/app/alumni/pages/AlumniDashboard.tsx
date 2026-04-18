'use client'
import { useEffect, useState } from "react";
import { getCurrentUser, logout } from "@/services/auth.service";
import { getAlumniProfile, getAlumniRecordRequests, requestAlumniRecord } from "../services/alumni.service";
import { LogOut, FileText, GraduationCap, BookOpen, Clock, CheckCircle, Plus, X } from "lucide-react";

const DOCUMENT_TYPES = ['TOR', 'Diploma', 'Good Moral', 'Certificate of Completion', 'Authentication'];
const DOC_FEES: Record<string, number> = {
  'TOR': 150, 'Diploma': 200, 'Good Moral': 75,
  'Certificate of Completion': 100, 'Authentication': 125,
};

export function AlumniDashboard() {
  const user = getCurrentUser();
  const [profile, setProfile] = useState<{ full_name: string; program: string; graduation_year: number; proof_reference: string } | null>(null);
  const [records, setRecords] = useState<Array<{ log_id: string; document_type: string; fee_amount: number; payment_status: string; created_at: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    if (!user?.id) return;
    Promise.all([
      getAlumniProfile(user.id),
      getAlumniRecordRequests(user.id),
    ]).then(([profileRes, recordsRes]) => {
      if (profileRes.data) setProfile(profileRes.data as any);
      if (recordsRes.data) setRecords(recordsRes.data);
      setLoading(false);
    });
  }, [user?.id]);

  const handleRequestRecord = async () => {
    if (!selectedDoc || !user?.id) return;
    setRequesting(true);
    setRequestError('');
    const res = await requestAlumniRecord(user.id, selectedDoc);
    setRequesting(false);
    if (res.error) {
      setRequestError(res.error.message);
    } else {
      setShowRequestModal(false);
      setSelectedDoc('');
      // Refresh records
      const updated = await getAlumniRecordRequests(user.id);
      if (updated.data) setRecords(updated.data);
    }
  };

  const displayName = profile?.full_name || user?.name || user?.email || 'Alumni';

  return (
    <div className="w-screen h-screen overflow-hidden bg-gray-100">
      <div className="relative h-screen w-full max-w-[430px] mx-auto flex flex-col bg-gray-100">

        {/* Header */}
        <header className="bg-[#1a1a1a] text-white h-14 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <GraduationCap className="w-5 h-5 text-[#F59E0B]" />
            <span className="text-[#F59E0B] font-bold text-base tracking-tight">CAMPUS</span>
            <span className="text-white font-light text-base tracking-tight">Alumni</span>
          </div>
          <button onClick={logout} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">

          {/* Welcome Card */}
          <div className="bg-[#1a1a1a] rounded-2xl p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F59E0B] flex items-center justify-center font-bold text-lg text-white flex-shrink-0">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Welcome back</p>
                <h1 className="font-bold text-base truncate">{displayName}</h1>
                {profile && (
                  <p className="text-xs text-amber-400 truncate">{profile.program} · Class of {profile.graduation_year}</p>
                )}
              </div>
            </div>
            {profile?.proof_reference && (
              <div className="mt-3 bg-white/10 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-xs text-gray-300">Reference No.</span>
                <span className="text-xs font-mono font-bold text-amber-400">{profile.proof_reference}</span>
              </div>
            )}
          </div>

          {/* Records Hub */}
          <div className="bg-white rounded-2xl border border-gray-100">
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F59E0B]" />
                <h2 className="font-bold text-sm text-gray-900">Records Hub</h2>
              </div>
              <button
                onClick={() => setShowRequestModal(true)}
                className="flex items-center gap-1 bg-[#F59E0B] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#D97706] transition-colors"
              >
                <Plus className="w-3 h-3" /> Request
              </button>
            </div>

            {loading ? (
              <div className="px-4 pb-4 text-center text-sm text-gray-400 py-6">Loading records...</div>
            ) : records.length === 0 ? (
              <div className="px-4 pb-4 text-center py-6">
                <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-400">No record requests yet</p>
                <p className="text-xs text-gray-300 mt-1">Tap "Request" to order your TOR, Diploma, and more</p>
              </div>
            ) : (
              <div className="px-4 pb-4 space-y-2">
                {records.map((r) => (
                  <div key={r.log_id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{r.document_type}</p>
                        <p className="text-xs text-gray-400">₱{r.fee_amount} · {new Date(r.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full flex-shrink-0 ${
                      r.payment_status === 'PAID'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {r.payment_status === 'PAID' ? <CheckCircle className="w-3.5 h-3.5 inline" /> : <Clock className="w-3.5 h-3.5 inline" />}
                      {' '}{r.payment_status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Alumni module info */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <h3 className="text-sm font-bold text-amber-900 mb-1">Alumni Module</h3>
            <p className="text-xs text-amber-700 leading-relaxed">
              Request official documents, track payment status, and stay connected with your alma mater. More features coming soon.
            </p>
          </div>
        </div>
      </div>

      {/* Request Record Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/60 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-w-[430px] p-6 pb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Request a Document</h3>
              <button onClick={() => { setShowRequestModal(false); setSelectedDoc(''); setRequestError(''); }}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {DOCUMENT_TYPES.map((doc) => (
                <button
                  key={doc}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                    selectedDoc === doc
                      ? 'border-[#F59E0B] bg-amber-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="font-semibold text-sm text-gray-900">{doc}</span>
                  <span className="text-sm font-bold text-[#F59E0B]">₱{DOC_FEES[doc]}</span>
                </button>
              ))}
            </div>

            {requestError && (
              <p className="text-xs text-red-600 mb-3">{requestError}</p>
            )}

            <button
              onClick={handleRequestRecord}
              disabled={!selectedDoc || requesting}
              className="w-full h-12 bg-[#F59E0B] text-white font-bold rounded-xl disabled:opacity-50 hover:bg-[#D97706] transition-colors"
            >
              {requesting ? 'Submitting...' : selectedDoc ? `Request ${selectedDoc}` : 'Select a document'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
