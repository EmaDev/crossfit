import { ToolCard } from "@/components/molecules/ToolCard";

export function ToolsList() {
  return (
    <div className="space-y-2.5">
      <ToolCard
        icon="stopwatch"
        title="Temporizador"
        subtitle="AMRAP, EMOM, For Time, Tabata"
        href="/tools/timer"
      />
      <ToolCard
        icon="plate"
        title="Calculadora de discos"
        subtitle="Cuánto cargar por lado de la barra"
        href="/tools/plates"
      />
      <ToolCard
        icon="dumbbell"
        title="Calculadora de RM"
        subtitle="Epley y Brzycki, con historial"
        href="/rm"
      />
    </div>
  );
}
