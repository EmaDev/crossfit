import { SectionLabel } from "@/components/atoms/SectionLabel";
import { LiftProgressRow } from "@/components/molecules/LiftProgressRow";
import type { ProfileLift } from "@/types/crossfit";

interface RmProgressListProps {
  lifts: ProfileLift[];
}

export function RmProgressList({ lifts }: RmProgressListProps) {
  return (
    <>
      <SectionLabel>Progreso de RM</SectionLabel>
      <div className="space-y-2.5 mb-6">
        {lifts.map((lift) => (
          <LiftProgressRow key={lift.id} lift={lift} />
        ))}
      </div>
    </>
  );
}
