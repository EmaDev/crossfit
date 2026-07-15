import { StatCard } from "@/components/molecules/StatCard";

interface ProfileStatsProps {
  streak: number;
  attendanceCount: number;
  prsMonth: number;
}

export function ProfileStats({ streak, attendanceCount, prsMonth }: ProfileStatsProps) {
  return (
    <div className="flex gap-3 mb-6">
      <StatCard label="Racha" value={`${streak}d`} icon="flame" />
      <StatCard label="Clases" value={attendanceCount} icon="calendar" />
      <StatCard label="PRs/mes" value={prsMonth} icon="dumbbell" />
    </div>
  );
}
