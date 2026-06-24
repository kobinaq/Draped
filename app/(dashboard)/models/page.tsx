import { ModelSelector } from "@/components/generation/model-selector";
import { Badge } from "@/components/ui/badge";

export default function ModelsPage() {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-crimson">Base models</p>
        <h1 className="font-display text-5xl font-semibold">Model library</h1>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Gender", "Size XS-3XL", "Skin tone", "Age range", "Plan access"].map((filter) => <Badge key={filter}>{filter}</Badge>)}
        </div>
      </div>
      <ModelSelector />
    </div>
  );
}
