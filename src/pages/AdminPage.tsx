import React, { useState } from 'react';
import { 
  Lock, KeyRound, Download, Users, FileText, CheckCircle2, 
  Search, SlidersHorizontal, RefreshCw, ChevronRight, LogOut, ShieldAlert
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface AdminPageProps {
  onNavigate: (route: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState<'leads' | 'projects' | 'reviews' | 'config'>('leads');
  const [statusFilter, setStatusFilter] = useState('all');

  // Seeded Admin Leads
  const [leads, setLeads] = useState([
    { id: 'LD-901', name: 'Vikram Mehta', phone: '+91 98201 11234', city: 'Mumbai', type: 'Consultation Booking', budget: '₹15L - ₹20L', status: 'New', date: 'Today, 14:20' },
    { id: 'LD-902', name: 'Dr. Priya Srinivasan', phone: '+91 98201 22345', city: 'Bengaluru', type: 'Full Home Calculator', budget: '₹22L - ₹28L', status: 'Contacted', date: 'Today, 11:15' },
    { id: 'LD-903', name: 'Amitabh Sen', phone: '+91 98201 33456', city: 'Kolkata', type: 'Kitchen Calculator', budget: '₹4.5L', status: 'Meeting Fixed', date: 'Yesterday' },
    { id: 'LD-904', name: 'Kavita Chawla', phone: '+91 98201 44567', city: 'Delhi NCR', type: 'Franchise Enquiry', budget: '₹50L+ Franchise', status: 'In Review', date: 'Yesterday' },
    { id: 'LD-905', name: 'Harish Reddy', phone: '+91 98201 55678', city: 'Hyderabad', type: 'Consultation Booking', budget: '₹35L Villa', status: 'Contract Signed', date: 'Oct 30, 2025' }
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'crystal2026') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleExportCSV = () => {
    const csvRows = [
      ['Lead ID', 'Client Name', 'Phone', 'City', 'Service Type', 'Budget', 'Status', 'Date'],
      ...leads.map(l => [l.id, l.name, l.phone, l.city, l.type, l.budget, l.status, l.date])
    ];
    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `crystal_designs_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateLeadStatus = (id: string, newStatus: string) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  if (!isAuthenticated) {
    return (
      <div style={{ background: 'var(--bg-primary)', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div className="card-luxury" style={{ maxWidth: '440px', width: '100%', padding: '40px', borderRadius: '24px', textAlign: 'center', border: '1.5px solid var(--border-medium)' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '2px solid var(--color-gold)' }}>
            <Lock size={26} color="var(--color-gold)" />
          </div>

          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: 'var(--color-navy)', marginBottom: '8px' }}>
            Crystal Designs Staff Portal
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Enter your internal administrator password to access live client consultation leads, calculator data, and CRM bookings.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ position: 'relative' }}>
              <KeyRound size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                placeholder="Enter password (hint: crystal2026)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 40px',
                  borderRadius: '10px',
                  border: authError ? '2px solid #EF4444' : '1px solid var(--border-medium)',
                  fontSize: '14px',
                  outline: 'none',
                  background: 'var(--bg-surface)'
                }}
              />
            </div>

            {authError && (
              <div style={{ fontSize: '12px', color: '#EF4444', fontWeight: 600 }}>
                Invalid administrator credentials. Please check password.
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '14px' }}>
              Sign In to Admin Dashboard
            </button>
          </form>

          <div style={{ marginTop: '20px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
            Authorized Personnel Only • Session encrypted
          </div>
        </div>
      </div>
    );
  }

  const filteredLeads = statusFilter === 'all'
    ? leads
    : leads.filter(l => l.status.toLowerCase() === statusFilter.toLowerCase());

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '90px' }}>
      {/* Top Banner */}
      <section style={{ background: 'var(--color-navy)', color: '#fff', padding: '30px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-teal)' }}>
                CRYSTAL DESIGNS EXECUTIVE CRM & OPERATIONS
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#fff', marginTop: '4px' }}>
                Operational Admin Dashboard
              </h1>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button onClick={handleExportCSV} className="btn-primary" style={{ padding: '10px 18px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Download size={15} />
                <span>Export Leads (CSV)</span>
              </button>
              <button onClick={() => setIsAuthenticated(false)} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '10px 16px', borderRadius: '10px', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LogOut size={15} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Sub Navigation */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
            {[
              { id: 'leads', label: `Client Leads (${leads.length})` },
              { id: 'projects', label: 'Active Site Projects' },
              { id: 'reviews', label: 'Verified Reviews' },
              { id: 'config', label: 'Pricing & Site Config' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === t.id ? 'var(--color-teal)' : 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Admin Section */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          {activeTab === 'leads' && (
            <div className="card-luxury" style={{ padding: '32px', borderRadius: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)' }}>
                  Inbound Client Enquiries & Calculator Leads
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Status:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px' }}
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="meeting fixed">Meeting Fixed</option>
                    <option value="contract signed">Contract Signed</option>
                  </select>
                </div>
              </div>

              {/* Leads Table */}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13.5px' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-medium)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '12px' }}>Lead ID</th>
                      <th style={{ padding: '12px' }}>Client Name</th>
                      <th style={{ padding: '12px' }}>Phone</th>
                      <th style={{ padding: '12px' }}>City</th>
                      <th style={{ padding: '12px' }}>Source Type</th>
                      <th style={{ padding: '12px' }}>Budget Est.</th>
                      <th style={{ padding: '12px' }}>Status</th>
                      <th style={{ padding: '12px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '14px 12px', fontWeight: 800, color: 'var(--color-navy)' }}>{lead.id}</td>
                        <td style={{ padding: '14px 12px', fontWeight: 700 }}>{lead.name}</td>
                        <td style={{ padding: '14px 12px', color: 'var(--color-teal-dark)', fontWeight: 600 }}>{lead.phone}</td>
                        <td style={{ padding: '14px 12px' }}>{lead.city}</td>
                        <td style={{ padding: '14px 12px' }}>
                          <span style={{ padding: '3px 8px', borderRadius: '6px', background: 'var(--bg-secondary)', fontSize: '11.5px', fontWeight: 600 }}>
                            {lead.type}
                          </span>
                        </td>
                        <td style={{ padding: '14px 12px', fontWeight: 700 }}>{lead.budget}</td>
                        <td style={{ padding: '14px 12px' }}>
                          <span
                            style={{
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontSize: '11px',
                              fontWeight: 800,
                              background: lead.status === 'New' ? '#FEF3C7' : lead.status === 'Contract Signed' ? '#D1FAE5' : 'var(--color-teal-tint)',
                              color: lead.status === 'New' ? '#92400E' : lead.status === 'Contract Signed' ? '#065F46' : 'var(--color-teal-dark)'
                            }}
                          >
                            {lead.status}
                          </span>
                        </td>
                        <td style={{ padding: '14px 12px' }}>
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                            style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px' }}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Meeting Fixed">Meeting Fixed</option>
                            <option value="In Review">In Review</option>
                            <option value="Contract Signed">Contract Signed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Config Inspection Tab */}
          {activeTab === 'config' && (
            <div className="card-luxury" style={{ padding: '32px', borderRadius: '20px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '16px' }}>
                Centralized Configuration Inspection (/config/site.ts & /config/pricing.ts)
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                All business numbers, warranties, phone numbers, and cities live in strictly editable configuration files.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Move-In Guarantee</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{SITE_CONFIG.metrics.moveInGuaranteeDays} Days</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Daily Delay Penalty</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>₹{SITE_CONFIG.metrics.delayPenaltyPerDay}/Day</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Core Warranty</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{SITE_CONFIG.metrics.coreWarrantyYears} Years</div>
                </div>
                <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Supported Cities</div>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-navy)' }}>{SITE_CONFIG.cities.length} Metros & Tier-2</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default AdminPage;
