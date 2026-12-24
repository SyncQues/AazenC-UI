export type CategoryId =
  | "foundation"
  | "form"
  | "navigation"
  | "overlay"
  | "data-display"
  | "ai"
  | "dashboard"
  | "feedback"
  | "layout"
  | "mobile"
  | "charts"
  | "tables"
  | "developer"
  | "file"
  | "authentication"
  | "ecommerce"
  | "social"
  | "productivity"
  | "glass"
  | "premium";

export interface Category {
  id: CategoryId;
  number: number;
  name: string;
  description: string;
  /** Catalog entries from component.md, including ones that are not built yet. */
  catalog: string[];
}

export interface CatalogComponent {
  slug: string;
  name: string;
  description: string;
  categories: CategoryId[];
}

export const categories: Category[] = [
  {
    id: "foundation",
    number: 1,
    name: "Foundation",
    description:
      "The primitives a screen is assembled from: actions, type, identity, loading, and the layout boxes.",
    catalog: [
      "Button",
      "Icon Button",
      "Link",
      "Typography",
      "Typeset",
      "Divider",
      "Badge",
      "Avatar",
      "Avatar Group",
      "Breadcrumb",
      "Separator",
      "Skeleton",
      "Spinner",
      "Progress",
      "Circular Progress",
      "Chip",
      "Keyboard Key (Kbd)",
      "Scroll Area",
      "Aspect Ratio",
      "Container",
      "Stack",
      "Grid",
      "Flex",
      "Box",
      "Center",
      "Spacer",
      "Cluster",
      "Split",
    ],
  },
  {
    id: "form",
    number: 2,
    name: "Form",
    description:
      "Fields, pickers, and the controls that collect a value. Native types stay native; the chrome stays one field.",
    catalog: [
      "Label",
      "Input",
      "Textarea",
      "Password Input",
      "Search Input",
      "OTP Input",
      "Number Input",
      "Currency Input",
      "Phone Input",
      "URL Input",
      "Email Input",
      "Date Picker",
      "Time Picker",
      "Date Time Picker",
      "Month Picker",
      "Range Picker",
      "Checkbox",
      "Radio Group",
      "Switch",
      "Toggle",
      "Toggle Group",
      "Slider",
      "Select",
      "Multi Select",
      "Combobox",
      "Autocomplete",
      "Command Palette",
      "File Upload",
      "Image Upload",
      "Drag & Drop Upload",
      "Color Picker",
      "Rating",
      "Pin Input",
      "Signature Pad",
      "Rich Text Editor",
      "Markdown Editor",
      "JSON Editor",
    ],
  },
  {
    id: "navigation",
    number: 3,
    name: "Navigation",
    description:
      "Ways to move through a product: bars, menus, tabs, and the disclosures that hide a section until it is needed.",
    catalog: [
      "Navbar",
      "Sidebar",
      "Navigation Menu",
      "Mega Menu",
      "Dropdown",
      "Context Menu",
      "Pagination",
      "Tabs",
      "Segmented Control",
      "Stepper",
      "Dock",
      "Bottom Navigation",
      "Command Menu",
      "Floating Menu",
      "Accordion",
      "Collapsible",
      "Tree View",
    ],
  },
  {
    id: "overlay",
    number: 4,
    name: "Overlay",
    description:
      "Surfaces that sit above the page: dialogs, drawers, menus, and the notices that confirm an action.",
    catalog: [
      "Modal",
      "Drawer",
      "Sheet",
      "Popover",
      "Tooltip",
      "Hover Card",
      "Alert Dialog",
      "Confirmation Dialog",
      "Toast",
      "Notification Center",
      "Tour",
      "Spotlight Search",
      "Fullscreen Dialog",
    ],
  },
  {
    id: "data-display",
    number: 5,
    name: "Data display",
    description:
      "Cards, tables, calendars, and the empty states that hold a place while data is missing.",
    catalog: [
      "Card",
      "Table",
      "Data Grid",
      "Virtual Table",
      "Timeline",
      "Calendar",
      "Kanban",
      "List",
      "Description List",
      "Empty State",
      "Statistic Card",
      "Metric Card",
      "Pricing Card",
      "Feature Card",
      "Activity Feed",
    ],
  },
  {
    id: "ai",
    number: 6,
    name: "AI",
    description:
      "Conversation, markdown, and the surfaces an assistant product needs. Markdown viewing is the piece that ships today.",
    catalog: [
      "AI Chat",
      "Chat Bubble",
      "AI Message",
      "User Message",
      "Prompt Input",
      "Streaming Text",
      "Typing Indicator",
      "AI Loader",
      "Code Block",
      "Markdown Renderer",
      "Reasoning Block",
      "Citation Card",
      "Thinking Animation",
      "Token Counter",
      "Prompt Suggestions",
      "AI File Upload",
      "AI Image Preview",
      "Voice Recorder",
      "Audio Player",
      "Conversation Sidebar",
      "Agent Card",
      "Tool Call Viewer",
      "MCP Server Card",
      "AI Model Selector",
      "Conversation Tree",
    ],
  },
  {
    id: "dashboard",
    number: 7,
    name: "Dashboard",
    description:
      "KPI tiles and the chart surfaces a reporting screen is built from.",
    catalog: [
      "Dashboard Header",
      "Dashboard Sidebar",
      "Analytics Cards",
      "KPI Cards",
      "Charts Wrapper",
      "Activity Timeline",
      "Recent Activity",
      "User Table",
      "Revenue Card",
      "Team Card",
      "Project Card",
      "Calendar Widget",
      "Weather Widget",
      "Notes Widget",
    ],
  },
  {
    id: "feedback",
    number: 8,
    name: "Feedback",
    description:
      "Status, waiting, and the empty or retry states a screen shows when work is in flight or has nothing to show.",
    catalog: [
      "Alert",
      "Banner",
      "Callout",
      "Success Message",
      "Error Message",
      "Warning Box",
      "Loading Screen",
      "Empty Screen",
      "Retry View",
      "Offline Banner",
    ],
  },
  {
    id: "layout",
    number: 9,
    name: "Layout",
    description:
      "Page structure: splits you can drag, and the stack, grid, and container primitives.",
    catalog: [
      "Split Pane",
      "Resizable Panel",
      "Masonry Grid",
      "Bento Grid",
      "Hero Section",
      "Feature Grid",
      "Section",
      "App Shell",
      "Workspace Layout",
      "Auth Layout",
      "Dashboard Layout",
    ],
  },
  {
    id: "mobile",
    number: 10,
    name: "Mobile",
    description:
      "Touch-first surfaces. The carousel is the piece that ships today; drawers cover the sheet pattern.",
    catalog: [
      "Swipe Card",
      "Swipe Action",
      "Bottom Sheet",
      "Pull To Refresh",
      "Floating Action Button",
      "Mobile Navbar",
      "Mobile Sidebar",
      "Carousel",
    ],
  },
  {
    id: "charts",
    number: 11,
    name: "Charts",
    description:
      "Area, bar, line, pie, and heat map on one dependency-free engine, themed by the same tokens as the rest of the product.",
    catalog: [
      "Chart Container",
      "Area Chart",
      "Bar Chart",
      "Line Chart",
      "Pie Chart",
      "Donut Chart",
      "Radar Chart",
      "Heat Map",
      "Tree Map",
      "Sankey Diagram",
      "Funnel Chart",
      "Gauge",
      "Sparkline",
    ],
  },
  {
    id: "tables",
    number: 12,
    name: "Tables",
    description:
      "Tabular data. The bordered table ships today; server, virtual, and editable variants are still on the catalog.",
    catalog: [
      "Simple Table",
      "Server Table",
      "Infinite Table",
      "Tree Table",
      "Editable Table",
      "Expandable Table",
      "Grouped Table",
      "Virtualized Table",
    ],
  },
  {
    id: "developer",
    number: 13,
    name: "Developer",
    description:
      "Tools for docs and product chrome: theme switching and framed example source.",
    catalog: [
      "Copy Button",
      "Theme Toggle",
      "Code Viewer",
      "API Preview",
      "Props Table",
      "Playground",
      "CLI Install Block",
      "Terminal Block",
      "JSON Viewer",
    ],
  },
  {
    id: "file",
    number: 14,
    name: "File",
    description:
      "Upload and reading surfaces for documents. PDF viewing and the drop zone ship today.",
    catalog: [
      "File Card",
      "Folder Card",
      "File Explorer",
      "Image Preview",
      "PDF Viewer",
      "Audio Player",
      "Video Player",
      "Image Editor",
      "Drag Upload Zone",
    ],
  },
  {
    id: "authentication",
    number: 15,
    name: "Authentication",
    description:
      "Sign-in, recovery, and session surfaces. These catalog entries are still to build; the form primitives they will sit on already ship.",
    catalog: [
      "Login Form",
      "Register Form",
      "Forgot Password",
      "Reset Password",
      "Verify Email",
      "Two Factor Authentication",
      "Session List",
      "OAuth Buttons",
    ],
  },
  {
    id: "ecommerce",
    number: 16,
    name: "E-commerce",
    description:
      "Product, cart, and checkout surfaces. Compose them from card, button, and form primitives until the dedicated entries land.",
    catalog: [
      "Product Card",
      "Shopping Cart",
      "Quantity Selector",
      "Checkout Steps",
      "Order Timeline",
      "Address Card",
    ],
  },
  {
    id: "social",
    number: 17,
    name: "Social",
    description:
      "Profile, post, and conversation surfaces. Avatar, card, and hover card cover the pieces that exist today.",
    catalog: [
      "User Card",
      "Post Card",
      "Comment Thread",
      "Reaction Bar",
      "Followers List",
      "Profile Header",
      "Stories",
      "Chat List",
    ],
  },
  {
    id: "productivity",
    number: 18,
    name: "Productivity",
    description:
      "Tasks, boards, and planning surfaces. Calendar and table are the shipped pieces a planner can start from.",
    catalog: [
      "Todo List",
      "Task Card",
      "Task Board",
      "Kanban Board",
      "Calendar Planner",
      "Reminder Card",
      "Notes Editor",
      "Whiteboard",
      "Workspace Switcher",
      "Team Selector",
      "Project Timeline",
      "Gantt Chart",
    ],
  },
  {
    id: "glass",
    number: 19,
    name: "Glass UI",
    description:
      "Translucent treatments of the core components. The library currently ships the solid material; glass variants remain on the catalog.",
    catalog: [
      "Glass Button",
      "Glass Card",
      "Glass Sidebar",
      "Glass Navbar",
      "Glass Modal",
      "Glass Input",
      "Glass Avatar",
      "Glass Badge",
      "Glass Dropdown",
      "Glass Dock",
      "Glass Tabs",
    ],
  },
  {
    id: "premium",
    number: 20,
    name: "Premium",
    description:
      "Builders and editors: forms, workflows, queries, and canvases. These are catalog goals, composed later from the primitives that already ship.",
    catalog: [
      "Visual Form Builder",
      "Workflow Builder",
      "AI Chat Builder",
      "Query Builder",
      "JSON Schema Form",
      "Visual SQL Builder",
      "Resume Builder",
      "Email Builder",
      "Kanban Builder",
      "Dashboard Builder",
      "Flow Editor",
      "Mind Map",
      "Organization Chart",
      "Visual Rule Engine",
      "Prompt Builder",
      "Timeline Editor",
    ],
  },
];

