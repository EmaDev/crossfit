import { CrossfitTimer } from "@/components/organisms/CrossfitTimer";
import { SheetScreen } from "@/components/templates/SheetScreen";

export default function TimerPage() {
  return (
    <SheetScreen title="Temporizador" contentClassName="pb-10">
      <CrossfitTimer />
    </SheetScreen>
  );
}
