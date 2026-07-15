"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toIsoDate } from "@/lib/format";

/** `/wod` sin fecha (links viejos, atajos) redirige a la rutina de hoy. */
export default function WodRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/wod/${toIsoDate(new Date())}`);
  }, [router]);

  return null;
}
