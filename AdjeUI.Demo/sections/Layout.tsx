import { useState } from "react";
import {
  BarChart3,
  Bell,
  BookOpen,
  ChevronsUpDown,
  Download,
  Layers,
  LogOut,
  Package,
  Pencil,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import {
  Menu,
  Popover,
  SideNavAction,
  SideNavUser,
  Avatar,
  BannerCardSkeleton,
  Button,
  Card,
  Carousel,
  Collapsible,
  IconButton,
  IconChip,
  ListSkeleton,
  Overline,
  PageHeader,
  PageHeaderSkeleton,
  PageSkeleton,
  SectionNav,
  SectionTitle,
  SectionTitleSkeleton,
  TextSkeleton,
  Toolbar,
  palette,
  useTheme,
  useToast,
} from "../../AdjeUI.LibraryCore/src";
import { SITES, Block, Frame, Section } from "../common";

// ---------------- layout ----------------

const PEOPLE = [
  { name: "Ada Lovelace", detail: "English B1 · 8 of 12 lessons", color: palette("teal", 600) },
  { name: "Grace Hopper", detail: "English B2 · Started yesterday", color: palette("violet", 600) },
  { name: "Alan Turing", detail: "French A2 · 3 of 10 lessons", color: palette("rose", 600) },
  { name: "Katherine Johnson", detail: "English C1 · Finished", color: palette("amber", 600) },
];

// What the apps build their lists and grids with, for the loaded side of the layout skeletons: a row (32px picture,
// a title, a line of detail, an action) and a card headed by a banner with a face over its edge.
function DemoList() {
  return (
    <div className="card divide-y divide-[var(--border)] overflow-hidden">
      {PEOPLE.map((p) => (
        <div key={p.name} className="flex items-center gap-3 px-3 py-2.5">
          <Avatar name={p.name} color={p.color} decorative />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{p.name}</div>
            <div className="mt-0.5 flex min-h-5 min-w-0 items-center text-xs text-muted">
              <span className="truncate">{p.detail}</span>
            </div>
          </div>
          <IconButton label="Edit"><Pencil size={14} /></IconButton>
        </div>
      ))}
    </div>
  );
}

function DemoBannerCard({ name, detail, color }: (typeof PEOPLE)[number]) {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="aspect-[4/1] w-full" style={{ background: color }} />
      <div className="flex flex-1 flex-col gap-3 px-4 pb-4">
        <Avatar name={name} color={color} size="lg" decorative className="relative -mt-6 ring-4 ring-[var(--card)]" />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold leading-snug">{name}</h3>
          <div className="mt-1.5 truncate text-xs text-muted">{detail}</div>
        </div>
        <div className="mt-auto flex items-center gap-2 pt-1">
          <Button size="sm" variant="outline">Open profile</Button>
        </div>
      </div>
    </div>
  );
}

