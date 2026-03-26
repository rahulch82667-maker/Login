'use client';

import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, clearForgotPasswordState } from '@/redux/slices/passwordResetSlice';
import { AppDispatch, RootState } from '@/redux/store';
import Image from 'next/image';
import Link from 'next/link';

const ForgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
});

export default function ForgotPasswordForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, success, message } = useSelector(
    (state: RootState) => state.forgotPassword
  );

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: ForgotPasswordSchema,
    onSubmit: async (values) => {
      await dispatch(forgotPassword(values));
    },
  });

  useEffect(() => {
    return () => {
      dispatch(clearForgotPasswordState());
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-sm text-gray-500 mt-2">
            Enter your email address and we'll send you a link to reset your password
          </p>
        </div>

        {/* Success Message */}
        {success && message && (
          <div className="mb-4 rounded-lg bg-green-50 p-4 text-sm text-green-800 border border-green-200">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-800 border border-red-200">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5 md:space-y-6">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              disabled={loading || success}
              className={`w-full rounded-lg border px-4 md:px-5 py-3 md:py-3.5 text-base outline-none transition focus:ring-2 ${
                formik.touched.email && formik.errors.email
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
              } ${(loading || success) ? 'opacity-50 cursor-not-allowed' : ''}`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-sm text-red-600">{formik.errors.email}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 pt-4">
            <button
              type="submit"
              disabled={loading || success}
              className="w-full rounded-lg bg-blue-600 py-3 md:py-3.5 font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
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
      </div>
    </div>
  );
}