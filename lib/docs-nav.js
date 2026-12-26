export const DOCS_VERSION = "v0.1.7";
export const GITHUB_URL = "https://github.com/waleedcodes/Elementra-Dev";
export const NPM_URL = "https://www.npmjs.com/package/elementra-ui";

export const DOCS_NAV = [
  {
    title: "Getting Started",
    items: [
      {
        title: "Introduction",
        url: "/docs/Introduction",
        description: "Overview, philosophy, and component index.",
      },
      {
        title: "Installation",
        url: "/docs/Installation",
        description: "Set up Elementra UI in your project.",
      },
      {
        title: "Next.js",
        url: "/docs/Installation/next",
        description: "Install and configure with Next.js.",
      },
      {
        title: "React (Vite)",
        url: "/docs/Installation/react",
        description: "Install and configure with React and Vite.",
      },
    ],
  },
  {
    title: "Inputs & Forms",
    items: [
      { title: "Button", url: "/docs/Components/button", description: "Interactive button with variants and loading state." },
      { title: "Checkbox", url: "/docs/Components/checkbox", description: "Binary selection control." },
      { title: "Combobox", url: "/docs/Components/combobox", description: "Searchable autocomplete input." },
      { title: "Date Picker", url: "/docs/Components/date-picker", description: "Calendar-backed date input." },
      { title: "File Upload", url: "/docs/Components/file-upload", description: "Drag-and-drop file selector with validation." },
      { title: "Input", url: "/docs/Components/input", description: "Text field with icons, intents, and password toggle." },
      { title: "Input OTP", url: "/docs/Components/input-otp", description: "Segmented one-time passcode input." },
      { title: "Label", url: "/docs/Components/label", description: "Accessible label for form controls." },
      { title: "Radio", url: "/docs/Components/radio", description: "Single-choice option group." },
      { title: "Select", url: "/docs/Components/select", description: "Custom dropdown option picker." },
      { title: "Signature", url: "/docs/Components/signature", description: "Canvas-based signature pad." },
      { title: "Slider", url: "/docs/Components/slider", description: "Continuous or stepped range input." },
      { title: "Switch", url: "/docs/Components/switch", description: "Toggle switch control." },
      { title: "Textarea", url: "/docs/Components/textarea", description: "Multi-line text input." },
      { title: "Toggle", url: "/docs/Components/toggle", description: "Two-state pressable button." },
    ],
  },
  {
    title: "Overlays & Feedback",
    items: [
      { title: "Alert", url: "/docs/Components/alert", description: "Inline status message banner." },
      { title: "Alert Dialog", url: "/docs/Components/alert-dialog", description: "Blocking confirmation modal." },
      { title: "Dialog", url: "/docs/Components/dialog", description: "Accessible modal window." },
      { title: "Drawer", url: "/docs/Components/drawer", description: "Slide-in sheet from any screen edge." },
      { title: "Hover Card", url: "/docs/Components/hover-card", description: "Contextual card shown on hover." },
      { title: "Modal", url: "/docs/Components/modal", description: "Overlay modal dialog component." },
      { title: "Popover", url: "/docs/Components/popover", description: "Floating panel anchored to a trigger." },
      { title: "Progress", url: "/docs/Components/progress", description: "Determinate task progress bar." },
      { title: "Sheet", url: "/docs/Components/sheet", description: "Side overlay panel." },
      { title: "Skeleton", url: "/docs/Components/skeleton", description: "Loading placeholder block." },
      { title: "Toast", url: "/docs/Components/toast", description: "Temporary notification message." },
      { title: "Tooltip", url: "/docs/Components/tooltip", description: "Compact hint on hover or focus." },
    ],
  },
  {
    title: "Navigation",
    items: [
      { title: "Breadcrumb", url: "/docs/Components/breadcrumb", description: "Hierarchical path trail." },
      { title: "Command", url: "/docs/Components/command", description: "Keyboard-first command palette." },
      { title: "Context Menu", url: "/docs/Components/context-menu", description: "Right-click action menu." },
      { title: "Dropdown Menu", url: "/docs/Components/dropdown-menu", description: "Menu revealed by a trigger button." },
      { title: "Menubar", url: "/docs/Components/menubar", description: "Desktop-style application menu bar." },
      { title: "Navigation Menu", url: "/docs/Components/navigation-menu", description: "Structured top navigation links." },
      { title: "Pagination", url: "/docs/Components/pagination", description: "Page switching controls." },
      { title: "Sidebar", url: "/docs/Components/sidebar", description: "Collapsible application sidebar." },
      { title: "Tabs", url: "/docs/Components/tabs", description: "Layered content panels." },
    ],
  },
  {
    title: "Layout & Data",
    items: [
      { title: "Accordion", url: "/docs/Components/accordion", description: "Vertically stacked collapsible sections." },
      { title: "Aspect Ratio", url: "/docs/Components/aspect-ratio", description: "Fixed-proportion media wrapper." },
      { title: "Calendar", url: "/docs/Components/calendar", description: "Interactive month calendar." },
      { title: "Card", url: "/docs/Components/card", description: "Structured content container." },
      { title: "Collapsible", url: "/docs/Components/collapsible", description: "Expandable single content block." },
      { title: "Data Table", url: "/docs/Components/data-table", description: "Sortable and filterable table." },
      { title: "Resizable", url: "/docs/Components/resizable", description: "User-resizable split panels." },
      { title: "Scroll Area", url: "/docs/Components/scroll-area", description: "Styled scrollable viewport." },
      { title: "Separator", url: "/docs/Components/separator", description: "Hairline horizontal or vertical divider." },
    ],
  },
  {
    title: "Display & Media",
    items: [
      { title: "Avatar", url: "/docs/Components/avatar", description: "User portrait with fallback and status." },
      { title: "Badge", url: "/docs/Components/badge", description: "Compact label or status indicator." },
      { title: "Carousel", url: "/docs/Components/carousel", description: "Sliding media and card carousel." },
      { title: "Fancy Testimonial", url: "/docs/Components/fancy-testimonials-slider", description: "Animated testimonial rotator." },
      { title: "Scratch To Reveal", url: "/docs/Components/scratch-to-reveal", description: "Interactive scratch-off surface." },
    ],
  },
];

export const COMPONENT_GROUPS = DOCS_NAV.slice(1);

export const ALL_DOCS = DOCS_NAV.flatMap((section) =>
  section.items.map((item) => ({ ...item, group: section.title }))
);

export const TOTAL_COMPONENTS = COMPONENT_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);

export function normalizeDocPath(pathname = "") {
  return pathname.replace(/\/+$/, "") || "/docs";
}

export function getDocMeta(pathname = "") {
  const normalized = normalizeDocPath(pathname);
  if (normalized === "/docs") {
    return ALL_DOCS[0];
  }
  return ALL_DOCS.find((item) => normalizeDocPath(item.url) === normalized) || null;
}

export function getAdjacentDocs(pathname = "") {
  const normalized =
    normalizeDocPath(pathname) === "/docs"
      ? "/docs/Introduction"
      : normalizeDocPath(pathname);
  const idx = ALL_DOCS.findIndex((item) => normalizeDocPath(item.url) === normalized);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_DOCS[idx - 1] : null,
    next: idx < ALL_DOCS.length - 1 ? ALL_DOCS[idx + 1] : null,
  };
}
