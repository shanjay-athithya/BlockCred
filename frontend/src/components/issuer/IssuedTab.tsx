'use client';

import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, Ban, Loader2 } from 'lucide-react';
import CertificateDisplay from '@/components/CertificateDisplay';
import { adminService } from '@/services/adminService';
import { revokeCertificate } from '@/services/issuerCertificateService';
import type { CredentialTypeConfig } from '@/types/rbac';

export interface IssuedCertificate {
    id?: string;
    cert_id: string;
    cert_type: string;
    student_id: string;
    status: string;
    issued_at?: string;
    issued_date?: string;
    metadata?: {
        student_name?: string;
        student_email?: string;
        institution?: string;
        [key: string]: unknown;
    };
    [key: string]: unknown;
}

interface IssuedTabProps {
    credentials: IssuedCertificate[];
    onRefresh: () => void;
    /** Optional accent for table/buttons */
    accent?: 'indigo' | 'emerald' | 'purple';
}

const accentRing: Record<NonNullable<IssuedTabProps['accent']>, string> = {
    indigo: 'focus:ring-indigo-500 focus:border-indigo-500',
    emerald: 'focus:ring-emerald-500 focus:border-emerald-500',
    purple: 'focus:ring-purple-500 focus:border-purple-500',
};

export function IssuedTab({ credentials, onRefresh, accent = 'indigo' }: IssuedTabProps) {
    const [selectedCert, setSelectedCert] = useState<IssuedCertificate | null>(null);
    const [credentialTypes, setCredentialTypes] = useState<CredentialTypeConfig[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [revokeTarget, setRevokeTarget] = useState<IssuedCertificate | null>(null);
    const [revokeReason, setRevokeReason] = useState('');
    const [revokeLoading, setRevokeLoading] = useState(false);
    const [revokeError, setRevokeError] = useState<string | null>(null);

    useEffect(() => {
        adminService
            .listPublicCredentialTypes()
            .then((data) => setCredentialTypes(Array.isArray(data) ? data : []))
            .catch(() => setCredentialTypes([]));
    }, []);

    const filtered = (credentials || []).filter((c) => {
        const name = c.metadata?.student_name ?? (c as any).student_name ?? '';
        const id = c.student_id ?? '';
        const term = searchTerm.toLowerCase();
        return !term || String(name).toLowerCase().includes(term) || id.toLowerCase().includes(term);
    });

    const matchType = (certType: string | undefined | null): CredentialTypeConfig | null => {
        if (!certType || !credentialTypes.length) return null;
        const n = certType.toLowerCase().replace(/\s+/g, '_');
        return (
            credentialTypes.find((t) => t.name === certType) ??
            credentialTypes.find((t) => t.name.toLowerCase().replace(/\s+/g, '_') === n) ??
            credentialTypes.find((t) => t.name.toLowerCase().includes(n.replace(/_/g, ''))) ??
            null
        );
    };

    const handleConfirmRevoke = async () => {
        if (!revokeTarget?.cert_id) return;
        setRevokeLoading(true);
        setRevokeError(null);
        try {
            await revokeCertificate(revokeTarget.cert_id, revokeReason);
            setRevokeTarget(null);
            setRevokeReason('');
            await onRefresh();
        } catch (e) {
            setRevokeError(e instanceof Error ? e.message : 'Revoke failed');
        } finally {
            setRevokeLoading(false);
        }
    };

    const statusBadgeClass = (status: string | undefined) => {
        const s = (status ?? 'issued').toLowerCase();
        if (s === 'revoked') {
            return 'bg-rose-500/20 text-rose-300 border border-rose-500/40';
        }
        if (s === 'verified') {
            return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
        }
        if (s === 'issued') {
            return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
        }
        return 'bg-slate-500/20 text-slate-300 border border-slate-500/30';
    };

    if (selectedCert) {
        return (
            <div className="space-y-4">
                <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="text-slate-400 hover:text-white text-sm font-medium flex items-center gap-2"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Back to list
                </button>
                <CertificateDisplay
                    certificate={selectedCert}
                    credentialTypes={credentialTypes}
                />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {revokeTarget && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                    <div
                        className="w-full max-w-md rounded-xl border border-slate-600 bg-slate-900/95 p-6 shadow-2xl"
                        role="dialog"
                        aria-labelledby="revoke-title"
                    >
                        <div className="flex items-start gap-3 mb-4">
                            <div className="rounded-lg bg-rose-500/20 p-2">
                                <Ban className="h-5 w-5 text-rose-400" />
                            </div>
                            <div>
                                <h3 id="revoke-title" className="text-lg font-semibold text-white">
                                    Revoke certificate
                                </h3>
                                <p className="text-sm text-slate-400 mt-1">
                                    This will invalidate verification for{' '}
                                    <span className="text-slate-200 font-mono text-xs break-all">{revokeTarget.cert_id}</span>.
                                </p>
                            </div>
                        </div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Reason (optional)</label>
                        <textarea
                            value={revokeReason}
                            onChange={(e) => setRevokeReason(e.target.value)}
                            rows={3}
                            placeholder="e.g. Issued in error, student withdrew…"
                            className={`w-full rounded-lg border border-slate-600 bg-slate-800/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${accentRing[accent]}`}
                        />
                        {revokeError && (
                            <p className="mt-2 text-sm text-rose-400">{revokeError}</p>
                        )}
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={revokeLoading}
                                onClick={() => {
                                    setRevokeTarget(null);
                                    setRevokeReason('');
                                    setRevokeError(null);
                                }}
                                className="px-4 py-2 rounded-lg border border-slate-600 text-slate-200 text-sm hover:bg-slate-800 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={revokeLoading}
                                onClick={handleConfirmRevoke}
                                className="px-4 py-2 rounded-lg text-white text-sm font-medium border flex items-center gap-2 disabled:opacity-50 bg-rose-600/90 hover:bg-rose-600 border-rose-500/50"
                            >
                                {revokeLoading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Revoking…
                                    </>
                                ) : (
                                    'Revoke certificate'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by student name or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <button
                    type="button"
                    onClick={onRefresh}
                    className="px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600 text-slate-200 text-sm font-medium hover:bg-slate-700"
                >
                    Refresh
                </button>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-700/50">
                        <thead className="bg-slate-900/50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Student
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Student ID
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Credential type
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500 text-sm">
                                        No certificates issued yet. Issue one from the Credentials tab.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((cert) => {
                                    const issuedAt = cert.issued_at ?? (cert as any).issued_date;
                                    const dateStr = issuedAt
                                        ? new Date(issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                                        : '—';
                                    const studentName = cert.metadata?.student_name ?? (cert as any).student_name ?? 'Unknown';
                                    const rawType = (cert.cert_type ?? (cert as any).cert_type ?? 'certificate') as string;
                                    const typeConfig = matchType(rawType);
                                    const typeLabel =
                                        typeConfig?.name ??
                                        rawType
                                            .replace(/_/g, ' ')
                                            .replace(/\s+/g, ' ')
                                            .trim()
                                            .replace(/\b\w/g, (c) => c.toUpperCase());
                                    return (
                                        <tr
                                            key={cert.cert_id}
                                            className="hover:bg-slate-700/30 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-sm font-medium text-white">
                                                {studentName}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-slate-300">
                                                {cert.student_id}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-slate-300">
                                                {typeLabel}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-slate-400">
                                                {dateStr}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusBadgeClass(
                                                        cert.status as string | undefined,
                                                    )}`}
                                                >
                                                    {cert.status ?? 'issued'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedCert(cert)}
                                                        className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                                                    >
                                                        View
                                                    </button>
                                                    {String(cert.status ?? '').toLowerCase() !== 'revoked' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setRevokeError(null);
                                                                setRevokeReason('');
                                                                setRevokeTarget(cert);
                                                            }}
                                                            className="text-rose-400 hover:text-rose-300 text-sm font-medium inline-flex items-center gap-1"
                                                        >
                                                            <Ban className="h-3.5 w-3.5" />
                                                            Revoke
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
