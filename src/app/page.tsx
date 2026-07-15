"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { IconButton } from "@/components/atoms/IconButton";
import { Icon } from "@/components/atoms/Icon";
import { Skeleton } from "@/components/atoms/Skeleton";
import { RestDayNotice } from "@/components/molecules/RestDayNotice";
import { Toast } from "@/components/molecules/Toast";
import { AuthBanner } from "@/components/organisms/AuthBanner";
import { WodCard } from "@/components/organisms/WodCard";
import { TabScreen } from "@/components/templates/TabScreen";
import { WEEKLY_PLAN } from "@/data/crossfit";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { useUserProfileDoc } from "@/hooks/useUserProfileDoc";
import { appConfig } from "@/lib/app.config";
import { getPlanForDate } from "@/lib/crossfit/plan";
import { addDays, formatLongDateEs, toIsoDate } from "@/lib/format";

export default function HomePage() {
  const [initializing, setInitializing] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const { message, showToast } = useToast();
  const { user } = useAuth();
  const { profile } = useUserProfileDoc(user?.uid);

  useEffect(() => {
    const t = setTimeout(() => {
      setSelectedDate(new Date());
      setInitializing(false);
    }, 550);
    return () => clearTimeout(t);
  }, []);

  const ready = !initializing && selectedDate !== null;
  const dayLabel = selectedDate ? formatLongDateEs(selectedDate) : " ";
  const plan = selectedDate ? getPlanForDate(WEEKLY_PLAN, selectedDate) : undefined;
  const isoDate = selectedDate ? toIsoDate(selectedDate) : null;

  function shiftDay(delta: number) {
    setSelectedDate((d) => (d ? addDays(d, delta) : d));
  }

  return (
    <TabScreen>
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {appConfig.name}
          </div>
          <IconButton
            icon="calendar"
            variant="surface"
            size={18}
            aria-label="Historial de rutinas"
            onClick={() => showToast("Historial disponible pronto")}
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <IconButton
            icon="back"
            variant="surface"
            aria-label="Día anterior"
            onClick={() => shiftDay(-1)}
            disabled={!ready}
          />
          <h1 className="font-display text-2xl font-bold text-foreground leading-none text-center flex-1 truncate">
            {dayLabel}
          </h1>
          <IconButton
            icon="chevron"
            variant="surface"
            aria-label="Día siguiente"
            onClick={() => shiftDay(1)}
            disabled={!ready}
          />
        </div>
      </div>

      <AuthBanner />

      {user && profile && (
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5 rounded-full bg-surface-alt px-3 py-1.5 text-sm font-bold text-foreground">
            <Icon name="flame" size={16} className="text-primary" />
            {profile.currentStreak} días
          </div>
          <div className="rounded-full bg-surface-alt px-3 py-1.5 text-sm font-semibold text-muted">
            {profile.attendanceCount} clases totales
          </div>
        </div>
      )}

      {!ready ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : plan ? (
        <motion.div
          key={isoDate}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <WodCard plan={plan} variant="home" detailHref={`/wod/${isoDate}`} />
        </motion.div>
      ) : (
        <RestDayNotice />
      )}

      <Toast text={message} />
    </TabScreen>
  );
}
