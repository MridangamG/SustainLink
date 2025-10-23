import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Globe, Mail, Target } from 'lucide-react';
import { SDG_COLORS, SDG_NAMES } from '../lib/utils';
import type { Organization } from '../types';

export default function PartnerProfile() {
  const { id } = useParams<{ id: string }>();
  const [organization, setOrganization] = useState<Organization | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/organizations/${id}`)
        .then((res) => res.json())
        .then(setOrganization)
        .catch(console.error);
    }
  }, [id]);

  if (!organization) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-8">
        <h2 className="text-2xl font-bold mb-2">🎉 Registration Successful!</h2>
        <p>Your organization has been registered and is now visible to potential partners.</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="border-b pb-6 mb-6">
          <h1 className="text-4xl font-bold mb-2">{organization.name}</h1>
          <span className="inline-block bg-primary text-white px-4 py-1 rounded-full font-medium">
            {organization.type}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-600 mt-1" />
            <div>
              <div className="font-semibold">Location</div>
              <div className="text-gray-600">
                {organization.location.city}, {organization.location.state}, {organization.location.country}
              </div>
            </div>
          </div>

          {organization.website && (
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-gray-600 mt-1" />
              <div>
                <div className="font-semibold">Website</div>
                <a
                  href={organization.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {organization.website}
                </a>
              </div>
            </div>
          )}

          {organization.contact_email && (
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-600 mt-1" />
              <div>
                <div className="font-semibold">Contact</div>
                <a href={`mailto:${organization.contact_email}`} className="text-primary hover:underline">
                  {organization.contact_email}
                </a>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-gray-600 mt-1" />
            <div className="flex-1">
              <div className="font-semibold mb-2">SDG Focus</div>
              <div className="flex flex-wrap gap-2">
                {organization.sdg_focus.map((sdg) => (
                  <div
                    key={sdg}
                    className="px-3 py-2 rounded-lg text-white font-semibold"
                    style={{ backgroundColor: SDG_COLORS[sdg] }}
                  >
                    <div className="text-sm">SDG {sdg}</div>
                    <div className="text-xs">{SDG_NAMES[sdg]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-2">About</div>
            <p className="text-gray-700 leading-relaxed">{organization.description}</p>
          </div>

          {organization.needs.length > 0 && (
            <div>
              <div className="font-semibold mb-2">Looking For</div>
              <div className="flex flex-wrap gap-2">
                {organization.needs.map((need, idx) => (
                  <span key={idx} className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm">
                    {need}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-8 pt-6 border-t flex gap-4">
          {organization.contact_email && (
            <a
              href={`mailto:${organization.contact_email}`}
              className="flex-1 bg-primary text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors text-center font-semibold"
            >
              Contact Organization
            </a>
          )}
          <button
            onClick={() => window.history.back()}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-300 transition-colors font-semibold"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
