export const DOCS_VERSION = "v1.2.0";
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
        title: "Blocks",
        url: "/docs/Blocks",
        description: "Complete copy-paste UI compositions for AI chats, agents, and dashboards.",
      },
      {
        title: "MCP & AI Agents",
        url: "/docs/MCP",
        description: "Stdio MCP server, --json CLI, AGENTS.md scaffolding, and static validation.",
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
    title: "AI & Agents",
    items: [
      { title: "Agent Steps", url: "/docs/Components/agent-steps", description: "Vertical execution plan for multi-step agent runs." },
      { title: "Approval Card", url: "/docs/Components/approval-card", description: "Human-in-the-loop confirmation for agent actions." },
      { title: "Artifact Card", url: "/docs/Components/artifact-card", description: "Preview card for generated code, docs, or tables." },
      { title: "Branch Switcher", url: "/docs/Components/branch-switcher", description: "Version navigator for regenerated conversation branches." },
      { title: "Chat Message", url: "/docs/Components/chat-message", description: "User and assistant message block with actions." },
      { title: "Checkpoint List", url: "/docs/Components/checkpoint-list", description: "Snapshot restore-point timeline for coding agents." },
      { title: "Citation Pill", url: "/docs/Components/citation-pill", description: "Inline RAG source citation chips and preview cards." },
      { title: "Code Execution", url: "/docs/Components/code-execution", description: "Sandboxed code runner panel with stdout and exit code." },
      { title: "Context Chips", url: "/docs/Components/context-chips", description: "Attached files, docs, URLs, and MCP context pills." },
      { title: "Diff Viewer", url: "/docs/Components/diff-viewer", description: "Unified code diff with accept and reject actions." },
      { title: "Feedback Bar", url: "/docs/Components/feedback-bar", description: "Response evaluation with thumbs and reason chips." },
      { title: "MCP Server Card", url: "/docs/Components/mcp-server-card", description: "Connection card for Model Context Protocol servers." },
      { title: "Memory List", url: "/docs/Components/memory-chip", description: "Manageable list of remembered preferences and facts." },
      { title: "Model Selector", url: "/docs/Components/model-selector", description: "LLM model switcher with context size and badges." },
      { title: "Prompt Input", url: "/docs/Components/prompt-input", description: "Auto-resizing prompt composer with attachments and stop state." },
      { title: "Queue Bar", url: "/docs/Components/queue-bar", description: "Pending follow-up prompt queue for busy agents." },
      { title: "Reasoning Block", url: "/docs/Components/reasoning-block", description: "Collapsible model thinking trace with duration." },
      { title: "Source Preview", url: "/docs/Components/source-preview", description: "Retrieved RAG document chunk card with score." },
      { title: "Streaming Text", url: "/docs/Components/streaming-text", description: "Progressive token-by-token text reveal with caret." },
      { title: "Suggested Prompts", url: "/docs/Components/suggested-prompts", description: "Starter prompt grid for empty chat states." },
      { title: "Token Meter", url: "/docs/Components/token-meter", description: "Context window usage bar with segment breakdown." },
      { title: "Tool Call", url: "/docs/Components/tool-call", description: "Structured agent tool call with status and JSON payloads." },
      { title: "Usage Chart", url: "/docs/Components/usage-chart", description: "Lightweight bar chart for tokens, cost, or latency." },
      { title: "Voice Waveform", url: "/docs/Components/voice-waveform", description: "Audio visualizer bar for voice AI modes." },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { title: "API Endpoint", url: "/docs/Components/api-endpoint", description: "HTTP route signature bar with method badge and copy." },
      { title: "Code Block", url: "/docs/Components/code-block", description: "Copyable source code panel with line numbers and themes." },
      { title: "Command Snippet", url: "/docs/Components/command-snippet", description: "Terminal command block with optional tabs and copy." },
      { title: "Copy Button", url: "/docs/Components/copy-button", description: "Accessible clipboard copy button with animated feedback." },
      { title: "JSON Viewer", url: "/docs/Components/json-viewer", description: "Collapsible tree inspector for API payloads with type colors." },
      { title: "Key Value Editor", url: "/docs/Components/key-value-editor", description: "Env var and HTTP header editor with secret masking and bulk paste." },
      { title: "Log Viewer", url: "/docs/Components/log-viewer", description: "Build and runtime logs with level filter pills." },
      { title: "Shortcut Key", url: "/docs/Components/shortcut-key", description: "Keyboard shortcut caps and keybinding cheat sheet." },
    ],
  },
  {
    title: "Collaboration & Workflow",
    items: [
      { title: "Activity Feed", url: "/docs/Components/activity-feed", description: "Chronological event stream for teams and workspaces." },
      { title: "Comment Thread", url: "/docs/Components/comment-thread", description: "Nested discussion thread with reply and resolve." },
      { title: "Kanban Board", url: "/docs/Components/kanban-board", description: "Interactive drag-and-drop task board with columns." },
      { title: "Kanban Card", url: "/docs/Components/kanban-card", description: "Compact issue card with priority, tags, and assignee." },
      { title: "Presence Stack", url: "/docs/Components/presence-stack", description: "Live collaborator avatar stack with status dots." },
      { title: "Sortable List", url: "/docs/Components/sortable-list", description: "Reorderable list with drag-and-drop and keyboard arrows." },
    ],
  },
  {
    title: "Data & Analytics",
    items: [
      { title: "Empty State", url: "/docs/Components/empty-state", description: "Zero-data placeholder with guidance and actions." },
      { title: "Metric Grid", url: "/docs/Components/metric-grid", description: "Hairline-bordered multi-metric summary strip." },
      { title: "Pricing Card", url: "/docs/Components/pricing-card", description: "SaaS billing tier card with popular highlight and feature list." },
      { title: "Stat Card", url: "/docs/Components/stat-card", description: "KPI readout with delta chip and inline sparkline." },
      { title: "Timeline", url: "/docs/Components/timeline", description: "Vertical milestone or changelog sequence." },
    ],
  },
  {
    title: "Inputs & Forms",
    items: [
      { title: "Button", url: "/docs/Components/button", description: "Interactive button with variants and loading state." },
      { title: "Checkbox", url: "/docs/Components/checkbox", description: "Binary selection control." },
      { title: "Color Picker", url: "/docs/Components/color-picker", description: "Hex input with palette swatches, color wheel, and copy." },
      { title: "Combobox", url: "/docs/Components/combobox", description: "Searchable autocomplete input." },
      { title: "Date Picker", url: "/docs/Components/date-picker", description: "Calendar-backed date input." },
      { title: "File Upload", url: "/docs/Components/file-upload", description: "Drag-and-drop file selector with validation." },
      { title: "Inline Edit", url: "/docs/Components/inline-edit", description: "Click-to-edit text field with Enter save and Escape cancel." },
      { title: "Input", url: "/docs/Components/input", description: "Text field with icons, intents, and password toggle." },
      { title: "Input OTP", url: "/docs/Components/input-otp", description: "Segmented one-time passcode input." },
      { title: "Label", url: "/docs/Components/label", description: "Accessible label for form controls." },
      { title: "Multi Select", url: "/docs/Components/multi-select", description: "Searchable multi-option dropdown with removable chips." },
      { title: "Password Strength", url: "/docs/Components/password-strength", description: "Password input with strength meter and live rule checklist." },
      { title: "Radio", url: "/docs/Components/radio", description: "Single-choice option group." },
      { title: "Select", url: "/docs/Components/select", description: "Custom dropdown option picker." },
      { title: "Signature", url: "/docs/Components/signature", description: "Canvas-based signature pad." },
      { title: "Slider", url: "/docs/Components/slider", description: "Continuous or stepped range input." },
      { title: "Split Button", url: "/docs/Components/split-button", description: "Primary CTA button attached to a dropdown menu." },
      { title: "Switch", url: "/docs/Components/switch", description: "Toggle switch control." },
      { title: "Tag Input", url: "/docs/Components/tag-input", description: "Chip input with paste split, dedupe, and suggestions." },
      { title: "Textarea", url: "/docs/Components/textarea", description: "Multi-line text input." },
      { title: "Toggle", url: "/docs/Components/toggle", description: "Two-state pressable button." },
    ],
  },
  {
    title: "Overlays & Feedback",
    items: [
      { title: "Alert", url: "/docs/Components/alert", description: "Inline status message banner." },
      { title: "Alert Dialog", url: "/docs/Components/alert-dialog", description: "Blocking confirmation modal." },
      { title: "Banner", url: "/docs/Components/banner", description: "Dismissible announcement and status banner bar." },
      { title: "Confirm Input", url: "/docs/Components/confirm-input", description: "Phrase-matched confirmation guard for critical actions." },
      { title: "Dialog", url: "/docs/Components/dialog", description: "Accessible modal window." },
      { title: "Drawer", url: "/docs/Components/drawer", description: "Slide-in sheet from any screen edge." },
      { title: "Hover Card", url: "/docs/Components/hover-card", description: "Contextual card shown on hover." },
      { title: "Modal", url: "/docs/Components/modal", description: "Overlay modal dialog component." },
      { title: "Notification Center", url: "/docs/Components/notification-center", description: "Inbox bell popover with unread filter and mark-all-read." },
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
      { title: "Stepper", url: "/docs/Components/stepper", description: "Multi-step onboarding, wizard, and checkout progress tracker." },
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
      { title: "Filter Bar", url: "/docs/Components/filter-bar", description: "Search input with multi-facet filters and removable chips." },
      { title: "Resizable", url: "/docs/Components/resizable", description: "User-resizable split panels." },
      { title: "Scroll Area", url: "/docs/Components/scroll-area", description: "Styled scrollable viewport." },
      { title: "Separator", url: "/docs/Components/separator", description: "Hairline horizontal or vertical divider." },
      { title: "Tree View", url: "/docs/Components/tree-view", description: "Searchable hierarchical file and folder explorer." },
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
