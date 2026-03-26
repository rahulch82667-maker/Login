import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import Admin from '@/models/Admin';
import PasswordReset from '@/models/PasswordReset';

interface RouteParams {
  params: Promise<{
    token: string;
  }>;
}

export async function POST(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    await dbConnect();

    const { token } = await params;
    const { password, confirmPassword } = await request.json();

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Reset token is required' },
        { status: 400 }
      );
    }

    if (!password || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: 'Password and confirm password are required' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: 'Passwords do not match' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    const resetRequests = await PasswordReset.find({
      used: false,
      expiresAt: { $gt: new Date() },
    });

    let validRequest = null;
    for (const request of resetRequests) {
      const isValid = await bcrypt.compare(token, request.token);
      if (isValid) {
        validRequest = request;
        break;
      }
    }

    if (!validRequest) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired reset token' },
        { status: 400 }
      );
    }

    const user = await Admin.findOne({ email: validRequest.email });
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    user.password = hashedPassword;
    await user.save();

    validRequest.used = true;
    await validRequest.save();

    await PasswordReset.deleteMany({ 
      email: validRequest.email,
      used: false 
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'Password has been reset successfully. You can now login with your new password.' 
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: error.message || 'An error occurred. Please try again.' 
      },
      { status: 500 }
    );
  }
}