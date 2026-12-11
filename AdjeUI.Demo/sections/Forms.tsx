import { useState } from "react";
import { Calendar } from "lucide-react";
import {
  Button,
  Card,
  ChipEditor,
  ControlSkeleton,
  DateInput,
  Field,
  FieldSkeleton,
  Skeleton,
  TimeInput,
  Input,
  PasswordInput,
  Select,
  Switch,
  Textarea,
  inputCls,
  rules,
  useFormErrors,
  useToast,
} from "../../AdjeUI.LibraryCore/src";
import { TEXT_TOOLS, RichText, RichTextEditor, richTextToPlain } from "../../AdjeUI.LibraryCore/rich-text";
import { Block, Frame, Row, Section } from "../common";

// ---------------- forms ----------------

export function FormsSection() {
  const { toast } = useToast();
  const { errors, validate, clearError, reset } = useFormErrors();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [slug, setSlug] = useState("");
  const [price, setPrice] = useState("");
  const [url, setUrl] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:30");
  const [tags, setTags] = useState<string[]>(["graphic tee", "funny gift"]);
  const [rich, setRich] = useState(
    "<h2>Simple present</h2><p>We start with the <strong>simple present</strong> and continuous, which is where the mistakes pile up.</p><ul><li><p>Routines: <em>I work</em></p></li><li><p>Right now: <em>I am working</em></p></li></ul>"
  );

  function submit() {
    const ok = validate({
      name: rules.required()(name),
      desc: rules.maxLen(60)(desc),
      type: rules.required("Pick a type")(type),
      // Several rules per field: the first failing one is shown.
      slug: [rules.required()(slug), rules.minLen(3)(slug)],
      price: [rules.required()(price), rules.positive()(price === "" ? null : Number(price))],
      url: rules.url()(url),
    });
    if (!ok) {
      toast("Check the fields in red.", "warning");
      return;
    }
    toast("Valid form. ✔", "success");
    reset();
  }

  return (
    <Section id="forms" title="Forms" subtitle="Fields, inputs and their validation.">
      <Block
        name="Field · useFormErrors"
        text="Label, help and error around any control. Leave the fields empty and press Save: each shows its first failing rule."
        props="label · required · error · help · right · rules: required · minLen · maxLen · positive · url"
      >
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <Field label="Name" required error={errors.name} help={<p>Required field: leave it empty and press Save to see the error.</p>}>
            <Input
              value={name}
              placeholder="Smiley"
              onChange={(e) => {
                setName(e.target.value);
                clearError("name");
              }}
            />
          </Field>
          <Field label="Type" required error={errors.type}>
            <Select
              value={type}
              onChange={(v) => {
                setType(v);
                clearError("type");
              }}
              placeholder="Pick…"
              options={[
                { value: "tee", label: "👕 T-shirt" },
                { value: "mug", label: "☕ Mug" },
                { value: "poster", label: "🖼️ Poster" },
              ]}
            />
          </Field>
          <Field label="Slug (at least 3)" required error={errors.slug}>
            <Input
              value={slug}
              placeholder="ab"
              onChange={(e) => {
                setSlug(e.target.value);
                clearError("slug");
              }}
            />
          </Field>
          <Field label="Price (positive)" required error={errors.price} right={<span className="text-[11px]">EUR</span>}>
            <Input
              type="number"
              value={price}
              placeholder="0"
              onChange={(e) => {
                setPrice(e.target.value);
                clearError("price");
              }}
            />
          </Field>
          <Field label="Password">
            <PasswordInput placeholder="Your password" />
          </Field>
          <Field label="URL (empty is valid)" error={errors.url}>
            <Input
              value={url}
              placeholder="https://…"
              onChange={(e) => {
                setUrl(e.target.value);
                clearError("url");
              }}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field
              label="Description (at most 60)"
              error={errors.desc}
              right={<span className={`text-[11px] ${desc.length > 60 ? "text-[var(--negative)]" : ""}`}>{desc.length}/60</span>}
            >
              <Textarea
                value={desc}
                placeholder="Type more than 60 characters…"
                onChange={(e) => {
                  setDesc(e.target.value);
                  clearError("desc");
                }}
              />
            </Field>
          </div>
        </div>
        <div className="flex w-full justify-end gap-2">
          <Button variant="ghost" onClick={reset}>Clear errors</Button>
          <Button onClick={submit}>Save</Button>
        </div>
      </Block>

      <Block name="Field layouts" text="Stacked, or the label beside the control (stacked again on a phone), or a Switch at the end." props="layout: stacked · row · toggle" loadable>
        <Row
          label="stacked"
          skeleton={
            <div className="grid w-full gap-3 sm:grid-cols-2">
              <FieldSkeleton />
              <FieldSkeleton size="sm" />
              <div className="sm:col-span-2">
                <FieldSkeleton>
                  <Skeleton className="h-16 rounded-xl" />
                </FieldSkeleton>
              </div>
            </div>
          }
        >
          <div className="grid w-full gap-3 sm:grid-cols-2">
            <Field label="Course name">
              <Input defaultValue="English B1" />
            </Field>
            <Field label="Level">
              <Select size="sm" value="b1" onChange={() => {}} options={[{ value: "b1", label: "B1 · Intermediate" }]} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Description">
                <Textarea defaultValue="Twelve lessons for people who already get by." />
              </Field>
            </div>
          </div>
        </Row>
        <Row
          label="row · toggle"
          skeleton={
            <Card className="!p-0 w-full divide-y divide-[var(--border)] [&>*]:px-5 [&>*]:py-4">
              <FieldSkeleton layout="row" />
              <FieldSkeleton layout="row" />
              <FieldSkeleton layout="toggle" />
            </Card>
          }
        >
          <Card className="!p-0 w-full divide-y divide-[var(--border)] [&>*]:px-5 [&>*]:py-4">
            <Field label="Academy name" layout="row" required>
              <Input defaultValue="Escuela de Idiomas" />
            </Field>
            <Field label="Tagline" layout="row">
              <Input placeholder="Real English, for busy people" />
            </Field>
            <Field label="Public page" layout="toggle" help={<p>Anyone can see your page and your courses.</p>}>
              <Switch checked={isPublic} onChange={setIsPublic} label="Public page" />
            </Field>
          </Card>
        </Row>
      </Block>

      <Block
        name="Sizes"
        text="Input, DateInput, TimeInput, Select and Button measure the same at each size: an input and its button always match."
        props="size: sm · md · lg"
        loadable
      >
        {(["sm", "md", "lg"] as const).map((s) => (
          <Row
            key={s}
            label={s}
            skeleton={
              <>
                <ControlSkeleton size={s} className="w-40" />
                <ControlSkeleton size={s} className="w-40" />
                <ControlSkeleton size={s} className="w-24" />
                <ControlSkeleton size={s} className="w-40" />
                <ControlSkeleton size={s} className="w-24" />
              </>
            }
          >
            <div className="w-40"><Input size={s} placeholder="Text" /></div>
            <DateInput size={s} className="w-40" value={date} onChange={setDate} />
            <TimeInput size={s} value={time} onChange={setTime} />
            <Select size={s} className="w-40" value="" onChange={() => {}} placeholder="Select…" options={[{ value: "x", label: "Option" }]} />
            <Button size={s}><Calendar size={s === "lg" ? 16 : 14} /> Button</Button>
          </Row>
        ))}
      </Block>

      <Block name="Input states" text="Invalid and disabled; inputCls styles a native input (deprecated)." props="invalid · disabled">
        <div className="w-40"><Input invalid placeholder="invalid" /></div>
        <div className="w-40"><Input disabled placeholder="disabled" /></div>
        <input className={`${inputCls} w-40`} placeholder="inputCls (native)" />
      </Block>

      <Block name="ChipEditor" text="Tags: Enter or a comma adds one, Backspace removes the last." props="max · maxLen · placeholder">
        <div className="w-full max-w-md">
          <Field label="Tags (at most 5 of 20 characters)">
            <ChipEditor values={tags} onChange={setTags} max={5} maxLen={20} placeholder="Add tag…" />
          </Field>
        </div>
      </Block>

      <Block
        name="RichTextEditor · RichText"
        text="An editor with set tools that stores HTML, and the safe viewer for it. From adje-shared-ui/rich-text."
        props="maxLength · variant · tools · placeholder"
      >
        <Row label="Editor · viewer">
          <div className="grid w-full items-start gap-3 lg:grid-cols-2">
            <Field label="Lesson theory" right={<span className="text-[11px]">{richTextToPlain(rich).length} / 500</span>}>
              <RichTextEditor value={rich} onChange={setRich} placeholder="Write the theory…" maxLength={500} />
            </Field>
            <Field label="What the reader sees">
              <Frame className="min-h-[178px] p-3">
                <RichText html={rich} />
              </Frame>
            </Field>
          </div>
        </Row>
        {/* variant="plain": no frame, and the toolbar floats only while typing; for document-style editors, where a
            box per paragraph turns the page into a form. */}
        <Row label="plain">
          <Frame className="p-3">
            <RichTextEditor
              variant="plain"
              tools={TEXT_TOOLS.filter((h) => h !== "h2" && h !== "h3")}
              value={rich}
              onChange={setRich}
              placeholder="Write the theory..."
            />
          </Frame>
        </Row>
        <Row label="Set from outside">
          <Button size="sm" variant="outline" onClick={() => setRich("<p>Value loaded from outside (setContent without overwriting what you type).</p>")}>
            Change the value
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setRich("")}>Clear</Button>
          <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted">{rich || '""'}</code>
        </Row>
      </Block>
    </Section>
  );
}
