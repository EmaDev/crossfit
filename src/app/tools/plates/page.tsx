import { PlateCalculator } from "@/components/organisms/PlateCalculator";
import { SheetScreen } from "@/components/templates/SheetScreen";

export default function PlatesPage() {
  return (
    <SheetScreen title="Calculadora de discos" contentClassName="pb-10">
      <PlateCalculator />
    </SheetScreen>
  );
}
