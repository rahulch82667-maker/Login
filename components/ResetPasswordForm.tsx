'use client';

import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { resetPassword, clearResetPasswordState } from '@/redux/slices/passwordResetSlice';
import { AppDispatch, RootState } from '@/redux/store';
import Image from 'next/image';
import Link from 'next/link';

const ResetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error, success, message } = useSelector(
    (state: RootState) => state.resetPassword
  );
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: ResetPasswordSchema,
    onSubmit: async (values) => {
      await dispatch(resetPassword({
        token,
        password: values.password,
        confirmPassword: values.confirmPassword,
      }));
    },
  });

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, router]);

  useEffect(() => {
    return () => {
      dispatch(clearResetPasswordState());
    };
  }, [dispatch]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="w-full max-w-[520px] md:max-w-[580px] lg:max-w-[640px] rounded-2xl bg-white p-6 md:p-8 lg:p-10 shadow-lg">
        
        {/* Logo and Header */}
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/Logo_.png"
              alt="Company Logo"
              width={100}
              height={100}
              className="object-contain"
              priority
              style={{ width: 'auto', height: 'auto' }}
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Create New Password</h1>
          <p className="text-sm text-gray-500 mt-2">
            Please enter your new password below
          </p>
        </div>

        {/* Success Message */}
        {success && message && (
          <div className="mb-4 rounded-lg bg-green-50 p-4 text-sm text-green-800 border border-green-200">
            <p>{message}</p>
            <p className="mt-2">Redirecting to login page...</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-800 border border-red-200">
            {error}
          </div>
        )}

        {/* Form */}
        {!success && (
          <form onSubmit={formik.handleSubmit} className="space-y-5 md:space-y-6">
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="New Password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  disabled={loading}
                  className={`w-full rounded-lg border px-4 md:px-5 py-3 md:py-3.5 text-base outline-none transition focus:ring-2 ${
                    formik.touched.password && formik.errors.password
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.password}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.confirmPassword}
                disabled={loading}
                className={`w-full rounded-lg border px-4 md:px-5 py-3 md:py-3.5 text-base outline-none transition focus:ring-2 ${
                  formik.touched.confirmPassword && formik.errors.confirmPassword
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.confirmPassword}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 md:py-3.5 font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
              
              <div className="text-center">
                <Link 
                  href="/" 
                  className="text-sm text-blue-600 hover:underline transition"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}