export const components: CatalogComponent[] = [
  {
    slug: "button",
    name: "Button",
    description:
      "Actions. Variant, size, shape, width, and align, with className merged last.",
    categories: ["foundation"],
  },
  {
    slug: "card",
    name: "Card",
    description: "Panels. Default or plain, with padding, radius, and align.",
    categories: ["data-display"],
  },
  {
    slug: "tabs",
    name: "Tabs",
    description: "Underline, pill, or segmented. Icons and counts are props.",
    categories: ["navigation"],
  },
  {
    slug: "dialog",
    name: "Dialog",
    description: "One panel. Size, padding, and alert behavior on the same chrome.",
    categories: ["overlay"],
  },
  {
    slug: "drawer",
    name: "Drawer",
    description: "One sheet, with a handle, scrolling body, and action row.",
    categories: ["overlay", "mobile"],
  },
  {
    slug: "command",
    name: "Command",
    description: "One list, inline or in a dialog.",
    categories: ["form", "navigation"],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    description: "Line, circle, or block, on one pulse.",
    categories: ["foundation", "feedback"],
  },
  {
    slug: "spinner",
    name: "Spinner",
    description: "One arc, four sizes, labelled or quiet.",
    categories: ["foundation", "feedback"],
  },
  {
    slug: "empty",
    name: "Empty",
    description: "One dashed layout with an icon well.",
    categories: ["data-display", "feedback"],
  },
  {
    slug: "typeset",
    name: "Typeset",
    description:
      "A prose container. One class styles the plain HTML inside it, and appending never restyles what is already there.",
    categories: ["foundation"],
  },
  {
    slug: "alert",
    name: "Alert",
    description: "One inline message, four tones. Actions sit at the end.",
    categories: ["feedback"],
  },
  {
    slug: "separator",
    name: "Separator",
    description: "One hairline, either way. Decorative until you say otherwise.",
    categories: ["foundation"],
  },
  {
    slug: "sheet",
    name: "Sheet",
    description: "A panel from any edge, right by default. Use Drawer when a swipe should close it.",
    categories: ["overlay"],
  },
  {
    slug: "resizable",
    name: "Resizable",
    description: "A split you can drag, either way round. Hairline rule, ten pixel target.",
    categories: ["layout"],
  },
  {
    slug: "dropdown",
    name: "Dropdown",
    description: "One menu. Destructive is the only item tone.",
    categories: ["navigation"],
  },
  {
    slug: "context-menu",
    name: "Context menu",
    description: "The same panel as the dropdown, opened on right-click.",
    categories: ["navigation"],
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    description: "A labelled nav around a list, with the separator built in.",
    categories: ["foundation"],
  },
  {
    slug: "input",
    name: "Input",
    description:
      "One field for every native type, with a count against a limit.",
    categories: ["form"],
  },
  {
    slug: "textarea",
    name: "Textarea",
    description:
      "The input field with a shape. Rounded or pill, grows with the text or takes a count against a limit.",
    categories: ["form"],
  },
  {
    slug: "select",
    name: "Select",
    description: "One pill, plus a searchable multi-select.",
    categories: ["form"],
  },
  {
    slug: "accordion",
    name: "Accordion",
    description: "One bordered list. Single and multiple are behavior.",
    categories: ["navigation"],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    description: "One box, with a dash for a partial selection.",
    categories: ["form"],
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    description: "One disclosure. The panel animates open and closed.",
    categories: ["navigation"],
  },
  {
    slug: "label",
    name: "Label",
    description: "One caption, with an optional required mark.",
    categories: ["form"],
  },
  {
    slug: "badge",
    name: "Badge",
    description: "Solid, soft, outline, or destructive.",
    categories: ["foundation"],
  },
  {
    slug: "segmented-control",
    name: "Segmented control",
    description: "One exclusive answer, with the mark sliding behind it.",
    categories: ["navigation"],
  },
  {
    slug: "file-upload",
    name: "File upload",
    description: "One drop zone, including drag and drop.",
    categories: ["form", "file"],
  },
  {
    slug: "toast",
    name: "Toast",
    description: "One card. Success, warning, and error change the icon.",
    categories: ["overlay", "feedback"],
  },
  {
    slug: "switch",
    name: "Switch",
    description: "One track.",
    categories: ["form"],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    description: "One inverse bubble. Wrap the app in TooltipProvider.",
    categories: ["overlay"],
  },
  {
    slug: "popover",
    name: "Popover",
    description: "One panel, same radius as the menus.",
    categories: ["overlay"],
  },
  {
    slug: "hover-card",
    name: "Hover card",
    description:
      "A preview that opens on hover and focus, and stays open under the pointer.",
    categories: ["overlay"],
  },
  {
    slug: "toggle-group",
    name: "Toggle group",
    description: "Any number of on/off answers held at once, with arrow keys.",
    categories: ["form"],
  },
  {
    slug: "toggle",
    name: "Toggle",
    description: "One button that stays down, pill shaped and springing as it turns on.",
    categories: ["form"],
  },
  {
    slug: "avatar",
    name: "Avatar",
    description: "One circle. Small, default, or large.",
    categories: ["foundation"],
  },
  {
    slug: "carousel",
    name: "Carousel",
    description: "One horizontal frame with scroll snap.",
    categories: ["mobile"],
  },
  {
    slug: "progress",
    name: "Progress",
    description: "Progress and slider share one track. The slider adds a thumb.",
    categories: ["foundation", "form"],
  },
  {
    slug: "table",
    name: "Table",
    description: "One bordered grid.",
    categories: ["data-display", "tables"],
  },
  {
    slug: "navbar",
    name: "Navbar",
    description: "One sticky bar, or a floating pill.",
    categories: ["navigation"],
  },
  {
    slug: "theme-selector",
    name: "Theme selector",
    description: "One menu for appearance, surface, and palette.",
    categories: ["developer"],
  },
  {
    slug: "pdf-viewer",
    name: "PDF viewer",
    description: "One framed reader. Pages, zoom, and thumbnails.",
    categories: ["file"],
  },
  {
    slug: "calendar",
    name: "Calendar",
    description:
      "One month grid. Date, range, month, time, and date-time share one pill.",
    categories: ["form", "data-display"],
  },
  {
    slug: "code-block",
    name: "Code block",
    description: "One frame for example source. Filename, copy, and optional line numbers.",
    categories: ["developer"],
  },
  {
    slug: "markdown-viewer",
    name: "Markdown viewer",
    description:
      "Read-only markdown. Headings, lists, tables, and code, with no HTML injection.",
    categories: ["ai"],
  },
  {
    slug: "charts",
    name: "Charts",
    description:
      "Area, bar, line, and pie on one dependency-free engine. Token colors, animated reveals, keyboard and screen-reader readable.",
    categories: ["charts", "dashboard"],
  },
  {
    slug: "heat-map",
    name: "Heat map",
    description:
      "A matrix on a ramp mixed in oklch, so lightness climbs the whole way. Bands, and a missing reading is a gap.",
    categories: ["charts", "dashboard"],
  },
  {
    slug: "metric-card",
    name: "Metric card",
    description:
      "A KPI tile. The trend is coloured by sentiment, and carries an arrow and a sign as well as a colour.",
    categories: ["data-display", "dashboard"],
  },
  {
    slug: "layout",
    name: "Layout",
    description:
      "The boxes a page is made of. Stack, Grid, Flex, Center, Split, Container, Box, Spacer.",
    categories: ["foundation", "layout"],
  },
];

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<CategoryId, Category>;

export function isCategoryId(value: string): value is CategoryId {
  return value in categoryById;
}

export function componentsInCategory(id: CategoryId): CatalogComponent[] {
  return components.filter((item) => item.categories.includes(id));
}

export function documentedCount(): number {
  return components.length;
}