export function LayoutSection() {
  const { toast } = useToast();
  const { cycleTheme, themeLabel, ThemeIcon } = useTheme("adjeui-demo-theme");
  const [headerTab, setHeaderTab] = useState("series");
  const [settingsSection, setSettingsSection] = useState<"general" | "look" | "people" | "delete">("general");
  const [site, setSite] = useState("academy");
  const current = SITES.find((s) => s.id === site)!;

  return (
    <Section id="layout" title="Layout" subtitle="src/layout — app navigation (SideNav), page header, section titles and accordions">
      <Card className="flex flex-col gap-4">
        <Block name="SideNav: three zones (top · menu · bottom), collapsible to icons only. The one on the left of this page is the real example">
          <div className="grid md:grid-cols-[260px_1fr] gap-4 w-full items-start">
            {/* Pieces for the top and bottom zones, on their own to see them up close */}
            <Frame className="p-3 flex flex-col gap-3 bg-[var(--secondary)]">
              <div>
                <Overline as="div" className="px-1 mb-1">top · You are in</Overline>
                <Popover
                  trigger={({ open, toggle }) => (
                    <button
                      type="button"
                      onClick={toggle}
                      aria-expanded={open}
                      className="w-full flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-left hover:border-[var(--accent-blue)] transition"
                    >
                      <IconChip><BookOpen size={14} /></IconChip>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[13px] font-bold truncate">{current.name}</span>
                        <span className="block text-[12px] text-muted truncate">{current.detail}</span>
                      </span>
                      <ChevronsUpDown size={14} className="text-muted shrink-0" />
                    </button>
                  )}
                >
                  {({ close }) => (
                    <Menu
                      title="Switch site"
                      onPick={close}
                      items={SITES.map((s) => ({ label: s.name, hint: s.detail, active: s.id === site, onClick: () => setSite(s.id) }))}
                    />
                  )}
                </Popover>
              </div>
              <div className="border-t border-dashed border-[var(--border)] pt-3 flex flex-col gap-1">
                <Overline as="div" className="px-1 mb-1">bottom · SideNavAction + SideNavUser</Overline>
                <SideNavAction icon={<Bell size={17} className="text-muted" />} label="Notifications" badge={3} placement="top">
                  <div className="p-3 text-[13px] text-muted">Any content: notices, filters, help…</div>
                </SideNavAction>
                <SideNavAction icon={<Settings size={17} className="text-muted" />} label="Direct action (no popover)" onClick={() => toast("Direct action.", "info")} />
                <SideNavUser
                  name="Adrià Pulido"
                  subtitle="adria@mail.com"
                  menuTitle="Account"
                  items={[
                    { label: `Theme: ${themeLabel}`, icon: <ThemeIcon size={16} />, onClick: cycleTheme },
                    { label: "My details", icon: <Settings size={16} />, onClick: () => toast("The details modal would go here.", "info") },
                    { label: "Sign out", icon: <LogOut size={16} />, danger: true, onClick: () => toast("Signed out (demo).", "info") },
                  ]}
                />
              </div>
            </Frame>
            <div className="text-[13px] text-muted leading-relaxed flex flex-col gap-2">
              <p>
                <b className="text-[var(--foreground)]">top</b>: any node (logo, site switcher, bell). The usual one is <code className="font-mono">SideNavBrand</code> (icon + name linked, same row as the items and faded when collapsed). If the content does not adapt on its own, <code className="font-mono">topCompact</code> gives the reduced version. <code className="font-mono">logo</code> + <code className="font-mono">logoHref</code> are deprecated.
              </p>
              <p>
                <b className="text-[var(--foreground)]">menu</b>: <code className="font-mono">items</code> with href/label/icon; the active one is set by <code className="font-mono">activePath</code>. It scrolls if it does not fit.
              </p>
              <p>
                <b className="text-[var(--foreground)]">bottom</b>: anything (the one on this page has notifications + user, and the site switcher lives inside the user menu via <code className="font-mono">groups</code>). Ready-made pieces: <code className="font-mono">SideNavAction</code> (icon + label + badge, direct action or popover: notifications, notices…), <code className="font-mono">SideNavUser</code> (avatar + name that opens a <code className="font-mono">Menu</code>). All of them adapt to compact mode.
              </p>
              <p>
                <b className="text-[var(--foreground)]">Compact</b>: the "Collapse" button in the footer leaves the rail at 73px with icons only (tooltip with the name) and it is remembered in localStorage. <code className="font-mono">topCompact</code>/<code className="font-mono">bottomCompact</code> give the reduced version of the zones if needed; <code className="font-mono">useSideNavCompact()</code> for your own content.
              </p>
              <p>
                <b className="text-[var(--foreground)]">Mobile (&lt; 768px)</b>: the SideNav hides to the left and the PageHeader draws ☰ automatically (no provider, via <code className="font-mono">sideNavState</code>). It closes on navigation, with the X, Escape or the backdrop. Narrow this window to see it.
              </p>
            </div>
          </div>
        </Block>

        <Block
          name="PageHeader with tabs (row 2 flush with the edge) and actions · PageHeaderSkeleton (tabs, actions = the real ones); with the icon known, the real PageHeader with a TextSkeleton title"
          skeleton={
            <Frame className="overflow-hidden [&>header]:!static [&>header]:!z-0">
              <PageHeaderSkeleton
                tabs={3}
                actions={
                  <Toolbar
                    items={[
                      { key: "exp", label: "Export", icon: <Download size={14} /> },
                      { key: "new", label: "New series", icon: <Plus size={14} />, variant: "primary", pinned: true },
                    ]}
                  />
                }
              />
              <div className="p-4 text-[13px] text-muted">Active tab: {headerTab}. The real PageHeader is the fixed one at the top of this page.</div>
            </Frame>
          }
        >
          <Frame className="overflow-hidden [&>header]:!static [&>header]:!z-0">
            <PageHeader
              icon={<Layers size={17} />}
              title="Catalog"
              tabs={{
                value: headerTab,
                onChange: setHeaderTab,
                options: [
                  { value: "series", label: "Series", icon: <Layers size={14} /> },
                  { value: "types", label: "Types", icon: <Package size={14} /> },
                  { value: "stats", label: "Statistics", icon: <BarChart3 size={14} /> },
                ],
              }}
              actions={
                <Toolbar
                  items={[
                    { key: "exp", label: "Export", icon: <Download size={14} /> },
                    { key: "new", label: "New series", icon: <Plus size={14} />, variant: "primary", pinned: true },
                  ]}
                />
              }
            />
            <div className="p-4 text-[13px] text-muted">Active tab: {headerTab}. The real PageHeader is the fixed one at the top of this page.</div>
          </Frame>
        </Block>

        <Block
          name="SectionTitle (full / title only) · SectionTitleSkeleton (icon, subtitle, right = the real actions)"
          skeleton={
            <div className="w-full">
              <SectionTitleSkeleton subtitle right={<Button size="sm" variant="outline"><Plus size={13} /> Action</Button>} />
              <SectionTitleSkeleton icon={false} />
            </div>
          }
        >
          <div className="w-full">
            <SectionTitle
              icon={<Layers size={14} />}
              title="SectionTitle"
              subtitle="With chip, subtitle, help and actions on the right"
              help={<p>The standard title inside a Card.</p>}
              right={<Button size="sm" variant="outline"><Plus size={13} /> Action</Button>}
            />
            <SectionTitle title="Minimal SectionTitle (title only)" />
          </div>
        </Block>

        <Block name="SectionNav: a settings page's sections (a column when wide, a sideways row on a phone)">
          <Frame className="grid gap-4 p-4 md:grid-cols-[200px_minmax(0,1fr)]">
            <SectionNav
              value={settingsSection}
              onChange={setSettingsSection}
              items={[
                { value: "general", label: "General", icon: <Settings size={16} /> },
                { value: "look", label: "Look", icon: <Layers size={16} /> },
                { value: "people", label: "People", icon: <BookOpen size={16} /> },
                { value: "delete", label: "Delete space", icon: <LogOut size={16} />, danger: true, apart: true },
              ]}
            />
            <div className="text-[13px] text-muted">Open: {settingsSection}</div>
          </Frame>
        </Block>

        <Collapsible title="Collapsible: how is AdjeUI organized?" icon={<Package size={14} />} defaultOpen>
          <p>
            One component per file in <b>src/</b>, grouped by category: tokens, primitives, controls,
            forms, overlays, data and layout. The <b>src/index.ts</b> barrel exports everything.
          </p>
        </Collapsible>
        <Collapsible title="Collapsible closed by default, no icon">
          <p>Content folded until opened.</p>
        </Collapsible>

        <SectionTitle title="Carousel" subtitle="One row: the items share the width, and below 180 px each the row scrolls" />
        <Block
          name="While loading, the Carousel stays and holds its items' skeletons"
          skeleton={
            <Carousel itemWidth={180} label="Carousel demo" className="w-full">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl border border-[var(--border)] p-4">
                  <TextSkeleton className="w-10 text-2xl font-bold" />
                  <TextSkeleton className="w-20 text-[13px]" />
                </div>
              ))}
            </Carousel>
          }
        >
          <Carousel itemWidth={180} label="Carousel demo" className="w-full">
            {["Courses", "Students", "To grade", "Groups", "Lessons"].map((t, i) => (
              <div key={t} className="rounded-xl border border-[var(--border)] p-4">
                <div className="text-2xl font-bold">{(i + 1) * 7}</div>
                <div className="text-[13px] text-muted">{t}</div>
              </div>
            ))}
          </Carousel>
        </Block>
        <SectionTitle title="Carousel with fade" subtitle="fade: the side with more to see fades out" />
        <Carousel itemWidth={180} label="Carousel with fade" fade>
          {["Courses", "Students", "To grade", "Groups", "Lessons"].map((t, i) => (
            <div key={t} className="rounded-xl border border-[var(--border)] p-4">
              <div className="text-2xl font-bold">{(i + 1) * 7}</div>
              <div className="text-[13px] text-muted">{t}</div>
            </div>
          ))}
        </Carousel>

        <SectionTitle title="Skeletons of the layouts apps repeat" subtitle="AdjeUI has no component for them, so each skeleton is measured like the apps build them" />
        <Block
          name="ListRowSkeleton · ListSkeleton (rows, lead circle | square | none, detail, action): a 32px picture, a title, a line of detail, an action"
          skeleton={
            <div className="w-full">
              <ListSkeleton rows={4} />
            </div>
          }
        >
          <div className="w-full">
            <DemoList />
          </div>
        </Block>
        <Block
          name="BannerCardSkeleton (banner = its proportion, face, subtitle, actions): a card of a grid"
          skeleton={
            <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PEOPLE.slice(0, 3).map((p) => (
                <BannerCardSkeleton key={p.name} />
              ))}
            </div>
          }
        >
          <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PEOPLE.slice(0, 3).map((p) => (
              <DemoBannerCard key={p.name} {...p} />
            ))}
          </div>
        </Block>
        <Block
          name="PageSkeleton (tabs, label, children = the page's own blocks): a page that would show nothing until its data arrives"
          skeleton={
            <Frame className="overflow-hidden [&_header]:!static [&_header]:!z-0">
              <PageSkeleton />
            </Frame>
          }
        >
          <Frame className="overflow-hidden [&_header]:!static [&_header]:!z-0">
            <PageHeader icon={<Users size={17} />} title="Students" />
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6">
              <section>
                <SectionTitle icon={<Users size={14} />} title="Active this week" />
                <DemoList />
              </section>
            </div>
          </Frame>
        </Block>
      </Card>
    </Section>
  );
}
