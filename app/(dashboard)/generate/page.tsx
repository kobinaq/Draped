import { Download, Save, Share2, Sparkles } from "lucide-react";
import { GenerationProgress } from "@/components/generation/generation-progress";
import { ModelSelector } from "@/components/generation/model-selector";
import { ResultViewer } from "@/components/generation/result-viewer";
import { SketchUploader } from "@/components/generation/sketch-uploader";
import { StyleConfigurator } from "@/components/generation/style-configurator";
import { Button } from "@/components/ui/button";

export default function GeneratePage() {
  return (
    <div className="grid gap-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-crimson">New generation</p>
        <h1 className="font-display text-5xl font-semibold">Create a rendered look</h1>
      </div>
      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <SketchUploader />
        <div className="grid gap-5">
          <ModelSelector />
          <StyleConfigurator />
        </div>
      </section>
      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <GenerationProgress />
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <div className="flex flex-wrap gap-3">
            <Button><Sparkles className="h-4 w-4" /> Generate Look · 1 token</Button>
            <Button variant="secondary"><Download className="h-4 w-4" /> Download</Button>
            <Button variant="secondary"><Save className="h-4 w-4" /> Save</Button>
            <Button variant="secondary"><Share2 className="h-4 w-4" /> Share</Button>
          </div>
        </div>
      </section>
      <ResultViewer />
    </div>
  );
}
