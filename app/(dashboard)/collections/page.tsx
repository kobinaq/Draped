import { Plus } from "lucide-react";
import { CollectionGrid } from "@/components/collections/collection-grid";
import { Button } from "@/components/ui/button";

export default function CollectionsPage() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-crimson">Lookbooks</p>
          <h1 className="font-display text-5xl font-semibold">Collections</h1>
        </div>
        <Button><Plus className="h-4 w-4" /> Create collection</Button>
      </div>
      <CollectionGrid />
    </div>
  );
}
