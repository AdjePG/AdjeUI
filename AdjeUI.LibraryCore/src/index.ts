// AdjeUI main barrel. One component (or tight family) per file, by category:
//   primitives/  surfaces and basic pieces (Card, Floating, Pill, Overline, IconChip, Avatar, Empty, Skeleton, Spinner, CodeBlock)
//                every component that shows data has a <Name>Skeleton beside it, in its own file
//   controls/    buttons and toggles (Button, IconButton, PlainButton, Segmented, Tabs, Switch, ChoiceOption, ScrollArrows, Toolbar)
//   forms/       Field, Input, PasswordInput, Textarea, Select, DateInput, TimeInput, ChipEditor, validation
//   overlays/    layers (Modal, Drawer, ConfirmDialog, HelpTip, Toast, Popover, Menu, MenuHeader, useShortcuts)
//   data/        Stat, ProgressBar, StepBar, Pagination, Table, Calendar
//   layout/      PageHeader, SectionTitle, SectionNav, Collapsible, Carousel, SideNav family, OverlayScrollbar, useTheme,
//                skeletons of the layouts apps repeat (list row, banner card, page)
//   tokens/      fixed palette (15 colours x 10 shades) and tone colours
//   internal/    private helpers, not exported
// Rich text lives in its own entrypoint: "adje-shared-ui/rich-text".

// primitives
export { Card, CardSkeleton } from "./primitives/Card";
export { Floating, floatingCls, type FloatingSize } from "./primitives/Floating";
export { IconChip, IconChipSkeleton } from "./primitives/IconChip";
export { Pill, PillSkeleton } from "./primitives/Pill";
export { Overline, overlineCls } from "./primitives/Overline";
export { Avatar, AvatarStack, AvatarSkeleton, AvatarStackSkeleton, initials, type AvatarProps, type AvatarSize } from "./primitives/Avatar";
export { Empty } from "./primitives/Empty";
export { Skeleton, TextSkeleton } from "./primitives/Skeleton";
export { Spinner } from "./primitives/Spinner";
export { CodeBlock, CodeBlockSkeleton } from "./primitives/CodeBlock";
export { tokenize, splitLines, type Token, type TokenType } from "./primitives/highlight";

// controls
export { Button, ControlSkeleton, type ButtonVariant, type ControlSize } from "./controls/Button";
export { IconButton } from "./controls/IconButton";
export { PlainButton } from "./controls/PlainButton";
export { Segmented, type SegmentedOption } from "./controls/Segmented";
export { Tabs, TabsSkeleton } from "./controls/Tabs";
export { Switch, SwitchSkeleton, type SwitchSize } from "./controls/Switch";
export { ChoiceOption, ChoiceOptionSkeleton, ChoiceMark, type ChoiceSize, type ChoiceTone } from "./controls/Choice";
export { ScrollArrows } from "./controls/ScrollArrows";
export { useScrollEdges } from "./controls/useScrollEdges";
export { Toolbar, type ToolbarItem } from "./controls/Toolbar";

// forms
export { Field, FieldSkeleton, useFieldInvalid, useFieldControlId, useFieldLabelId } from "./forms/Field";
export { Input, PasswordInput, Textarea, inputCls, INPUT_SIZES } from "./forms/Input";
export { Select, type SelectOption } from "./forms/Select";
export { DateInput } from "./forms/DateInput";
export { TimeInput } from "./forms/TimeInput";
export { ChipEditor } from "./forms/ChipEditor";
export { useFormErrors, rules, type RuleResult } from "./forms/validation";

// overlays
export { Modal } from "./overlays/Modal";
export { Drawer } from "./overlays/Drawer";
export { ConfirmDialog } from "./overlays/ConfirmDialog";
export { HelpTip } from "./overlays/HelpTip";
export { ToastProvider, useToast } from "./overlays/Toast";
export { Popover } from "./overlays/Popover";
export { Menu, MenuHeader, type MenuItem, type MenuAction, type MenuSeparator } from "./overlays/Menu";
export {
  useShortcuts,
  formatShortcut,
  parseShortcut,
  isMac,
  useIsMac,
  type Combo,
  type ShortcutAction,
} from "./overlays/shortcuts";

// data
export { Stat, StatSkeleton } from "./data/Stat";
export { ProgressBar, ProgressBarSkeleton } from "./data/ProgressBar";
export { StepBar, type StepPart } from "./data/StepBar";
export { Pagination, PaginationSkeleton } from "./data/Pagination";
export { Table, TableSkeleton } from "./data/Table";
export { Calendar, CalendarSkeleton, CalendarTipRow, type CalendarDay, type CalendarBadge, type CalendarLegendItem } from "./data/Calendar";
export { calendarKey, type CalendarBand } from "./data/calendarDays";

// layout
export { Carousel } from "./layout/Carousel";
export { PageHeader, PageHeaderSkeleton } from "./layout/PageHeader";
export { SectionTitle, SectionTitleSkeleton } from "./layout/SectionTitle";
export { ListRowSkeleton, ListSkeleton, BannerCardSkeleton, PageSkeleton } from "./layout/LayoutSkeletons";
export { SectionNav, type SectionNavItem } from "./layout/SectionNav";
export { Collapsible } from "./layout/Collapsible";
export { SideNav, SideNavBrand, SideNavButton, SideNavUser, SideNavAction, SideNavSkeleton } from "./layout/SideNav";
export { sideNavState, useSideNavState, useSideNavCompact, useIsMobile } from "./layout/sideNavState";
export { OverlayScrollbar } from "./layout/OverlayScrollbar";
export { useTheme, type Theme } from "./layout/theme";

// tokens
export {
  palette,
  paletteHex,
  PALETTE,
  PALETTE_NAMES,
  PALETTE_SHADES,
  type PaletteName,
  type PaletteShade,
} from "./tokens/palette";
export { TONE_COLOR, type Tone } from "./tokens/tone";
