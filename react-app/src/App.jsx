import React, { useEffect, useState } from 'react';

export default function App() {
  const [state, setState] = useState(null);
  const [claimQuery, setClaimQuery] = useState('');
  const [verifyResult, setVerifyResult] = useState(null);

  useEffect(() => {
    fetch('/api/state')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setState(data))
      .catch(() => setState(null));
  }, []);

  async function handleVerify(e) {
    e.preventDefault();
    if (!claimQuery.trim()) return;
    const res = await fetch(`/api/rewards/verify/${encodeURIComponent(claimQuery.trim())}`);
    const data = await res.json();
    setVerifyResult(data);
  }

  if (!state) {
    return <div style={{ padding: 24, fontFamily: 'sans-serif' }}>Loading SahYatra Live DB...</div>;
  }

  return (
    <div style={{ maxWidth: 960, margin: '32px auto', fontFamily: 'Segoe UI, sans-serif', padding: 24 }}>
      <h1>SahYatra React Live DB Console</h1>
      <p>
        Active User: <strong>{state.user.full_name}</strong> ({state.user.employeeId}) &bull; Role:{' '}
        <strong>{state.user.active_role}</strong> &bull; Eco Points:{' '}
        <strong>{state.user.total_points_balance} pts</strong>
      </p>

      <form onSubmit={handleVerify} style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
        <input
          value={claimQuery}
          onChange={(e) => setClaimQuery(e.target.value.toUpperCase())}
          placeholder="Verify Reward Claim ID (e.g. CLM-2026-...)"
          style={{ flex: 1, padding: '8px 12px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Verify Claim
        </button>
      </form>

      {verifyResult && (
        <pre style={{ background: '#f6fafb', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(verifyResult, null, 2)}
        </pre>
      )}
    </div>
  );
}
