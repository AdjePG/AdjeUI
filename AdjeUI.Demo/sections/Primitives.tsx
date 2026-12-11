import { NotebookText, Package, Search, Sparkles } from "lucide-react";
import {
  Avatar,
  AvatarSkeleton,
  AvatarStack,
  AvatarStackSkeleton,
  Button,
  Card,
  CardSkeleton,
  CodeBlock,
  CodeBlockSkeleton,
  Empty,
  Floating,
  IconChip,
  IconChipSkeleton,
  Pill,
  PillSkeleton,
  SectionTitle,
  Skeleton,
  Spinner,
  TextSkeleton,
  palette,
} from "../../AdjeUI.LibraryCore/src";
import { Block, Frame, Row, Section } from "../common";

// ---------------- primitives ----------------

export function PrimitivesSection() {
  return (
    <Section id="primitives" title="Primitives" subtitle="Surfaces and the basic pieces.">
      <Block name="Card" text="The surface everything sits on." props="glow" loadable>
        <Row
          label="Plain · glow"
          skeleton={
            <>
              <Card className="!p-3 text-[13px]"><TextSkeleton className="w-32" /></Card>
              <Card glow className="!p-3 text-[13px]"><TextSkeleton className="w-24" /></Card>
            </>
          }
        >
          <Card className="!p-3 text-[13px]">A Card inside another</Card>
          <Card glow className="!p-3 text-[13px]">Card with glow</Card>
        </Row>
        <Row label="With a title" skeleton={<CardSkeleton className="w-full max-w-md" />}>
          <Card className="w-full max-w-md">
            <SectionTitle icon={<NotebookText size={15} />} title="About the course" />
            <p className="text-sm">
              Twelve lessons on the simple present and the present continuous, with a short quiz after each one and a
              final exam that unlocks the next level.
            </p>
          </Card>
        </Row>
      </Block>

      <Block name="Floating" text="The box of whatever floats over the page." props="size: sm 360 · md 576 · lg 768 · full">
        <Frame className="flex flex-col items-center gap-3 p-4">
          {(["sm", "md", "lg", "full"] as const).map((size) => (
            <Floating key={size} size={size} className="flex items-center gap-3 py-2.5 pl-4 pr-2.5 text-sm">
              <span className="min-w-0 flex-1 truncate">Floating size="{size}"</span>
              <Button size="sm">Action</Button>
            </Floating>
          ))}
        </Frame>
      </Block>

      <Block
        name="IconChip"
        text="An icon on the brand's gradient."
        props="size: md · lg"
        skeleton={
          <>
            <IconChipSkeleton />
            <IconChipSkeleton size="lg" />
          </>
        }
      >
        <IconChip><Sparkles size={15} /></IconChip>
        <IconChip size="lg"><Package size={17} /></IconChip>
      </Block>

      <Block
        name="Pill"
        text="A short label, neutral or coloured."
        props="color · className (the skeleton's width)"
        skeleton={
          <>
            <PillSkeleton />
            <PillSkeleton className="w-[72px]" />
            <PillSkeleton className="w-[76px]" />
            <PillSkeleton className="w-[52px]" />
            <PillSkeleton className="w-[74px]" />
          </>
        }
      >
        <Pill>Neutral</Pill>
        <Pill color={palette("green", 600)}>Published</Pill>
        <Pill color={palette("violet", 600)}>Designing</Pill>
        <Pill color={palette("red", 600)}>Paused</Pill>
        <Pill color="var(--accent-blue)"><Sparkles size={11} /> With icon</Pill>
      </Block>

      <Block
        name="Avatar · AvatarStack"
        text="Initials on the gradient or a colour, or a picture (a broken one falls back to the initials)."
        props="size: sm 24 · md 32 · lg 48 · xl 56 · shape: circle · square · max (+N)"
        loadable
      >
        <Row
          label="Avatar"
          skeleton={
            <>
              <AvatarSkeleton size="sm" />
              <AvatarSkeleton />
              <AvatarSkeleton size="lg" />
              <AvatarSkeleton size="xl" shape="square" />
              <AvatarSkeleton />
            </>
          }
        >
          <Avatar name="Ada Lovelace" size="sm" />
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" size="lg" color={palette("teal", 600)} />
          <Avatar name="Alan Turing" size="xl" shape="square" color={palette("violet", 600)} />
          <Avatar name="Broken image" src="/missing.png" />
        </Row>
        <Row label="AvatarStack" skeleton={<AvatarStackSkeleton count={5} />}>
          <AvatarStack
            items={["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson", "Edsger Dijkstra", "Barbara Liskov"].map((name, i) => ({
              name,
              color: palette((["blue", "teal", "violet", "rose", "amber", "green"] as const)[i], 600),
            }))}
            max={4}
          />
        </Row>
      </Block>

      <Block name="Empty" text="What a list shows when it has nothing." props="icon · title · children">
        <Frame className="flex-1">
          <Empty icon={<Search />} title="No results">Try other filters.</Empty>
        </Frame>
        <Frame className="flex-1">
          <Empty title="Nothing here yet" />
        </Frame>
      </Block>

      <Block name="Spinner" text="Takes the text's colour." props="size (px)">
        <Spinner className="text-muted" />
        <Spinner size={20} className="text-muted" />
        <Spinner size={28} className="text-[var(--accent-blue)]" />
      </Block>

      <Block
        name="CodeBlock"
        text="The reader turns on colour and line numbers; a long line scrolls sideways."
        props="language · code"
        skeleton={
          <div className="w-full max-w-lg">
            <CodeBlockSkeleton lines={7} />
          </div>
        }
      >
        <div className="w-full max-w-lg">
          <CodeBlock
            language="js"
            code={[
              "// A variable is a name attached to a value",
              'const name = "Adrià";',
              'name = "Marc";   // TypeError: Assignment to constant variable',
              "",
              "function greet(who, times = 3) {",
              "  for (let i = 0; i < times; i++) console.log(`Hello, ${who}! This line is deliberately very long to check that the horizontal scrollbar exists and can be dragged`);",
              "}",
            ].join("\n")}
          />
        </div>
      </Block>

      <Block
        name="Skeleton · TextSkeleton"
        text="What every skeleton is made of. A TextSkeleton line is as tall as the text it stands for."
        props="className (shape, size, width) · lines"
      >
        <Row label="Shapes">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="w-9 h-9 rounded-full" />
          <Skeleton className="h-9 w-44" />
          <Skeleton className="h-16 w-full" />
        </Row>
        <Row label="Text">
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <TextSkeleton className="w-40 text-xl font-bold" />
              <TextSkeleton lines={3} className="text-sm" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold">Lesson 4: the past</span>
              <span className="text-sm">
                The past simple tells finished actions at a known time. Regular verbs add -ed; the irregular ones are
                learnt by heart, a few at a time.
              </span>
            </div>
          </div>
        </Row>
      </Block>
    </Section>
  );
}
