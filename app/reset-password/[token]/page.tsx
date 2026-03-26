import { ReduxProvider } from '@/redux/provider';
import ResetPasswordForm from '@/components/ResetPasswordForm';

interface ResetPasswordPageProps {
  params: Promise<{
    token: string;
  }>;
}

export default async function ResetPasswordPage({ params }: ResetPasswordPageProps) {
  const { token } = await params;
  
  return (
    <ReduxProvider>
      <ResetPasswordForm token={token} />
    </ReduxProvider>
  );
}