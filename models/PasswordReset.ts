import mongoose, { Document } from 'mongoose';

export interface IPasswordReset extends Document {
  email: string;
  token: string; 
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
}

const PasswordResetSchema = new mongoose.Schema<IPasswordReset>({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  token: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  used: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

PasswordResetSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.PasswordReset || 
  mongoose.model<IPasswordReset>('PasswordReset', PasswordResetSchema);