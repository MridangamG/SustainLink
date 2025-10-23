import { useState, useEffect } from 'react';
import { Search, MapPin, Target } from 'lucide-react';
import { SDG_COLORS } from '../lib/utils';
import type { Organization, MatchResult } from '../types';

export default function FindPartners() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [selectedOrg, setSelectedOrg] = useState<string>('');
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/organizations')
      .then((res) => res.json())
      .then(setOrganizations);
  }, []);

  const handleSearch = async () => {
    if (!selectedOrg) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/matching/${selectedOrg}?top_k=5`);
      const data = await response.json();
      setMatches(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">Find Your Perfect Partners</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        AI-powered matching in seconds
      </p>

      {/* Search Section */}
      <div className="bg-white p-8 rounded-lg shadow-md mb-12">
        <div className="flex gap-4">
          <select
            className="flex-1 border rounded-md px-4 py-3"
            value={selectedOrg}
            onChange={(e) => setSelectedOrg(e.target.value)}
          >
            <option value="">Select your organization...</option>
            {organizations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name} ({org.type})
              </option>
            ))}
          </select>
          <button
            onClick={handleSearch}
            disabled={!selectedOrg || loading}
            className="bg-primary text-white px-8 py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold flex items-center gap-2"
          >
            <Search className="w-5 h-5" />
            {loading ? 'Searching...' : 'Find Matches'}
          </button>
        </div>
      </div>

      {/* Results */}
      {matches.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Top Matches</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {matches.map((match, idx) => (
              <div
                key={match.organization.id}
                className="bg-white p-6 rounded-lg shadow-md border-2 border-transparent hover:border-primary transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl font-bold text-primary">
                        {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '🏅'}
                      </span>
                      <span className="text-xl font-bold text-success">
                        {match.match_score}% Match
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold">{match.organization.name}</h3>
                    <span className="inline-block bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium mt-2">
                      {match.organization.type}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{match.organization.location.city}, {match.organization.location.state}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Target className="w-4 h-4 mt-1 text-gray-600" />
                    <div className="flex flex-wrap gap-1">
                      {match.organization.sdg_focus.map((sdg) => (
                        <span
                          key={sdg}
                          className="px-2 py-1 rounded text-xs font-semibold text-white"
                          style={{ backgroundColor: SDG_COLORS[sdg] }}
                        >
                          SDG {sdg}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-3">{match.organization.description}</p>

                <div className="flex gap-2">
                  <a
                    href={`/organization/${match.organization.id}`}
                    className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-center font-medium"
                  >
                    View Profile
                  </a>
                  {match.organization.contact_email && (
                    <a
                      href={`mailto:${match.organization.contact_email}`}
                      className="flex-1 bg-success text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors text-center font-medium"
                    >
                      Connect
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {matches.length === 0 && !loading && (
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            Select your organization and click "Find Matches" to discover partners
          </p>
        </div>
      )}
    </div>
  );
}
