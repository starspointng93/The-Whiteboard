# Whiteboard Application Concepts

## Core Concepts

### 🗂️ Project

A **project** is a complete whiteboard presentation or document that contains multiple pages. Think of it like:

- A PowerPoint presentation
- A Figma design file
- A multi-page document

**Properties:**

- Title and description
- Owner information
- Multiple pages within it
- Creation and update timestamps
- Thumbnail preview (from first page)

**Examples:**

- "Marketing Strategy 2024" (project with 15 pages)
- "Product Wireframes" (project with 8 pages)
- "Team Meeting Notes" (project with 3 pages)

### 📄 Page

A **page** is an individual canvas/slide within a project. Each page contains:

- Drawing elements (shapes, text, images, brush strokes)
- Background color/image
- Canvas size settings
- Page-specific settings

**Think of pages like:**

- PowerPoint slides within a presentation
- Artboards in Figma
- Pages in a notebook

**Page Management:**

- Add new pages to a project
- Reorder pages within a project
- Duplicate existing pages
- Delete pages from a project
- Navigate between pages in workspace

### 🖥️ Workspace

The **workspace** is the editing environment where you:

- Edit the current project
- Switch between pages within that project
- Use drawing tools (brush, shapes, text, etc.)
- Manage pages (add, delete, reorder)
- Access project settings

**Workspace Features:**

- Canvas area for drawing
- Page tabs/thumbnails for navigation
- Drawing toolbar
- Properties panel
- Undo/redo functionality

## User Flow

### Typical Workflow:

```
1. Projects Dashboard → Browse/create projects
2. Select Project → Opens in Workspace
3. Workspace → Edit pages within the project
   - Page 1: Title slide
   - Page 2: Content slide
   - Page 3: Conclusion slide
4. Add/remove pages as needed
5. Return to Projects Dashboard → Select different project
```

### Navigation Pattern:

```
/projects → Project management (all projects)
/workspace → Edit current project (multiple pages within it)
```

## Data Structure

### Project Structure:

```typescript
interface IProject {
  id: string;
  title: string;
  description?: string;
  ownerId: string;
  pages: IPage[]; // Multiple pages within project
  createdAt: number;
  updatedAt: number;
  thumbnail?: string; // Preview of first page
}
```

### Page Structure:

```typescript
interface IPage {
  id: string;
  title: string; // e.g., "Slide 1", "Introduction"
  projectId: string; // Which project this page belongs to
  elements: ICanvasElement[]; // Drawing elements on this page
  background: Color;
  size: Size;
  order: number; // Page order within project
  createdAt: number;
  updatedAt: number;
}
```

## UI Components

### Projects Dashboard (`/projects`)

**Purpose:** Manage your collection of projects

- Grid of project cards
- Each card shows project thumbnail and page count
- Create new projects
- Edit/duplicate/delete projects

### Workspace (`/workspace`)

**Purpose:** Edit the current project and its pages

- Canvas area for drawing on current page
- Page navigation (tabs/thumbnails)
- Drawing tools and properties
- Page management (add/remove pages)

## Examples

### Marketing Presentation Project:

```
Project: "Q4 Marketing Strategy"
├── Page 1: "Title Slide" (company logo, title)
├── Page 2: "Market Analysis" (charts, graphs)
├── Page 3: "Target Audience" (personas, demographics)
├── Page 4: "Campaign Ideas" (mockups, concepts)
└── Page 5: "Budget & Timeline" (tables, schedules)
```

### Design Wireframes Project:

```
Project: "Mobile App Wireframes"
├── Page 1: "Login Screen" (wireframe elements)
├── Page 2: "Dashboard" (layout sketches)
├── Page 3: "Profile Page" (form elements)
└── Page 4: "Settings" (toggle switches, lists)
```

## Key Distinctions

| Concept       | Scope                      | Contains                | Managed In         |
| ------------- | -------------------------- | ----------------------- | ------------------ |
| **Project**   | Full presentation/document | Multiple pages          | Projects Dashboard |
| **Page**      | Single canvas/slide        | Drawing elements        | Workspace          |
| **Workspace** | Editing environment        | Current project + tools | Workspace view     |

This structure allows users to:

1. **Organize** their work into logical projects
2. **Create** multi-page presentations/documents
3. **Navigate** efficiently between projects and pages
4. **Collaborate** on specific projects
5. **Present** their work page by page
