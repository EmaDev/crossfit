"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/atoms/Button";
import { TextField } from "@/components/atoms/TextField";
import { useAuth } from "@/hooks/useAuth";
import { getFirebaseAuthErrorMessage } from "@/lib/firebase-errors";
import { loginSchema, type LoginFormData } from "@/validations/schemas";

export function LoginForm() {
  const router = useRouter();
  const { user, signIn } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  async function onSubmit(data: LoginFormData) {
    setFormError(null);
    try {
      await signIn(data.email, data.password);
      router.push("/");
    } catch (err) {
      setFormError(getFirebaseAuthErrorMessage(err));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <TextField
        label="Correo"
        type="email"
        placeholder="vos@ejemplo.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <TextField
        label="Contraseña"
        type="password"
        placeholder="Tu contraseña"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      {formError && <p className="text-sm text-danger">{formError}</p>}

      <Button type="submit" loading={isSubmitting} className="mt-2">
        Iniciar sesión
      </Button>

      <p className="text-center text-sm text-muted">
        ¿No tenés cuenta?{" "}
        <Link href="/register" className="text-primary font-semibold">
          Crear cuenta
        </Link>
      </p>
    </form>
  );
}
