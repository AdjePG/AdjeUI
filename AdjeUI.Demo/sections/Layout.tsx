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
  Carousel,
  Collapsible,
  IconButton,
  IconChip,
  ListSkeleton,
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
import { SITES, Block, Frame, Row, Section } from "../common";

// ---------------- layout ----------------

const PEOPLE = [
  { name: "Ada Lovelace", detail: "English B1 · 8 of 12 lessons", color: palette("teal", 600) },
  { name: "Grace Hopper", detail: "English B2 · Started yesterday", color: palette("violet", 600) },
  { name: "Alan Turing", detail: "French A2 · 3 of 10 lessons", color: palette("rose", 600) },
  { name: "Katherine Johnson", detail: "English C1 · Finished", color: palette("amber", 600) },
];

const FIGURES = ["Courses", "Students", "To grade", "Groups", "Lessons"];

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

// A carousel's item: a figure over its label (a TextSkeleton of each while loading).
function Figure({ label, value, loading = false }: { label: string; value: number; loading?: boolean }) {
  return (
    <div className="rounded-xl border border-[var(--border)] p-4">
      {loading ? <TextSkeleton className="w-10 text-2xl font-bold" /> : <div className="text-2xl font-bold">{value}</div>}
      {loading ? <TextSkeleton className="w-20 text-[13px]" /> : <div className="text-[13px] text-muted">{label}</div>}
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
  const headerActions = (
    <Toolbar
      items={[
        { key: "exp", label: "Export", icon: <Download size={14} /> },
        { key: "new", label: "New series", icon: <Plus size={14} />, variant: "primary", pinned: true },
      ]}
    />
  );

  return (
    <Section id="layout" title="Layout" subtitle="Navigation, headers, and the skeletons of whole lists, cards and pages.">
      <Block
        name="SideNav"
        text="The app's navigation: a top, a menu and a bottom, folding to icons; on a phone it hides behind ☰. The one on the left of this page is the real one."
        props="top · items · activePath · bottom · topCompact · bottomCompact · SideNavBrand · SideNavAction · SideNavUser"
      >
        <Row label="Site switcher">
          <div className="w-64 rounded-xl bg-[var(--secondary)] p-2">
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
        </Row>
        <Row label="SideNavAction">
          <div className="flex w-64 flex-col gap-1 rounded-xl bg-[var(--secondary)] p-2">
            <SideNavAction icon={<Bell size={17} className="text-muted" />} label="Notifications" badge={3} placement="top">
              <div className="p-3 text-[13px] text-muted">Any content: notices, filters, help…</div>
            </SideNavAction>
            <SideNavAction icon={<Settings size={17} className="text-muted" />} label="Direct action" onClick={() => toast("Direct action.", "info")} />
          </div>
        </Row>
        <Row label="SideNavUser">
          <div className="w-64 rounded-xl bg-[var(--secondary)] p-2">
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
        </Row>
      </Block>

      <Block
        name="PageHeader"
        text="A page's title bar, with its tabs and actions. The real one is at the top of this page."
        props="icon · title · tabs · actions"
        skeleton={
          <Frame className="overflow-hidden [&>header]:!static [&>header]:!z-0">
            <PageHeaderSkeleton tabs={3} actions={headerActions} />
            <div className="p-4 text-[13px] text-muted">Active tab: {headerTab}</div>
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
            actions={headerActions}
          />
          <div className="p-4 text-[13px] text-muted">Active tab: {headerTab}</div>
        </Frame>
      </Block>

      <Block
        name="SectionTitle"
        text="The title of a card's content."
        props="icon · subtitle · help · right"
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
          <SectionTitle title="Title only" />
        </div>
      </Block>

      <Block name="SectionNav" text="A settings page's sections: a column when wide, a row on a phone." props="items (icon, danger, apart) · value · onChange">
        <Frame className="grid grid-cols-[minmax(0,1fr)] gap-4 p-4 md:grid-cols-[200px_minmax(0,1fr)]">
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

      <Block name="Collapsible" text="Content that folds." props="title · icon · defaultOpen">
        <div className="flex w-full flex-col gap-2">
          <Collapsible title="How is AdjeUI organized?" icon={<Package size={14} />} defaultOpen>
            <p>
              One component per file in <b>src/</b>, grouped by category: tokens, primitives, controls, forms, overlays,
              data and layout. The <b>src/index.ts</b> barrel exports everything.
            </p>
          </Collapsible>
          <Collapsible title="Closed by default, no icon">
            <p>Content folded until opened.</p>
          </Collapsible>
        </div>
      </Block>

      <Block name="Carousel" text="One row whose items share the width; below itemWidth each, it scrolls." props="itemWidth · fade · label" loadable>
        <Row
          label="Normal"
          skeleton={
            <Carousel itemWidth={180} label="Carousel demo" className="w-full">
              {FIGURES.map((t, i) => (
                <Figure key={t} label={t} value={(i + 1) * 7} loading />
              ))}
            </Carousel>
          }
        >
          <Carousel itemWidth={180} label="Carousel demo" className="w-full">
            {FIGURES.map((t, i) => (
              <Figure key={t} label={t} value={(i + 1) * 7} />
            ))}
          </Carousel>
        </Row>
        <Row label="fade">
          <Carousel itemWidth={180} label="Carousel with fade" fade className="w-full">
            {FIGURES.map((t, i) => (
              <Figure key={t} label={t} value={(i + 1) * 7} />
            ))}
          </Carousel>
        </Row>
      </Block>

      <Block
        name="ListSkeleton · ListRowSkeleton"
        text="A list on its way: a 32px picture, a title, a line of detail and an action per row."
        props="rows · lead: circle · square · none · detail · action"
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
        name="BannerCardSkeleton"
        text="A card of a grid on its way: the banner, the face over its edge, a title, a subtitle and a button."
        props="banner · face · subtitle · actions"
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
        name="PageSkeleton"
        text="A page that would show nothing until its data arrives."
        props="tabs · label · children"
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
    </Section>
  );
}
