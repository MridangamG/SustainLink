import { useState, useEffect } from 'react';
import { Shield, ExternalLink, CheckCircle } from 'lucide-react';
import type { Partnership } from '../types';

export default function VerifiedPartnerships() {
  const [partnerships, setPartnerships] = useState<Partnership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/partnerships/verified')
      .then((res) => res.json())
      .then((data) => {
        setPartnerships(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">Loading verified partnerships...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">Verified Partnerships</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        Blockchain-verified SDG collaborations
      </p>

      {partnerships.length === 0 ? (
        <div className="text-center py-16">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No verified partnerships yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {partnerships.map((partnership) => (
            <div
              key={partnership.id}
              className="bg-white p-6 rounded-lg shadow-md border-2 border-green-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-6 h-6 text-success" />
                    <span className="text-success font-semibold">Verified Partnership</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{partnership.project_name}</h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium">
                      SDG {partnership.sdg_goal}
                    </span>
                    <span className="bg-green-100 text-success px-3 py-1 rounded-full text-sm font-medium">
                      {partnership.status}
                    </span>
                  </div>
                </div>
              </div>

              {partnership.description && (
                <p className="text-gray-700 mb-4">{partnership.description}</p>
              )}

              {partnership.transaction && (
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <div className="text-sm font-semibold text-gray-700 mb-2">
                    Blockchain Proof
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-gray-600 min-w-[100px]">Transaction:</span>
                      <code className="text-xs bg-white px-2 py-1 rounded border flex-1 break-all">
                        {partnership.transaction.hash}
                      </code>
                    </div>
                    {partnership.transaction.block_number && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600 min-w-[100px]">Block:</span>
                        <span className="font-mono">{partnership.transaction.block_number}</span>
                      </div>
                    )}
                    {partnership.transaction.timestamp && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600 min-w-[100px]">Verified on:</span>
                        <span>{new Date(partnership.transaction.timestamp).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="pt-2">
                      <a
                        href={partnership.transaction.explorer_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                      >
                        View on Etherscan
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {!partnership.transaction && partnership.verified && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Shield className="w-5 h-5" />
                    <span className="font-medium">Internally Verified Partnership</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
