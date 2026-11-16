// Styles (tokens first, then base). Consumers import "@elamais/ui/styles.css".
import "./styles/tokens.css";
import "./styles/base.css";

// Tokens
export { tokens, type ElaTokens } from "./tokens";

// Components
export * from "./components/AppBar";
export * from "./components/Badge";
export * from "./components/BenefitCard";
export * from "./components/BottomSheet";
export * from "./components/Button";
export * from "./components/Card";
export * from "./components/CardGrid";
export * from "./components/CheckboxField";
export * from "./components/CheckboxGroup";
export * from "./components/Chip";
export * from "./components/ColorField";
export * from "./components/Drawer";
export * from "./components/Dropdown";
export * from "./components/FileField";
export * from "./components/FormRow";
export * from "./components/IconButton";
export * from "./components/InlineSelect";
export * from "./components/Logo";
export * from "./components/Icon";
export * from "./components/CodeDisplay";
export * from "./components/CycleToggle";
export * from "./components/EmptyState";
export * from "./components/MemberCard";
export * from "./components/Modal";
export * from "./components/PasswordField";
export * from "./components/PlanCard";
export * from "./components/RatingStars";
export * from "./components/RichTextEditor";
export * from "./components/RichTextView";
export * from "./components/SavingsRow";
export * from "./components/SearchField";
export * from "./components/SiteBar";
export * from "./components/SiteFooter";
export * from "./components/Select";
export * from "./components/Skeleton";
export * from "./components/StoryRail";
export * from "./components/Switch";
export * from "./components/NumberField";
export * from "./components/TabBar";
export * from "./components/Toolbar";
export * from "./components/ViewToggle";
export * from "./components/TextArea";
export * from "./components/TextField";
export * from "./components/Toast";
export * from "./components/WalletBalance";

// Hooks
export * from "./hooks/useCountdown";
export * from "./hooks/useDisclosure";
export * from "./hooks/useViewMode";

// Rich text safety (allowlist sanitizer for stored HTML bodies)
export { sanitizeHtml, isSafeLinkUrl, plainTextToHtml } from "./utils/sanitizeHtml";

// Formatting helpers (pt-BR)
export {
  formatBRL,
  formatXp,
  formatRating,
  formatMmSs,
  formatDayMonth,
} from "./utils/format";
