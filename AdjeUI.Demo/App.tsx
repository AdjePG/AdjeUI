import { useEffect, useState } from "react";
import {
  Bell,
  Boxes,
  FormInput,
  ExternalLink,
  Layers,
  LayoutTemplate,
  LogOut,
  MousePointerClick,
  Palette,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  SideNavAction,
  SideNavBrand,
  SideNavUser,
  Button,
  IconChip,
  Overline,
  PageHeader,
  Pill,
  SideNav,
  SideNavSkeleton,
  Switch,
  ToastProvider,
  palette,
  useTheme,
  useToast,
} from "../AdjeUI.LibraryCore/src";
import { SITES, SkeletonsContext } from "./common";
import { TokensSection } from "./sections/Tokens";
import { PrimitivesSection } from "./sections/Primitives";
import { ControlsSection } from "./sections/Controls";
import { FormsSection } from "./sections/Forms";
import { OverlaysSection } from "./sections/Overlays";
import { DataSection } from "./sections/Data";
import { LayoutSection } from "./sections/Layout";

// AdjeUI showcase: one section per category, with live examples of EVERY
// prop of each component. Start it with `npm run demo` (port 4400).

const SECTIONS = [
  { id: "tokens", label: "Tokens", icon: <Palette size={18} /> },
  { id: "primitives", label: "Primitives", icon: <Boxes size={18} /> },
  { id: "controls", label: "Controls", icon: <MousePointerClick size={18} /> },
  { id: "forms", label: "Forms", icon: <FormInput size={18} /> },
  { id: "overlays", label: "Overlays", icon: <Layers size={18} /> },
  { id: "data", label: "Data", icon: <Table2 size={18} /> },
  { id: "layout", label: "Layout", icon: <LayoutTemplate size={18} /> },
];

export function App() {
  return (
    <ToastProvider>
      <Showcase />
    </ToastProvider>
  );
}

// The demo IS an app with the real layout: .app-shell = SideNav (three zones) +
// scrolling main. Narrow the window below 768px: the SideNav hides and the
// hamburger shows up in the PageHeader.
function Showcase() {
  const { toast } = useToast();
  // useTheme: the same hook the apps use (system → light → dark).
  const { cycleTheme, themeLabel, ThemeIcon } = useTheme("adjeui-demo-theme");
  const [active, setActive] = useState(() => (typeof location !== "undefined" && location.hash.slice(1)) || "tokens");
  const [site, setSite] = useState("academy");
  const [skeletons, setSkeletons] = useState(false);

  // The visible section sets the active menu item.
  useEffect(() => {
    const main = document.getElementById("demo-main");
    if (!main) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { root: main, rootMargin: "-80px 0px -60% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="app-shell">
      {/* The Skeletons switch shows the rail on its way too (an app shows it while the session loads). */}
      {skeletons ? (
        <SideNavSkeleton items={SECTIONS.length} />
      ) : (
        <SideNav
          top={
            <SideNavBrand href="#tokens" title="AdjeUI" icon={<IconChip size="lg"><Sparkles size={16} /></IconChip>}>
              AdjeUI <Pill color={palette("violet", 600)}>v4</Pill>
            </SideNavBrand>
          }
          items={SECTIONS.map((s) => ({ href: `#${s.id}`, label: s.label, icon: s.icon }))}
          activePath={`#${active}`}
          bottom={
            <>
              <SideNavAction icon={<Bell size={17} className="text-muted" />} label="Notifications" badge={2} placement="top" popoverWidth={300}>
                {({ close }) => (
                  <div className="p-1">
                    <Overline as="div" className="px-2.5 pt-1.5 pb-1">Notifications</Overline>
                    {["New component: SideNavAction", "The fixed palette now has 15 colors"].map((t) => (
                      <button key={t} type="button" onClick={close} className="w-full flex items-start gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] hover:bg-[var(--hover)]">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-[var(--accent-blue)]" />
                        <span className="flex-1">{t}</span>
                      </button>
                    ))}
                  </div>
                )}
              </SideNavAction>
              <SideNavUser
                name="Adje"
                subtitle={SITES.find((s) => s.id === site)!.name}
                groups={[
                  {
                    title: "You are in",
                    items: SITES.map((s) => ({ key: s.id, label: s.name, hint: s.detail, active: s.id === site, onClick: () => setSite(s.id) })),
                  },
                  {
                    title: "Account",
                    items: [
                      { label: `Theme: ${themeLabel}`, icon: <ThemeIcon size={16} />, onClick: cycleTheme },
                      { label: "Repository", hint: "github.com/AdjePG/AdjeUI", icon: <ExternalLink size={16} />, onClick: () => window.open("https://github.com/AdjePG/AdjeUI", "_blank") },
                      { label: "Sign out", icon: <LogOut size={16} />, danger: true, onClick: () => toast("Here the app would sign out.", "info") },
                    ],
                  },
                ]}
              />
            </>
          }
        />
      )}

      <main id="demo-main" className="custom-scrollbar overflow-y-auto">
        <PageHeader
          icon={<Sparkles size={17} />}
          title="AdjeUI"
          actions={
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[13px] text-muted">
                <span className="max-sm:hidden">Skeletons</span>
                <Switch checked={skeletons} onChange={setSkeletons} label="Show every skeleton" />
              </span>
              <Button variant="outline" size="sm" onClick={cycleTheme} title="Switch theme (useTheme)">
                <ThemeIcon size={14} /> {themeLabel}
              </Button>
            </div>
          }
        />

        <SkeletonsContext.Provider value={skeletons}>
          <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-5 flex flex-col gap-12">
            <TokensSection />
            <PrimitivesSection />
            <ControlsSection />
            <FormsSection />
            <OverlaysSection />
            <DataSection />
            <LayoutSection />
          </div>
        </SkeletonsContext.Provider>
      </main>
    </div>
  );
}


