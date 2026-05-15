import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import { useAppContext } from "../context/AppContext";
import { fullDate } from "../utils/format";

function ProfilePage() {
  const { user, setUser } = useAppContext();
  const [form, setForm] = useState(user);

  return (
    <>
      <PageHeader title="Account Settings" />

      <div className="modern-card profile-card">
        <div className="profile-header-card">
          <img src={form.imageUrl} alt="Profile" className="profile-img-large" />
          <div>
            <h2 className="profile-username-header">{form.username}</h2>
            <p className="muted-paragraph no-margin">Member since {fullDate(form.joined)}</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setUser(form);
          }}
        >
          <div className="row-grid">
            <div className="form-group no-margin">
              <label>Username</label>
              <input
                className="form-control"
                value={form.username}
                onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
              />
            </div>
            <div className="form-group no-margin">
              <label>Email Address</label>
              <input
                className="form-control"
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
          </div>

          <div className="row-grid">
            <div className="form-group no-margin">
              <label>First Name</label>
              <input
                className="form-control"
                value={form.firstName}
                onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
              />
            </div>
            <div className="form-group no-margin">
              <label>Last Name</label>
              <input
                className="form-control"
                value={form.lastName}
                onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Profile Picture URL</label>
            <input
              className="form-control"
              value={form.imageUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
            />
          </div>

          <div className="header-actions align-right">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>

      <div className="modern-card profile-card danger-zone">
        <h3>Danger Zone</h3>
        <p className="muted-paragraph">Once you delete your account, there is no going back. Please be certain.</p>
        <button className="btn btn-danger-outline" disabled>
          Delete Account
        </button>
      </div>
    </>
  );
}

export default ProfilePage;
