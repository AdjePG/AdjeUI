import { useState } from "react";
import {
  BarChart3,
  Copy,
  Download,
  Filter,
  Grid3X3,
  Layers,
  List,
  Package,
  Pencil,
  Plus,
  Rocket,
  Sparkles,
  SlidersHorizontal,
  Trash2,
  TrendingDown,
  TrendingUp,
  Upload,
} from "lucide-react";
import {
  Avatar,
  Button,
  ChoiceOptionSkeleton,
  ControlSkeleton,
  IconButton,
  Segmented,
  Select,
  Switch,
  SwitchSkeleton,
  ChoiceOption,
  ChoiceMark,
  Tabs,
  TabsSkeleton,
  Toolbar,
  useToast,
} from "../../AdjeUI.LibraryCore/src";
import { Block, Frame, Row, Section } from "../common";

// ---------------- controls ----------------

export function ControlsSection() {
  const { toast } = useToast();
  const [seg, setSeg] = useState("all");
  const [view, setView] = useState("grid");
  const [tab, setTab] = useState("a");
  const [on, setOn] = useState(true);
  const [single, setSingle] = useState(0);
  const [multi, setMulti] = useState<number[]>([0]);
  const [tone, setTone] = useState<"in" | "out">("in");
  const [pick, setPick] = useState("a");
  const [year, setYear] = useState("2026");
  const [filterOn, setFilterOn] = useState(true);

  return (
    <Section id="controls" title="Controls" subtitle="Buttons, toggles and choices. None is ever taller than an input.">
      <Block name="Button" text="Every action. As tall as an Input at each size." props="variant · size · loading · disabled · full · href · LinkComponent" loadable>
        <Row
          label="Variants"
          skeleton={["w-[86px]", "w-[84px]", "w-[74px]", "w-[94px]"].map((w) => <ControlSkeleton key={w} className={w} />)}
        >
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger"><Trash2 size={14} /> Danger</Button>
        </Row>
        <Row label="States" skeleton={["w-[94px]", "w-[86px]"].map((w) => <ControlSkeleton key={w} className={w} />)}>
          <Button loading>Saving…</Button>
          <Button disabled>Disabled</Button>
        </Row>
        <Row
          label="Sizes"
          skeleton={
            <>
              <ControlSkeleton size="sm" className="w-[80px]" />
              <ControlSkeleton className="w-[86px]" />
              <ControlSkeleton size="lg" className="w-[104px]" />
            </>
          }
        >
          <Button size="sm"><Plus size={13} /> Small</Button>
          <Button>Medium</Button>
          <Button size="lg"><Rocket size={16} /> Large</Button>
        </Row>
        <Row label="As a link">
          <Button href="#controls" variant="outline">Link as a button</Button>
          <Button href="https://github.com/AdjePG/AdjeUI" target="_blank" variant="ghost">Opens in a new tab</Button>
        </Row>
        <Row label="Full width">
          <div className="w-full max-w-xs">
            <Button full variant="outline" onClick={() => toast("Full-width button.", "info")}>
              <Download size={14} /> Download all
            </Button>
          </div>
        </Row>
      </Block>

      <Block name="IconButton" text="An action drawn as an icon; its label is the tooltip." props="tone · size · disabled · dot · round · href">
        <Row label="Tones">
          <IconButton label="Edit" onClick={() => {}}><Pencil size={14} /></IconButton>
          <IconButton label="Copy" tone="accent" onClick={() => {}}><Copy size={14} /></IconButton>
          <IconButton label="Delete" tone="danger" onClick={() => {}}><Trash2 size={14} /></IconButton>
        </Row>
        <Row label="States">
          <IconButton label="Small" size="sm" onClick={() => {}}><Pencil size={13} /></IconButton>
          <IconButton label="Disabled" disabled onClick={() => {}}><Trash2 size={14} /></IconButton>
          <IconButton label="Filters (with a dot)" dot onClick={() => {}}><SlidersHorizontal size={14} /></IconButton>
          <IconButton label="Round, with an avatar" round onClick={() => {}}><Avatar name="Ana Ruiz" decorative /></IconButton>
        </Row>
        <Row label="As a link">
          <IconButton href="#controls" label="Link as an icon button"><Copy size={14} /></IconButton>
        </Row>
      </Block>

      <Block name="Segmented" text="One of a few options, side by side. When they don't fit, arrows at the ends." props="size · options (label, icon, title)">
        <Row label="Text">
          <Segmented
            value={seg}
            onChange={setSeg}
            options={[
              { value: "all", label: "All" },
              { value: "ideas", label: "Ideas" },
              { value: "pub", label: "Published" },
            ]}
          />
        </Row>
        <Row label="Icons">
          <Segmented
            value={view}
            onChange={setView}
            options={[
              { value: "grid", icon: <Grid3X3 size={15} />, title: "Grid" },
              { value: "list", icon: <List size={15} />, title: "List" },
              { value: "chart", icon: <BarChart3 size={15} />, title: "Chart" },
            ]}
          />
        </Row>
        <Row label="Sizes">
          {(["sm", "md", "lg"] as const).map((size) => (
            <Segmented
              key={size}
              size={size}
              value={view}
              onChange={setView}
              options={[
                { value: "grid", icon: <Grid3X3 size={size === "lg" ? 16 : size === "sm" ? 14 : 15} />, title: "Grid" },
                { value: "list", icon: <List size={size === "lg" ? 16 : size === "sm" ? 14 : 15} />, title: "List" },
              ]}
            />
          ))}
        </Row>
        <Row label="Too many">
          <Frame className="max-w-sm p-3">
            <Segmented
              value={seg}
              onChange={setSeg}
              options={[
                { value: "all", label: "All" },
                { value: "ideas", label: "Ideas" },
                { value: "pub", label: "Published" },
                { value: "drafts", label: "Drafts" },
                { value: "archived", label: "Archived" },
                { value: "trash", label: "Trash" },
              ]}
            />
          </Frame>
        </Row>
      </Block>

      <Block name="Tabs" text="A page's subpages, under the gradient line. When they don't fit, arrows at the ends." props="options (label, icon)" loadable>
        <Row label="With icons" skeleton={<TabsSkeleton count={3} />}>
          <Tabs
            value={tab}
            onChange={setTab}
            options={[
              { value: "a", label: "Series", icon: <Layers size={14} /> },
              { value: "b", label: "Types", icon: <Package size={14} /> },
              { value: "c", label: "No icon" },
            ]}
          />
        </Row>
        <Row label="Too many">
          <Frame className="max-w-sm p-3">
            <Tabs
              value={tab}
              onChange={setTab}
              options={[
                { value: "a", label: "Summary" },
                { value: "b", label: "Transactions" },
                { value: "c", label: "Budgets" },
                { value: "d", label: "Categories" },
                { value: "e", label: "Reports" },
              ]}
            />
          </Frame>
        </Row>
      </Block>

      <Block
        name="Toolbar"
        text="A page's actions. Narrow the window: they fold into ···, and the pinned one stays as an icon."
        props="leading · items (active, pinned, disabled, variant)"
      >
        <Frame className="max-w-md p-2">
          <Toolbar
            leading={
              <Select
                className="w-28"
                value={year}
                onChange={setYear}
                options={[
                  { value: "2026", label: "2026" },
                  { value: "2025", label: "2025" },
                ]}
              />
            }
            items={[
              { key: "exp", label: "Export", icon: <Download size={14} />, onClick: () => toast("Export", "info") },
              { key: "imp", label: "Import", icon: <Upload size={14} />, onClick: () => toast("Import", "info") },
              {
                key: "filter",
                label: "Active only",
                icon: <Filter size={14} />,
                active: filterOn,
                onClick: () => setFilterOn((v) => !v),
              },
              { key: "dis", label: "Disabled", icon: <Pencil size={14} />, disabled: true },
              { key: "new", label: "Add", icon: <Plus size={14} />, variant: "primary", pinned: true, onClick: () => toast("Add", "success") },
            ]}
          />
        </Frame>
      </Block>

      <Block name="Switch" text="On or off. sm in dense rows, lg when it rules the screen." props="size · disabled · label" loadable>
        <Row
          label="Sizes"
          skeleton={
            <>
              <SwitchSkeleton size="sm" />
              <SwitchSkeleton />
              <SwitchSkeleton size="lg" />
            </>
          }
        >
          <Switch size="sm" checked={on} onChange={setOn} label="Small" />
          <Switch size="md" checked={on} onChange={setOn} label="Medium" />
          <Switch size="lg" checked={on} onChange={setOn} label="Large" />
        </Row>
        <Row label="Disabled">
          <Switch checked={true} onChange={() => {}} disabled label="Disabled" />
          <Switch checked={false} onChange={() => {}} disabled label="Disabled" />
        </Row>
      </Block>

      <Block
        name="ChoiceOption"
        text="The one component for choosing: a round mark picks one, a square mark several."
        props="multiple · mark · tone · align · size · disabled · icon · prefix"
        loadable
      >
        <Row
          label="One · several"
          skeleton={
            <div className="flex w-full flex-col gap-4 sm:flex-row">
              {[false, true].map((multiple) => (
                <div key={String(multiple)} className="flex flex-1 flex-col gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <ChoiceOptionSkeleton key={i} multiple={multiple} />
                  ))}
                </div>
              ))}
            </div>
          }
        >
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 flex-col gap-1.5" role="radiogroup">
              {["Barcelona", "Girona", "Lleida"].map((c, i) => (
                <ChoiceOption key={c} checked={single === i} prefix={String.fromCharCode(65 + i)} onToggle={() => setSingle(i)}>
                  {c}
                </ChoiceOption>
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
              {["Email", "SMS", "Push"].map((c, i) => (
                <ChoiceOption
                  key={c}
                  multiple
                  checked={multi.includes(i)}
                  onToggle={() => setMulti((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))}
                >
                  {c}
                </ChoiceOption>
              ))}
            </div>
          </div>
        </Row>
        <Row
          label="Without mark"
          skeleton={
            <div className="grid w-full gap-2 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <ChoiceOptionSkeleton key={i} mark={false} />
              ))}
            </div>
          }
        >
          <div className="grid w-full gap-2 sm:grid-cols-3">
            <ChoiceOption mark={false} checked={pick === "a"} onToggle={() => setPick("a")} icon={<Sparkles size={15} />}>
              Kharismatics
            </ChoiceOption>
            <ChoiceOption mark={false} checked={pick === "b"} onToggle={() => setPick("b")} icon={<Package size={15} />}>
              Vehicles
            </ChoiceOption>
            <ChoiceOption mark={false} checked={pick === "c"} onToggle={() => setPick("c")}>
              No icon
            </ChoiceOption>
          </div>
        </Row>
        <Row label="Tone · centred">
          <div className="grid w-72 grid-cols-2 gap-2">
            <ChoiceOption
              mark={false}
              align="center"
              tone="positive"
              checked={tone === "in"}
              onToggle={() => setTone("in")}
              icon={<TrendingUp size={16} />}
            >
              Income
            </ChoiceOption>
            <ChoiceOption
              mark={false}
              align="center"
              tone="negative"
              checked={tone === "out"}
              onToggle={() => setTone("out")}
              icon={<TrendingDown size={16} />}
            >
              Expense
            </ChoiceOption>
          </div>
        </Row>
        <Row
          label="Sizes · disabled"
          skeleton={
            <div className="flex w-full flex-col gap-2 sm:w-80">
              <ChoiceOptionSkeleton size="sm" />
              <ChoiceOptionSkeleton />
              <ChoiceOptionSkeleton size="lg" />
              <ChoiceOptionSkeleton />
            </div>
          }
        >
          <div className="flex w-full flex-col gap-2 sm:w-80">
            <ChoiceOption size="sm" checked={on} onToggle={() => setOn(!on)}>
              Small
            </ChoiceOption>
            <ChoiceOption checked={on} onToggle={() => setOn(!on)}>
              Medium
            </ChoiceOption>
            <ChoiceOption size="lg" checked={on} onToggle={() => setOn(!on)}>
              Large
            </ChoiceOption>
            <ChoiceOption checked={false} disabled onToggle={() => {}}>
              Disabled
            </ChoiceOption>
          </div>
        </Row>
      </Block>

      <Block name="ChoiceMark" text="The mark alone, for your own lists and tables." props="multiple · size">
        <Row label="One">
          {(["sm", "md", "lg"] as const).map((size) => (
            <span key={size} className="inline-flex items-center gap-2 text-sm">
              <ChoiceMark checked={on} size={size} /> {size}
            </span>
          ))}
        </Row>
        <Row label="Several">
          {(["sm", "md", "lg"] as const).map((size) => (
            <span key={size} className="inline-flex items-center gap-2 text-sm">
              <ChoiceMark multiple checked={on} size={size} /> {size}
            </span>
          ))}
        </Row>
      </Block>
    </Section>
  );
}
