import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { modelPresets } from "@/lib/models";

export function ModelSelector() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {modelPresets.map((model) => (
        <button key={model.id} className="rounded-lg border border-ink/10 bg-white p-3 text-left transition hover:border-crimson hover:shadow-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-bone">
            <Image src={model.image} alt={model.name} fill className="object-cover" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="font-medium">{model.name}</p>
            <Badge>{model.plan}</Badge>
          </div>
          <p className="mt-1 text-xs text-ink/55">{model.gender} · {model.size} · age {model.age}</p>
        </button>
      ))}
    </div>
  );
}
