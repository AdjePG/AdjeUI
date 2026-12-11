import {
  Button,
  Input,
  PALETTE,
  PALETTE_NAMES,
  PALETTE_SHADES,
  palette,
  useToast,
} from "../../AdjeUI.LibraryCore/src";
import { Block, Section } from "../common";

const THEME_TOKENS = [
  "background",
  "foreground",
  "primary",
  "secondary",
  "tertiary",
  "card",
  "border",
  "muted",
  "hover",
  "positive",
  "negative",
  "warning",
  "accent-blue",
  "accent-pink",
];

export function TokensSection() {
  const { toast } = useToast();

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied: ${text}`, "success");
    } catch {
      toast(text, "info");
    }
  }

  return (
    <Section
      id="tokens"
      title="Tokens"
      subtitle="The theme's colours, the controls' heights and the fixed palette."
    >
      <Block name="Theme tokens" text="They change with light and dark. Click one to copy it.">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 w-full">
          {THEME_TOKENS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => copy(`var(--${t})`)}
              className="flex flex-col items-start gap-1 rounded-xl border border-[var(--border)] p-2 text-left hover:bg-[var(--hover)] transition"
            >
              <span className="w-full h-8 rounded-lg border border-[var(--border)]" style={{ background: `var(--${t})` }} />
              <span className="text-[11px] font-mono truncate max-w-full">--{t}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => copy("var(--app-gradient)")}
            className="flex flex-col items-start gap-1 rounded-xl border border-[var(--border)] p-2 text-left hover:bg-[var(--hover)] transition"
          >
            <span className="w-full h-8 rounded-lg" style={{ background: "var(--app-gradient)" }} />
            <span className="text-[11px] font-mono truncate max-w-full">--app-gradient</span>
          </button>
        </div>
      </Block>

      <Block name="Control heights" text="Button, Input and Select share them at each size." props="--control-h-sm 32 · --control-h 38 · --control-h-lg 46">
        <div className="flex items-end gap-3 flex-wrap">
          {(["sm", "md", "lg"] as const).map((s) => (
            <div key={s} className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                <div className="w-28">
                  <Input size={s} placeholder={`Input ${s}`} />
                </div>
                <Button size={s} variant="outline">
                  {s}
                </Button>
              </div>
              <span className="text-[11px] font-mono text-muted">{s === "md" ? "--control-h" : `--control-h-${s}`}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block
        name="Palette"
        text="15 colours × 10 shades, the same in both themes: 500–600 on light, 300–400 on dark. Click to copy; hover for the hex."
        props={'palette("green", 600) → var(--c-green-600) · PALETTE.green[600] → hex'}
      >
        {/* code-scroll: a horizontal bar only. The hover is a ring, not a
            scale, so a swatch never grows past the edge. */}
        <div className="w-full overflow-x-auto overflow-y-hidden code-scroll">
          <div className="min-w-[640px] flex flex-col gap-1 p-1">
            <div className="grid gap-1" style={{ gridTemplateColumns: "72px repeat(10, minmax(0, 1fr))" }}>
              <span />
              {PALETTE_SHADES.map((sh) => (
                <span key={sh} className="text-[10px] font-mono text-muted text-center">
                  {sh}
                </span>
              ))}
            </div>
            {PALETTE_NAMES.map((name) => (
              <div key={name} className="grid gap-1 items-center" style={{ gridTemplateColumns: "72px repeat(10, minmax(0, 1fr))" }}>
                <span className="text-[11px] font-mono text-muted">{name}</span>
                {PALETTE_SHADES.map((sh) => (
                  <button
                    key={sh}
                    type="button"
                    title={`--c-${name}-${sh} · ${PALETTE[name][sh]}`}
                    onClick={() => copy(palette(name, sh))}
                    className="h-7 rounded-md border border-black/5 transition hover:ring-2 hover:ring-[var(--foreground)] hover:ring-offset-2 hover:ring-offset-[var(--card)]"
                    style={{ background: palette(name, sh) }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Block>
    </Section>
  );
}
