import { LoginForm } from "@/components/organisms/LoginForm";
import { SheetScreen } from "@/components/templates/SheetScreen";

export default function LoginPage() {
  return (
    <SheetScreen title="Iniciar sesión" contentClassName="pb-10">
      <LoginForm />
    </SheetScreen>
  );
}
