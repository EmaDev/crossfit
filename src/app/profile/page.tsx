"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/atoms/Avatar";
import { Icon } from "@/components/atoms/Icon";
import { Skeleton } from "@/components/atoms/Skeleton";
import { ProfileStats } from "@/components/organisms/ProfileStats";
import { RmProgressList } from "@/components/organisms/RmProgressList";
import { WorkoutHistoryList } from "@/components/organisms/WorkoutHistoryList";
import { TabScreen } from "@/components/templates/TabScreen";
import { PROFILE } from "@/data/crossfit";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfileDoc } from "@/hooks/useUserProfileDoc";
import { initialsFromName } from "@/lib/format";

export default function ProfilePage() {
  const { user, loading: authLoading, signOutUser } = useAuth();
  const { profile: userProfile, loading: profileLoading } = useUserProfileDoc(user?.uid);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setDataLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  if (authLoading) {
    return (
      <TabScreen>
        <div className="space-y-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </TabScreen>
    );
  }

  if (!user) {
    return (
      <TabScreen className="flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-surface-alt border border-border flex items-center justify-center text-muted mb-4">
          <Icon name="user" size={28} />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">Iniciá sesión</h1>
        <p className="text-sm text-muted max-w-xs mb-5">
          Creá una cuenta para ver tu progreso de RM, tu historial de clases y comentar en el WOD.
        </p>
        <Link
          href="/login"
          className="rounded-2xl bg-primary text-black font-display text-lg font-bold px-6 py-3 active:scale-[0.98] transition-transform"
        >
          Iniciar sesión
        </Link>
        <Link href="/register" className="mt-3 text-sm text-primary font-semibold">
          Crear cuenta
        </Link>
      </TabScreen>
    );
  }

  const displayName = user.displayName || user.email || PROFILE.name;

  return (
    <TabScreen>
      <div className="flex items-center gap-4 mb-6">
        <Avatar initials={initialsFromName(displayName, "?")} size={64} />
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-2xl font-bold text-foreground leading-tight truncate">
            {displayName}
          </h1>
          <div className="text-sm text-muted">{PROFILE.box}</div>
          <div className="text-xs text-muted/80">{PROFILE.since}</div>
        </div>
        <button
          type="button"
          onClick={() => signOutUser()}
          className="shrink-0 text-xs font-semibold text-muted hover:text-foreground"
        >
          Salir
        </button>
      </div>

      {dataLoading || profileLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <ProfileStats
            streak={userProfile?.currentStreak ?? 0}
            attendanceCount={userProfile?.attendanceCount ?? 0}
            prsMonth={PROFILE.prsMonth}
          />
          <RmProgressList lifts={PROFILE.lifts} />
          <WorkoutHistoryList history={PROFILE.history} />
        </motion.div>
      )}
    </TabScreen>
  );
}
