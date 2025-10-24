# Design Guidelines: Chess Reference Database & Game Import System

## Design Approach

**Selected Framework**: Carbon Design System (IBM)  
**Rationale**: Enterprise-grade data management application requiring clarity, consistency, and efficient information display. Carbon excels at complex dashboards, data tables, and professional productivity tools.

**Core Principles**:
- Data clarity over decoration
- Functional hierarchy through typography and spacing
- Consistent patterns for complex workflows
- Professional, trustworthy interface for coaching tools

---

## Typography System

### Font Families
- **Primary**: IBM Plex Sans (via Google Fonts CDN)
- **Monospace**: IBM Plex Mono (for PGN notation, FEN strings, move sequences)

### Type Scale
- **Display Large**: 3xl (36px) - Page headers, dashboard titles
- **Display Small**: 2xl (24px) - Section headers, panel titles
- **Heading**: xl (20px) - Card titles, subsection headers
- **Subheading**: lg (18px) - Table headers, emphasized labels
- **Body**: base (16px) - Primary content, form labels
- **Body Small**: sm (14px) - Secondary text, metadata, timestamps
- **Caption**: xs (12px) - Auxiliary information, status badges

### Weight Hierarchy
- **Semibold (600)**: Headers, active navigation, primary CTAs
- **Medium (500)**: Subheadings, table headers, emphasized content
- **Regular (400)**: Body text, form inputs, most UI text
- **Light (300)**: De-emphasized secondary content (use sparingly)

---

## Layout & Spacing System

### Tailwind Spacing Units
**Primary Scale**: 2, 4, 6, 8, 12, 16, 24, 32  
**Strategic Application**:
- **Micro spacing (2, 4)**: Icon-to-text gaps, tight groupings, badges
- **Component spacing (6, 8)**: Between form fields, list items, card content padding
- **Section spacing (12, 16)**: Panel padding, card spacing, component separation
- **Macro spacing (24, 32)**: Major section breaks, page margins, modal padding

### Grid System
- **Container**: max-w-7xl (1280px) with px-6 for main application content
- **Dashboard Layout**: Sidebar (w-64) + Main content area
- **Data Tables**: Full-width within container, horizontal scroll for overflow
- **Cards/Panels**: Grid layouts - grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for metrics/stats

### Responsive Breakpoints
- **Mobile**: Base styles, single column, stacked navigation
- **Tablet (md: 768px)**: Two-column grids, compact sidebar
- **Desktop (lg: 1024px)**: Full multi-column layouts, persistent sidebar
- **Wide (xl: 1280px)**: Optimized spacing, more columns for data tables

---

## Component Library

### Navigation
**Primary App Shell**:
- Fixed left sidebar (w-64) with logo, primary navigation sections
- Navigation items: py-3 px-4, icon + label horizontal layout
- Active state: Bold text with subtle left border indicator
- Top bar: Breadcrumbs + user profile + notifications

**Navigation Sections**:
- Dashboard
- Import Jobs
- Reference Browser
- Games Library
- Position Search
- Statistics
- Settings

### Data Display Components

**Import Job Card**:
- Header: Job name, timestamp, status badge
- Progress bar: Full-width, shows parsed/imported/failed counts
- Metadata grid: 2-column display (Total Games, Duplicates, Duration, etc.)
- Action buttons: View Details, Retry Failed, Download Logs
- Live updates: Subtle pulse animation on active jobs

**Game List/Table**:
- Dense table layout with sortable columns
- Columns: White/Black players, ECO code, Result, Event, Date, Eval Coverage, Actions
- Row height: py-3, hover state with subtle background change
- Pagination controls at bottom
- Filters panel: Collapsible left panel with ECO selector, player search, date range, evaluation filters

**Position Browser**:
- Split layout: Chess board viewer (left, 60%) + Position details (right, 40%)
- Board: SVG-based, clear piece rendering, coordinate labels
- Details panel: FEN string (monospace), evaluation score, engine depth, similar positions count
- Move list: Scrollable, numbered notation in monospace font

**Statistics Dashboard**:
- KPI cards in grid: 3 columns on desktop, stacked on mobile
- Each card: Large number (3xl), label (sm), trend indicator (icon + percentage)
- Charts: Opening frequency distribution, evaluation histogram, upload activity timeline
- Use minimal chart decoration, focus on data clarity

### Forms & Inputs

**PGN Upload Panel**:
- Large drop zone: Dashed border, centered icon + text, hover state
- File list after selection: Filename, size, remove button
- Upload options: Checkboxes for auto-evaluate, deduplicate settings
- Progress display during upload: File transfer progress + parsing status

**Search/Filter Forms**:
- Text inputs: Full-width, clear focus states, integrated search icon
- Dropdowns: Single-select for ECO codes, event types, date ranges
- Multi-select chips: Player selection, tag filtering with visible selected items
- Search button: Primary style, positioned at form end

