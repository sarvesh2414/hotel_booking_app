import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const formatDateTime = (value) => {
  if (!value) {
    return 'Not available';
  }

  return new Date(value).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: user?.name || '',
      phone: user?.phone || '',
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      toast.success('Profile Updated', 'Your account details were saved successfully.');
    } catch (err) {
      toast.error('Update Failed', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <div className="container">
          <button className="back-link" onClick={() => navigate(-1)}>← Back</button>
          <h1 className="page-title" style={{ marginTop: 8 }}>My <span className="text-gradient">Profile</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>Your account details are stored in the backend user table.</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 1100 }}>
        <div className="profile-layout">
          <section className="profile-card hero-card">
            <div className="profile-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
            <div>
              <h2 className="profile-name">{user?.name || 'Guest User'}</h2>
              <p className="profile-email">{user?.email}</p>
            </div>
            <div className="profile-meta-grid">
              <div className="meta-pill">
                <span className="meta-label">User ID</span>
                <span className="meta-value">{user?.id || '-'}</span>
              </div>
              <div className="meta-pill">
                <span className="meta-label">Role</span>
                <span className="meta-value">{user?.role || 'USER'}</span>
              </div>
              <div className="meta-pill">
                <span className="meta-label">Member Since</span>
                <span className="meta-value">{formatDateTime(user?.createdAt)}</span>
              </div>
              <div className="meta-pill">
                <span className="meta-label">Last Login</span>
                <span className="meta-value">{formatDateTime(user?.lastLoginAt)}</span>
              </div>
            </div>
          </section>

          <section className="profile-card form-card">
            <div className="section-header">
              <span className="section-eyebrow">Account Details</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Update Profile</h2>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-control"
                  value={form.name}
                  onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-control" value={user?.email || ''} readOnly />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  className="form-control"
                  value={form.phone}
                  onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="Phone number"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-control" value="Stored securely in the backend" readOnly />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </section>
        </div>
      </div>

      <style>{`
        .profile-page { min-height: 100vh; padding-top: 80px; }
        .profile-layout { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 24px; align-items: start; }
        .profile-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 28px; box-shadow: 0 12px 40px rgba(0,0,0,0.2); }
        .hero-card { display: flex; flex-direction: column; gap: 18px; background: linear-gradient(180deg, rgba(201,168,76,0.06), rgba(255,255,255,0.01)); }
        .profile-avatar {
          width: 84px; height: 84px; border-radius: 22px;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, #c9a84c, #a8873a);
          color: #0b0d12; font-size: 2rem; font-weight: 800;
          box-shadow: 0 12px 30px rgba(201,168,76,0.25);
        }
        .profile-name { font-family: 'Playfair Display', serif; color: var(--text-primary); font-size: 1.9rem; margin-bottom: 6px; }
        .profile-email { color: var(--text-secondary); }
        .profile-meta-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .meta-pill { padding: 14px 16px; border-radius: 14px; background: var(--surface); border: 1px solid var(--border); }
        .meta-label { display: block; font-size: 0.72rem; color: #c9a84c; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; font-weight: 700; }
        .meta-value { display: block; color: var(--text-primary); font-size: 0.92rem; font-weight: 600; word-break: break-word; }
        .form-card .section-header { margin-bottom: 20px; }
        .profile-form { display: flex; flex-direction: column; gap: 16px; }
        .form-control[readonly] { opacity: 0.82; cursor: not-allowed; }
        @media (max-width: 960px) { .profile-layout { grid-template-columns: 1fr; } }
        @media (max-width: 640px) { .profile-meta-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}