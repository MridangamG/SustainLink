import { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Users, TrendingUp, Award, Heart } from 'lucide-react';
import type { DashboardStats, SDGDistribution, OrganizationTypeDistribution, Organization } from '../types';

const ORG_TYPE_COLORS: Record<string, string> = {
  NGO: '#4CAF50',
  Startup: '#FF9800',
  University: '#2196F3',
  Government: '#9C27B0',
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [sdgDist, setSdgDist] = useState<SDGDistribution | null>(null);
  const [orgTypes, setOrgTypes] = useState<OrganizationTypeDistribution[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/dashboard/stats').then((r) => r.json()),
      fetch('/api/dashboard/sdg-distribution').then((r) => r.json()),
      fetch('/api/dashboard/organization-types').then((r) => r.json()),
      fetch('/api/organizations').then((r) => r.json()),
    ]).then(([s, sd, ot, orgs]) => {
      setStats(s);
      setSdgDist(sd);
      setOrgTypes(ot);
      setOrganizations(orgs);
    });
  }, []);

  const sdgChartData = sdgDist
    ? sdgDist.labels.map((label, idx) => ({
        name: label,
        projects: sdgDist.data[idx],
      }))
    : [];

  const orgTypeChartData = orgTypes.map((item) => ({
    name: item.type,
    value: item.count,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">Explore Impact Dashboard</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        Visualize SDG collaboration worldwide
      </p>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-primary">{stats.total_partnerships}</div>
            </div>
            <div className="text-gray-600">Total Partnerships</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-success">{stats.active_projects}</div>
            </div>
            <div className="text-gray-600">Active Projects</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-warning">{stats.organizations}</div>
            </div>
            <div className="text-gray-600">Organizations</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-danger rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-danger">
                {(stats.people_impacted / 1000000).toFixed(1)}M
              </div>
            </div>
            <div className="text-gray-600">People Impacted</div>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* SDG Distribution Bar Chart */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Projects per SDG</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sdgChartData}>
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="projects" fill="#1976D2" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Organization Types Pie Chart */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Organization Types</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orgTypeChartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {orgTypeChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={ORG_TYPE_COLORS[entry.name] || '#999'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Organization Network</h2>
        <div className="h-96 rounded-lg overflow-hidden">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {organizations.map((org) => (
              <Marker
                key={org.id}
                position={[org.location.coordinates.lat, org.location.coordinates.lng]}
              >
                <Popup>
                  <div>
                    <strong>{org.name}</strong>
                    <br />
                    {org.type} - {org.location.city}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
