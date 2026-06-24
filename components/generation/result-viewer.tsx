"use client";

import Image from "next/image";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

export function ResultViewer() {
  return (
    <div className="overflow-hidden rounded-lg border border-ink/10 bg-white">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src="/images/sketch-sample.svg" alt="Original sketch" />}
        itemTwo={<ReactCompareSliderImage src="/images/hero-draped.png" alt="Rendered look" />}
        className="aspect-[16/10]"
      />
      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-bone">
          <Image src="/images/sketch-sample.svg" alt="Sketch" fill className="object-cover" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-bone">
          <Image src="/images/hero-draped.png" alt="Render" fill className="object-cover" />
        </div>
      </div>
    </div>
  );
}
