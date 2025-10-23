import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SDG_NAMES, SDG_COLORS } from '../lib/utils';
import type { OrganizationType } from '../types';

const ORGANIZATION_TYPES: OrganizationType[] = ['NGO', 'Startup', 'University', 'Government'];

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    type: '' as OrganizationType | '',
    city: '',
    state: '',
    country: 'India',
    lat: 0,
    lng: 0,
    sdg_focus: [] as number[],
    description: '',
    needs: [] as string[],
    website: '',
    contact_email: '',
  });

  const handleSdgToggle = (sdg: number) => {
    setFormData((prev) => ({
      ...prev,
      sdg_focus: prev.sdg_focus.includes(sdg)
        ? prev.sdg_focus.filter((s) => s !== sdg)
        : [...prev.sdg_focus, sdg],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const payload: any = {
        name: formData.name.trim(),
        type: formData.type,
        location: {
          city: formData.city.trim(),
          state: formData.state.trim(),
          country: formData.country.trim(),
          coordinates: { lat: formData.lat, lng: formData.lng },
        },
        sdg_focus: formData.sdg_focus,
        description: formData.description.trim(),
        needs: formData.needs,
      };
      
      // Only include optional fields if they have values
      if (formData.website && formData.website.trim()) {
        // Ensure website has a protocol
        let website = formData.website.trim();
        if (!website.startsWith('http://') && !website.startsWith('https://')) {
          website = 'https://' + website;
        }
        payload.website = website;
      }
      if (formData.contact_email && formData.contact_email.trim()) {
        payload.contact_email = formData.contact_email.trim();
      }
      
      console.log('Submitting payload:', JSON.stringify(payload, null, 2));
      
      // Try via Vite proxy first; if it fails (dev server not proxying), retry direct to backend
      let response: Response | null = null;
      try {
        response = await fetch('/api/organizations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch (networkErr) {
        console.warn('Proxy request failed, retrying direct backend URL...', networkErr);
      }

      if (!response) {
        response = await fetch('http://127.0.0.1:8000/api/organizations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        let errorMessage = `Registration failed: ${response.statusText}`;
        
        if (errorData.detail) {
          // Handle both string details and array of validation errors
          if (typeof errorData.detail === 'string') {
            errorMessage = errorData.detail;
          } else if (Array.isArray(errorData.detail)) {
            errorMessage = errorData.detail.map((err: any) => 
              `${err.loc?.join('.') || 'Field'}: ${err.msg}`
            ).join(', ');
          } else {
            errorMessage = JSON.stringify(errorData.detail);
          }
        }
        
        throw new Error(errorMessage);
      }
      
      const data = await response.json();
      navigate(`/organization/${data.id}`);
    } catch (error) {
      console.error('Registration failed:', error);
      if (error instanceof TypeError) {
        setError('Could not reach the server. Please ensure both the frontend and backend are running, then refresh and try again.');
      } else {
        setError(error instanceof Error ? error.message : 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Register Your Organization</h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= s ? 'bg-primary text-white' : 'bg-gray-300 text-gray-600'
              }`}
            >
              {s}
            </div>
            {s < 3 && <div className={`w-24 h-1 ${step > s ? 'bg-primary' : 'bg-gray-300'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {step === 1 && (
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-6">Basic Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Organization Name</label>
              <input
                type="text"
                className="w-full border rounded-md px-4 py-2"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Clean Water Foundation"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Organization Type</label>
              <select
                className="w-full border rounded-md px-4 py-2"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as OrganizationType })}
              >
                <option value="">Select type...</option>
                {ORGANIZATION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">City</label>
                <input
                  type="text"
                  className="w-full border rounded-md px-4 py-2"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">State</label>
                <input
                  type="text"
                  className="w-full border rounded-md px-4 py-2"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Country</label>
                <input
                  type="text"
                  className="w-full border rounded-md px-4 py-2"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Latitude</label>
                <input
                  type="number"
                  step="0.0001"
                  className="w-full border rounded-md px-4 py-2"
                  value={formData.lat}
                  onChange={(e) => setFormData({ ...formData, lat: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Longitude</label>
                <input
                  type="number"
                  step="0.0001"
                  className="w-full border rounded-md px-4 py-2"
                  value={formData.lng}
                  onChange={(e) => setFormData({ ...formData, lng: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!formData.name || !formData.type || !formData.city}
              className="w-full bg-primary text-white py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 2: SDG Focus */}
      {step === 2 && (
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-6">SDG Focus Areas</h2>
          <p className="text-gray-600 mb-6">Select all SDGs your organization works on</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {Object.entries(SDG_NAMES).map(([num, name]) => {
              const sdgNum = parseInt(num);
              const isSelected = formData.sdg_focus.includes(sdgNum);
              return (
                <button
                  key={num}
                  onClick={() => handleSdgToggle(sdgNum)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected ? 'border-primary bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  style={{
                    backgroundColor: isSelected ? `${SDG_COLORS[sdgNum]}20` : undefined,
                    borderColor: isSelected ? SDG_COLORS[sdgNum] : undefined,
                  }}
                >
                  <div className="font-semibold text-sm">SDG {num}</div>
                  <div className="text-xs text-gray-600">{name}</div>
                </button>
              );
            })}
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300 font-semibold"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={formData.sdg_focus.length === 0}
              className="flex-1 bg-primary text-white py-3 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Description */}
      {step === 3 && (
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-6">Tell Us More</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Description (max 500 chars)
              </label>
              <textarea
                className="w-full border rounded-md px-4 py-2 h-32"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value.slice(0, 500) })}
                placeholder="What does your organization do? What partnerships are you looking for?"
              />
              <div className="text-sm text-gray-500 text-right">{formData.description.length}/500</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Website (optional)</label>
              <input
                type="url"
                className="w-full border rounded-md px-4 py-2"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.org"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Contact Email (optional)</label>
              <input
                type="email"
                className="w-full border rounded-md px-4 py-2"
                value={formData.contact_email}
                onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                placeholder="contact@example.org"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                disabled={loading}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-md hover:bg-gray-300 font-semibold disabled:opacity-50"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={formData.description.length < 50 || loading}
                className="flex-1 bg-success text-white py-3 rounded-md hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold"
              >
                {loading ? 'Registering...' : 'Register Organization'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
