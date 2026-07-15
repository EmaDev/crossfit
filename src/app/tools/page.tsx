import { ToolsList } from "@/components/organisms/ToolsList";
import { TabScreen } from "@/components/templates/TabScreen";

export default function ToolsPage() {
  return (
    <TabScreen>
      <h1 className="font-display text-3xl font-bold text-foreground mb-1">Herramientas</h1>
      <p className="text-sm text-muted mb-5">Accesos rápidos para usar durante la clase.</p>
      <ToolsList />
    </TabScreen>
  );
}
