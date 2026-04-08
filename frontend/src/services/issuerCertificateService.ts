const API_BASE_URL = 'http://localhost:8080/api';

export async function revokeCertificate(certId: string, reason: string): Promise<void> {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('Not authenticated');
    }

    const res = await fetch(`${API_BASE_URL}/certificates/${encodeURIComponent(certId)}/revoke`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason: reason.trim() || 'Revoked by issuer' }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) {
        throw new Error(data.message || `Failed to revoke (${res.status})`);
    }
}
