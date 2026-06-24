import { Download, RefreshCcw, Share2 } from "lucide-react";
import { ResultViewer } from "@/components/generation/result-viewer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function GenerationDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-crimson">Generation {params.id}</p>
        <h1 className="font-display text-5xl font-semibold">Crimson bias gown</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <ResultViewer />
        <Card className="p-5">
          <h2 className="font-display text-3xl font-semibold">Metadata</h2>
          <dl className="mt-5 grid gap-3 text-sm">
            <div><dt className="text-ink/50">Model</dt><dd>Amara · Starter</dd></div>
            <div><dt className="text-ink/50">Style</dt><dd>Editorial, studio, dramatic</dd></div>
            <div><dt className="text-ink/50">Tokens</dt><dd>1 token used</dd></div>
            <div><dt className="text-ink/50">Created</dt><dd>June 24, 2026</dd></div>
          </dl>
          <div className="mt-6 grid gap-2">
            <Button><Download className="h-4 w-4" /> Download PNG</Button>
            <Button variant="secondary"><RefreshCcw className="h-4 w-4" /> Regenerate</Button>
            <Button variant="secondary"><Share2 className="h-4 w-4" /> Share link</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
