export const COMPONENTS = ["chat", "voice", "crm"] as const;
export type DemoComponent = typeof COMPONENTS[number];
export type DemoConfig = { components: DemoComponent[]; language: string; instructions: string; voice: string };
export function demoConfig(value: unknown): DemoConfig {
 const v = value && typeof value === "object" ? value as Record<string, unknown> : {};
 const components = Array.isArray(v.components) ? [...new Set(v.components.filter((x): x is DemoComponent => COMPONENTS.includes(x as DemoComponent)))].slice(0, 3) : [...COMPONENTS];
 return { components, language: v.language === "Spanish" ? "Spanish" : "English", instructions: typeof v.instructions === "string" ? v.instructions.slice(0, 1200) : "", voice: "Provider default" };
}
export function chapters(config: DemoConfig) {
 return ["intro", ...config.components, "booking", "complete"];
}
export const CHAPTER_LABEL: Record<string,string> = {intro:"Business intro",chat:"Website & chat",voice:"Receptionist",crm:"AI CRM",booking:"Sample booking",complete:"Wrap-up"};
export const CHAPTER_MS = 5500;