**Form Layout**:
- Label above input pattern (not inline)
- Input height: py-2.5, consistent across all form elements
- Helper text: text-sm below inputs for guidance
- Error states: Red accent, error message appears below field

### Interactive Elements

**Buttons**:
- **Primary**: Solid background, semibold text, py-2.5 px-6
- **Secondary**: Border style, same padding as primary
- **Ghost**: No border, hover background only, for less important actions
- **Icon buttons**: Square (40x40), centered icon, no text
- Size variants: Small (py-2 px-4), Default (py-2.5 px-6), Large (py-3 px-8)

**Status Badges**:
- Rounded-full, px-3 py-1, uppercase text-xs font-medium
- States: Processing, Completed, Failed, Queued, Analyzing
- Position: Inline with headers or in table cells

**Modals/Dialogs**:
- Overlay: Semi-transparent backdrop
- Modal: max-w-2xl, rounded-lg, p-8
- Header: text-2xl semibold, close button (top-right)
- Content: Scrollable if needed, max-h-96
- Footer: Action buttons aligned right, cancel left

### Data Visualization

**Evaluation Graph**:
- Line chart showing centipawn evaluation across moves
- X-axis: Move numbers, Y-axis: Evaluation (-10 to +10 range typical)
- Annotations: Critical moments marked with dots
- Minimal grid lines, clear axis labels

**Opening Statistics**:
- Horizontal bar charts for opening frequency
- ECO code labels on left, bars extend right with percentage/count
- Bars: h-8, gaps of 2 between bars
- Hover reveals exact statistics

**Job Progress Indicators**:
- Linear progress bars: h-2, rounded, full-width
- Segment colors for parsed/imported/failed portions
- Text annotations: Counts displayed inline (e.g., "45,230 / 50,000 games")

---

## Chess-Specific Components

### Chess Board Display
- **Size**: 480px × 480px on desktop, responsive down to 320px on mobile
- **Coordinate labels**: Outside board edge, small text (text-xs)
- **Square ratio**: Perfect 1:1
- **Piece symbols**: Use Unicode chess symbols or SVG piece sets
- **Highlight squares**: Last move, selected piece with subtle overlays

### Move Notation Display
- **Font**: Monospace (IBM Plex Mono)
- **Layout**: Two-column format (White | Black) with move numbers
- **Line height**: Generous (1.8) for easy scanning
- **Current move**: Highlighted with background
- **Variations**: Indented, lighter text weight

### FEN String Display
- **Font**: Monospace, text-sm
- **Background**: Subtle panel background for differentiation
- **Copy button**: Adjacent to FEN string
- **Validation indicator**: Green checkmark if valid

---

## Page Layouts

### Dashboard Home
- Welcome header with user name
- 4-column KPI grid: Total games, Recent imports, Positions indexed, Eval coverage
- Recent jobs table: Last 10 imports with status
- Quick actions panel: Import new PGN, Browse games, Search positions

### Import Jobs Page
- Page header with "Create New Job" button
- Filter bar: Status dropdown, date range, search by filename
- Jobs list: Cards or table view toggle
- Each job: Expandable to show detailed logs and statistics

### Reference Browser
- Three-panel layout: Filters (left sidebar, 20%) | Results (center, 50%) | Preview (right, 30%)
- Results: Paginated game list, compact view
- Preview: Mini board + game header, click to open full game view

### Game Detail View
- Full-screen modal or dedicated page
- Chess board (left half) with move navigation controls
- Notation + evaluation graph (right half)
- Metadata header: Players, event, date, ECO, result
- Footer: Similar games, export options

### Position Search
- Top: FEN input field with paste/validate/search
- Results grid: Thumbnail boards (3-4 columns) showing matching positions
- Each result: Position preview, game reference, evaluation, frequency count
- Click opens full game at that position

---

## Accessibility & Interactions

- **Focus states**: 2px outline offset, visible on all interactive elements
- **Keyboard navigation**: Logical tab order, arrow keys for lists/tables
- **Screen reader**: Semantic HTML, aria-labels for icons, descriptive link text
- **Loading states**: Skeleton screens for tables, spinners for actions
- **Empty states**: Centered icon + message + CTA for empty lists/searches
- **Confirmation dialogs**: For destructive actions (delete jobs, clear data)

---

## Performance & Polish

- **Skeleton loading**: Use for tables and cards during data fetch
- **Virtualized lists**: For game lists exceeding 100 items
- **Debounced search**: 300ms delay on search input
- **Toast notifications**: Bottom-right corner for success/error messages (auto-dismiss in 5s)
- **Pagination**: Show 25/50/100 items per page options
- **Optimistic updates**: Show immediate feedback for uploads, update on completion

---

## Images

**Hero/Marketing**: Not applicable - this is a professional tool, not a marketing site  
**Application Images**: 
- Empty state illustrations for new users (centered, 200px × 200px, simple line art)
- Chess piece icons in navigation/headers (16px-24px)
- User avatars in top bar (32px circle)

**No large hero images** - focus is on functional dashboard and data management interface.