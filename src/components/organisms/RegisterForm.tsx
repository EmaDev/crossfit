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
import { registerSchema, type RegisterFormData } from "@/validations/schemas";

export function RegisterForm() {
  const router = useRouter();
  const { user, signUp } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) });

  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  async function onSubmit(data: RegisterFormData) {
    setFormError(null);
    try {
      await signUp(data.name, data.email, data.password);
      router.push("/");
    } catch (err) {
      setFormError(getFirebaseAuthErrorMessage(err));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <TextField
        label="Nombre"
        placeholder="Tu nombre"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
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
        placeholder="Mínimo 8 caracteres, 1 mayúscula y 1 número"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <TextField
        label="Repetir contraseña"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      {formError && <p className="text-sm text-danger">{formError}</p>}

      <Button type="submit" loading={isSubmitting} className="mt-2">
        Crear cuenta
      </Button>

      <p className="text-center text-sm text-muted">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="text-primary font-semibold">
          Iniciar sesión
        </Link>
      </p>
    </form>
  );
}
