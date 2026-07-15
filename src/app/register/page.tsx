import { RegisterForm } from "@/components/organisms/RegisterForm";
import { SheetScreen } from "@/components/templates/SheetScreen";

export default function RegisterPage() {
  return (
    <SheetScreen title="Crear cuenta" contentClassName="pb-10">
      <RegisterForm />
    </SheetScreen>
  );
}
