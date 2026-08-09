import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  HelpCircle,
} from 'lucide-react';

import API from '../api';

export default function AuthModal({
  isOpen,
  onClose,
  onAuthSuccess,
}) {
  const [viewState, setViewState] = useState('login');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    recoveryAnswer: '',
    newPassword: '',
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Load remembered login details
  useEffect(() => {
    if (isOpen && viewState === 'login') {
      const savedEmail = localStorage.getItem('rm_email');
      const savedPass = localStorage.getItem('rm_password');

      if (savedEmail && savedPass) {
        setFormData((prev) => ({
          ...prev,
          email: savedEmail,
          password: savedPass,
        }));

        setRememberMe(true);
      }
    }
  }, [isOpen, viewState]);

  if (!isOpen) {
    return null;
  }

  // Determine which password should be validated
  const passwordToTest =
    viewState === 'forgot'
      ? formData.newPassword
      : formData.password;

  // Password requirements
  const criteria = {
    length: passwordToTest.length >= 6,
    uppercase: /[A-Z]/.test(passwordToTest),
    number: /[0-9]/.test(passwordToTest),
    special: /[!@#$%^&*]/.test(passwordToTest),
  };

  // Handle authentication
  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      // =========================
      // FORGOT PASSWORD
      // =========================
      if (viewState === 'forgot') {
        if (
          !formData.email ||
          !formData.recoveryAnswer ||
          !formData.newPassword
        ) {
          throw new Error('All recovery fields are required.');
        }

        if (
          !criteria.length ||
          !criteria.uppercase ||
          !criteria.number ||
          !criteria.special
        ) {
          throw new Error(
            'New password must contain at least 6 characters, one uppercase letter, one number, and one special character.'
          );
        }

        const res = await API.post('/auth/forgot-password', {
          email: formData.email,
          recoveryAnswer: formData.recoveryAnswer,
          newPassword: formData.newPassword,
        });

        setSuccessMsg(
          res.data.message || 'Password reset successfully.'
        );

        setTimeout(() => {
          setSuccessMsg('');
          setViewState('login');

          setFormData((prev) => ({
            ...prev,
            password: '',
            newPassword: '',
            recoveryAnswer: '',
          }));
        }, 2500);

        return;
      }

      // =========================
      // REGISTER
      // =========================
      if (viewState === 'register') {
        if (
          !formData.name ||
          !formData.email ||
          !formData.password ||
          !formData.recoveryAnswer
        ) {
          throw new Error('All registration fields are required.');
        }

        if (
          !criteria.length ||
          !criteria.uppercase ||
          !criteria.number ||
          !criteria.special
        ) {
          throw new Error(
            'Password must contain at least 6 characters, one uppercase letter, one number, and one special character.'
          );
        }

        const res = await API.post('/auth/register', {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          recoveryAnswer: formData.recoveryAnswer,
        });

        handleSessionSuccess(
          res.data.token,
          res.data.user
        );

        return;
      }

      // =========================
      // LOGIN
      // =========================
      if (viewState === 'login') {
        if (!formData.email || !formData.password) {
          throw new Error('Please input your credentials.');
        }

        const res = await API.post('/auth/login', {
          email: formData.email,
          password: formData.password,
        });

        // Remember login details
        if (rememberMe) {
          localStorage.setItem('rm_email', formData.email);
          localStorage.setItem(
            'rm_password',
            formData.password
          );
        } else {
          localStorage.removeItem('rm_email');
          localStorage.removeItem('rm_password');
        }

        handleSessionSuccess(
          res.data.token,
          res.data.user
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          'Operation failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle successful login/register
  const handleSessionSuccess = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    setSuccessMsg('Welcome back, ' + user.name);

    setTimeout(() => {
      onAuthSuccess(user);
      setSuccessMsg('');
      onClose();
    }, 1500);
  };

  // Change form field
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Switch between views
  const switchView = (view) => {
    setViewState(view);
    setError('');
    setSuccessMsg('');
    setShowPassword(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 shadow-xl">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 cursor-pointer rounded-xl p-2 hover:bg-slate-50"
        >
          <X className="h-5 w-5 text-slate-400" />
        </button>

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 w-fit rounded-2xl bg-amber-100 p-3 text-amber-600">
            <ShieldCheck className="h-6 w-6" />
          </div>

          <h3 className="text-2xl font-black text-slate-900">
            {viewState === 'login' && 'Welcome Back'}

            {viewState === 'register' &&
              'Join FoodWarrior'}

            {viewState === 'forgot' &&
              'Reset Password'}
          </h3>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="mb-4 rounded-xl bg-emerald-50 p-3.5 text-xs font-bold text-emerald-700">
            {successMsg}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 p-3.5 text-xs font-semibold text-rose-600">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleAuthSubmit}
          className="space-y-4"
        >

          {/* Full Name - Register Only */}
          {viewState === 'register' && (
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  placeholder="Chidi Okafor"
                  value={formData.name}
                  onChange={(e) =>
                    handleChange(
                      'name',
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  handleChange(
                    'email',
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
              />
            </div>
          </div>

          {/* Password - Login/Register */}
          {viewState !== 'forgot' && (
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type={
                    showPassword
                      ? 'text'
                      : 'password'
                  }
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    handleChange(
                      'password',
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-11 text-sm outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Recovery Question - Register/Forgot */}
          {viewState !== 'login' && (
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
                Security Question: Your First School City?
              </label>

              <div className="relative">
                <HelpCircle className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  placeholder="e.g., Lagos"
                  value={formData.recoveryAnswer}
                  onChange={(e) =>
                    handleChange(
                      'recoveryAnswer',
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
                />
              </div>
            </div>
          )}

          {/* New Password - Forgot Password */}
          {viewState === 'forgot' && (
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-500">
                New Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type={
                    showPassword
                      ? 'text'
                      : 'password'
                  }
                  placeholder="••••••••"
                  value={formData.newPassword}
                  onChange={(e) =>
                    handleChange(
                      'newPassword',
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-11 pr-11 text-sm outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Remember Me / Forgot Password */}
          {viewState === 'login' && (
            <div className="flex items-center justify-between text-xs font-semibold select-none">

              <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 rounded-md border-slate-200 accent-amber-500"
                />

                Remember Me
              </label>

              <button
                type="button"
                onClick={() =>
                  switchView('forgot')
                }
                className="cursor-pointer text-amber-600 hover:text-amber-700"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Password Requirements */}
          {viewState !== 'login' && (
            <div className="space-y-1 rounded-xl bg-slate-50 p-3 text-xs">

              <div
                className={
                  criteria.length
                    ? 'font-bold text-emerald-600'
                    : 'text-slate-400'
                }
              >
                • Minimum 6 characters
              </div>

              <div
                className={
                  criteria.uppercase
                    ? 'font-bold text-emerald-600'
                    : 'text-slate-400'
                }
              >
                • 1 uppercase letter
              </div>

              <div
                className={
                  criteria.number
                    ? 'font-bold text-emerald-600'
                    : 'text-slate-400'
                }
              >
                • 1 number
              </div>

              <div
                className={
                  criteria.special
                    ? 'font-bold text-emerald-600'
                    : 'text-slate-400'
                }
              >
                • 1 special character
              </div>

            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? 'Processing...'
              : viewState === 'login'
              ? 'Sign In'
              : viewState === 'register'
              ? 'Create Account'
              : 'Reset Password'}
          </button>

          {/* Bottom Navigation */}
          <div className="pt-2 text-center text-xs text-slate-500">

            {viewState === 'login' ? (
              <button
                type="button"
                onClick={() =>
                  switchView('register')
                }
                className="cursor-pointer font-semibold text-amber-600 hover:underline"
              >
                Don't have an account? Sign Up
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  switchView('login')
                }
                className="cursor-pointer font-semibold text-amber-600 hover:underline"
              >
                Back to Login
              </button>
            )}

          </div>

        </form>
      </div>
    </div>
  );
};
