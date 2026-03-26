import Login from "@/components/Login";
import { ReduxProvider } from "@/redux/provider";

export default function Home() {
  return (
    <ReduxProvider>
      <Login />
    </ReduxProvider>
  );
}
