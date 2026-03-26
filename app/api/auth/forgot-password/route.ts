import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import Admin from '@/models/Admin';
import PasswordReset from '@/models/PasswordReset';
import { sendResetPasswordEmail } from '@/lib/email';
import rateLimit from '@/lib/rateLimit';

const limiter = rateLimit({
  interval: 60 * 60 * 1000, 
  uniqueTokenPerInterval: 500,
});

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'anonymous';
    await limiter.check(3, `forgot-password-${ip}`);

    await dbConnect();

    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address' },
        { status: 400 }
      );
    }
    const user = await Admin.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      console.log(`Password reset requested for non-existent email: ${email}`);
      return NextResponse.json(
        { 
          success: true, 
          message: 'If an account exists with this email, you will receive a password reset link.' 
        },
        { status: 200 }
      );
    }

    await PasswordReset.deleteMany({ 
      email: email.toLowerCase(),
      used: false 
    });

    const resetToken = crypto.randomBytes(32).toString('hex');
    
    const hashedToken = await bcrypt.hash(resetToken, 10);
    
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);

    await PasswordReset.create({
      email: email.toLowerCase(),
      token: hashedToken,
      expiresAt,
      used: false,
    });

    await sendResetPasswordEmail(email, resetToken);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Please Check Your Email For Further Instructions.' 
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Forgot password error:', error);
    
    if (error.message === 'Rate limit exceeded. Please try again later.') {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { 
        success: false, 
        message: error.message || 'An error occurred. Please try again later.' 
      },
      { status: 500 }
    );
  }
}