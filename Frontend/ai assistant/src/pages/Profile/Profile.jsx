import React, { useState, useEffect } from 'react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import authService from "../../services/authService";
import toast from 'react-hot-toast';
import { User, Mail, Lock } from 'lucide-react';

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await authService.getProfile();
        setUsername(data.username);
        setEmail(data.email);
      } catch (error) {
        toast.error("Failed to fetch Profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Minimum 6 characters required");
      return;
    }

    setPasswordLoading(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      toast.success("Password updated ✨");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      toast.error(error.message || "Failed to change password");
    } finally {
      setPasswordLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">

      <PageHeader title="Profile Settings" />

      <div className="space-y-10 mt-8">

        {/* USER INFO */}
        <div className="
          bg-white/80 backdrop-blur-xl 
          border border-emerald-100 
          rounded-3xl p-7 
          shadow-lg shadow-emerald-100/40
        ">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">
            User Information
          </h3>

          <div className="space-y-5">

            {/* Username */}
            <div>
              <label className="text-xs text-slate-500 mb-2 block">
                Username
              </label>

              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />

                <div className="
                  w-full pl-9 pr-3 py-3 
                  border border-emerald-100 
                  rounded-xl bg-emerald-50/40
                  text-sm text-slate-700
                  group-hover:border-emerald-300
                  transition
                ">
                  {username}
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs text-slate-500 mb-2 block">
                Email Address
              </label>

              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />

                <div className="
                  w-full pl-9 pr-3 py-3 
                  border border-emerald-100 
                  rounded-xl bg-emerald-50/40
                  text-sm text-slate-700
                  group-hover:border-emerald-300
                  transition
                ">
                  {email}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* PASSWORD SECTION */}
        <div className="
          bg-white/80 backdrop-blur-xl 
          border border-emerald-100 
          rounded-3xl p-7 
          shadow-lg shadow-emerald-100/40
        ">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">
            Change Password
          </h3>

          <form onSubmit={handleChangePassword} className="space-y-5">

            {/* Input Style (Reusable) */}
            {[
              { label: "Current Password", value: currentPassword, setter: setCurrentPassword },
              { label: "New Password", value: newPassword, setter: setNewPassword },
              { label: "Confirm New Password", value: confirmNewPassword, setter: setConfirmNewPassword }
            ].map((field, i) => (
              <div key={i}>
                <label className="text-xs text-slate-500 mb-2 block">
                  {field.label}
                </label>

                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />

                  <input
                    type="password"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    required
                    className="
                      w-full pl-9 pr-3 py-3 
                      border border-slate-200 
                      rounded-xl text-sm
                      focus:ring-2 focus:ring-emerald-500/20 
                      focus:border-emerald-500
                      group-hover:border-emerald-300
                      transition
                    "
                    placeholder={field.label}
                  />
                </div>
              </div>
            ))}

            {/* BUTTON */}
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={passwordLoading}
                className="
                  px-7 py-2.5 
                  bg-gradient-to-r from-emerald-500 to-teal-500
                  hover:from-emerald-600 hover:to-teal-600
                  text-white text-sm font-medium 
                  rounded-xl 
                  shadow-md hover:shadow-lg
                  transition-all duration-200
                "
              >
                {passwordLoading ? "Changing..." : "Change Password"}
              </Button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;