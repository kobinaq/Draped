import { Presentation, Share2 } from "lucide-react";
import { CollectionGrid } from "@/components/collections/collection-grid";
import { Button } from "@/components/ui/button";

export default function CollectionDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-crimson">Collection {params.id}</p>
          <h1 className="font-display text-5xl font-semibold">Atelier SS27</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Share2 className="h-4 w-4" /> Share</Button>
          <Button><Presentation className="h-4 w-4" /> Present</Button>
        </div>
      </div>
      <CollectionGrid />
    </div>
  );
}
