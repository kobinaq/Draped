import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const collections = [
  { id: "atelier-ss27", name: "Atelier SS27", count: 18, visibility: "Private", cover: "/images/hero-draped.png" },
  { id: "outerwear", name: "Modular Outerwear", count: 9, visibility: "Public", cover: "/images/model-noor.svg" },
  { id: "client-market", name: "Client Market Edit", count: 12, visibility: "Private", cover: "/images/model-sana.svg" }
];

export function CollectionGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {collections.map((collection) => (
        <a key={collection.id} href={`/collections/${collection.id}`} className="overflow-hidden rounded-lg border border-ink/10 bg-white transition hover:shadow-md">
          <div className="relative aspect-[4/3] bg-bone">
            <Image src={collection.cover} alt={collection.name} fill className="object-cover" />
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{collection.name}</h3>
              <Badge>{collection.visibility}</Badge>
            </div>
            <p className="mt-1 text-sm text-ink/55">{collection.count} looks</p>
          </div>
        </a>
      ))}
    </div>
  );
}
