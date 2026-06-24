"use client";

const groups: Array<{ label: string; options: string[] }> = [
  { label: "Garment", options: ["Tops", "Bottoms", "Dress", "Outerwear", "Full Look", "Accessories"] },
  { label: "Style", options: ["Editorial", "E-Commerce", "Runway", "Lookbook"] },
  { label: "Background", options: ["Studio White", "Gradient", "Outdoor", "Runway", "Custom color"] },
  { label: "Lighting", options: ["Natural", "Studio", "Dramatic", "Soft"] }
];

export function StyleConfigurator() {
  return (
    <div className="grid gap-5 rounded-lg border border-ink/10 bg-white p-5">
      {groups.map(({ label, options }) => (
        <fieldset key={label}>
          <legend className="text-sm font-medium">{label}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {options.map((option, index) => (
              <label key={option} className="cursor-pointer">
                <input type="radio" name={label} defaultChecked={index === 0} className="peer sr-only" />
                <span className="inline-flex rounded-md border border-ink/10 px-3 py-2 text-sm text-ink/70 peer-checked:border-crimson peer-checked:bg-crimson peer-checked:text-white">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
