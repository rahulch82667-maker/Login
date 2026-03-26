import { ReduxProvider } from '@/redux/provider';
import ForgotPasswordForm from '@/components/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <ReduxProvider>
      <ForgotPasswordForm />
    </ReduxProvider>
  );
}