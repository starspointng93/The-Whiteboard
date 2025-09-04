# Whiteboard Project Task List

## Current Status

- ✅ Basic project setup with React, TypeScript, and Vite
- ✅ Redux store configured with user reducer
- ✅ Basic routing with react-router-dom
- ✅ Dependencies installed: KonvaJS, react-konva, Material-UI
- ⏳ Minimal user management functionality
- ❌ No canvas implementation yet
- ❌ No drawing tools implemented
- ❌ No project management features

---

## Phase 1: Foundation & Core Infrastructure (Priority: Critical)

_Dependencies: None - These are foundational tasks_

### 1.1 Project Structure & Types

- [x] **TASK-001**: Define comprehensive TypeScript interfaces and types

  - Project types (IProject, IPage, ICanvasElement)
  - Drawing tool types (IBrush, IShape, IText)
  - Canvas state types
  - User and authentication types
  - **Estimated Time**: 2-3 hours
  - **Dependencies**: None

- [x] **TASK-002**: Create project folder structure
  - `/src/components/` - Reusable UI components
  - `/src/components/Canvas/` - Canvas-related components
  - `/src/components/Toolbar/` - Drawing tools components
  - `/src/components/ProjectManager/` - Project management components
  - `/src/utils/` - Utility functions
  - `/src/constants/` - Application constants
  - **Estimated Time**: 1 hour
  - **Dependencies**: None

### 1.2 State Management Enhancement

- [x] **TASK-003**: Extend Redux store structure

  - Add whiteboard reducer to store configuration
  - Create project management reducer
  - Create canvas state reducer
  - **Estimated Time**: 2 hours
  - **Dependencies**: TASK-001

- [x] **TASK-004**: Implement project management actions and reducers
  - Create project actions (create, save, load, delete)
  - Create page management actions (add, remove, duplicate)
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-001, TASK-003

### 1.3 Local Storage Service

- [x] **TASK-005**: Enhance localStorage service
  - Implement project persistence
  - Add data versioning for future compatibility
  - Create backup/restore functionality
  - **Estimated Time**: 2 hours
  - **Dependencies**: TASK-001, TASK-004

---

## Phase 2: Authentication & User Management (Priority: High)

_Dependencies: Phase 1 completion_

### 2.1 Authentication System

- [x] **TASK-006**: Implement mock authentication system

  - Create login/logout functionality
  - Add demo user credentials
  - Create protected routes
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-001, TASK-003

- [x] **TASK-007**: Create authentication UI components

  - Login form component
  - User profile display
  - Logout functionality
  - **Estimated Time**: 2 hours
  - **Dependencies**: TASK-006

- [x] **TASK-007-1**: Create authentication UI components - extend

  - Create Routes to the respective components

- [x] **TASK-007-2**: Standardize the web design to desktop view but mobile responsive
  - Make changes of the current UI to support desktop view and mobile responsive.
  - Update the cursor rules

---

## Phase 3: Project Management UI (Priority: High)

_Dependencies: Phase 1 & 2 completion_

### 3.1 Project Management Interface

- [x] **TASK-008**: Create project dashboard

  - Project list view
  - Create new project modal
  - Project thumbnail previews
  - Create Routes to the respective components
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-004, TASK-005

- [x] **TASK-009**: Implement project operations ✅
  - Project creation with title input
  - Project deletion with confirmation
  - Project loading functionality
  - Project editing (title/description updates)
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-008
  - **Note**: No additional routes needed - operations handled in dashboard

### 3.2 Page Management Within Workspace

- [x] **TASK-010**: Create page management UI within workspace ✅

  - Page thumbnail sidebar/tabs within workspace
  - Add/remove page buttons in workspace
  - Page reordering functionality within current project
  - Page navigation within current project
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-008
  - **Note**: Pages are managed within the workspace, not as separate routes

- [x] **TASK-010-01**: Convert the pagenavigation hook to use global state ✅

  - Convert the pagenavigation hook to use globalstate (redux)

- [x] **TASK-010-02**: Update Duplicate Page Logic ✅
  - To make duplicate page function working.

---

## Phase 4: Core Canvas Implementation (Priority: Critical)

_Dependencies: Phase 1 completion_

### 4.1 Basic Canvas Setup

- [x] **TASK-011**: Implement basic Konva canvas ✅

  - Create Canvas component with react-konva
  - Set up stage and layer structure
  - Implement basic mouse/touch event handling
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-001, TASK-003

- [x] **TASK-012**: Add canvas zoom and pan functionality ✅
  - Implement zoom in/out with mouse wheel
  - Add pan functionality with middle mouse or touch
  - Create zoom controls UI
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-011

### 4.2 Drawing Tools Foundation

- [x] **TASK-013**: Create drawing tool architecture ✅
  - Abstract drawing tool base class
  - Tool state management
  - Tool switching mechanism
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-011

---

## Phase 5: Drawing Tools Implementation (Priority: Critical)

_Dependencies: Phase 4 completion_

### 5.1 Brush Tool

- [x] **TASK-014-01**: Implement Grid Toggle ✅

  - Implement the toggle grid

- [x] **TASK-014**: Implement brush drawing tool ✅

  - Free-hand drawing functionality
  - Adjustable brush thickness
  - Smooth line rendering
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-013

- [x] **TASK-015**: Add color picker functionality ✅

  - Color palette component
  - Custom color input
  - Eyedropper tool for color sampling
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-014

- [x] **TASK-015-1** Post edit: ✅
  - Move the constant of color to the constant directory
  - To get the brush to have similar popover to adjust the thickness

### 5.2 Shape Tools

- [x] **TASK-016**: Implement basic shape tools ✅

  - Rectangle tool
  - Circle tool
  - Triangle tool
  - Arrow tool
  - **Estimated Time**: 5 hours
  - **Dependencies**: TASK-013

- [ ] **TASK-017**: Add shape text functionality
  - Text input for shapes
  - Text positioning within shapes
  - Basic text styling
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-016

### 5.3 Text Tool

- [x] **TASK-018**: Implement text tool
  - Text box creation
  - Font size adjustment
  - Basic font family selection
  - Text editing functionality
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-013

### 5.4 Eraser Tool

- [ ] **TASK-019**: Implement eraser functionality
  - Eraser tool for removing parts of drawings
  - Adjustable eraser size
  - Clean erasing algorithm
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-013

---

## Phase 6: Advanced Canvas Features (Priority: Medium)

_Dependencies: Phase 5 completion_

### 6.1 History Management

- [ ] **TASK-020**: Implement undo/redo functionality
  - Command pattern implementation
  - History stack management
  - Undo/redo UI controls
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-013

### 6.2 Layer Management

- [ ] **TASK-021**: Add layer ordering functionality
  - Bring forward/send backward
  - Layer selection and management
  - Visual layer indicators
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-013

### 6.3 Selection and Transformation

- [ ] **TASK-022**: Implement object selection

  - Click-to-select functionality
  - Multi-select with Ctrl/Cmd
  - Selection bounding box
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-013

- [ ] **TASK-023**: Add transformation tools
  - Move selected objects
  - Resize with handles
  - Rotate functionality
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-022

---

## Phase 7: Media Handling (Priority: Medium)

_Dependencies: Phase 6 completion_

### 7.1 Image Management

- [ ] **TASK-024**: Implement drag & drop image functionality

  - File drop zone
  - Image loading and validation
  - Image placement on canvas
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-022

- [ ] **TASK-025**: Add image transformation
  - Resize images
  - Rotate images
  - Reposition images
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-024

---

## Checkpoint: Checking

- [ ] Remove unused function and corresponding code
  - Remove snap to grid.

## Phase 8: UI/UX Polish (Priority: Medium)

_Dependencies: Phase 5 completion_

### 8.1 Toolbar Implementation

- [ ] **TASK-026**: Create main toolbar

  - Tool selection buttons
  - Tool-specific options panel
  - Responsive design
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-015, TASK-016, TASK-018, TASK-019

- [ ] **TASK-027**: Implement properties panel
  - Dynamic property editing
  - Color, size, and style controls
  - Real-time preview
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-026

### 8.2 User Experience Enhancements

- [ ] **TASK-028**: Add keyboard shortcuts

  - Common shortcuts (Ctrl+Z, Ctrl+Y, etc.)
  - Tool switching shortcuts
  - Shortcut help display
  - **Estimated Time**: 2 hours
  - **Dependencies**: TASK-020, TASK-026

- [ ] **TASK-029**: Implement loading states and feedback
  - Loading spinners
  - Progress indicators
  - Error handling and messages
  - **Estimated Time**: 2 hours
  - **Dependencies**: Multiple previous tasks

---

## Phase 9: Bonus Features (Priority: Low)

_Dependencies: Phase 8 completion_

### 9.1 Export Functionality

- [ ] **TASK-030**: Implement SVG export

  - Export individual pages as SVG
  - Export entire project as SVG files
  - Download functionality
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-011

- [ ] **TASK-031**: Add PowerPoint export (Bonus)
  - Integration with pptxgenjs
  - Convert canvas to PowerPoint slides
  - Export formatting
  - **Estimated Time**: 6 hours
  - **Dependencies**: TASK-030

### 9.2 Advanced Drawing Features

- [ ] **TASK-032**: Implement gradient fills (Bonus)

  - Gradient color picker
  - Linear and radial gradients
  - Gradient application to shapes
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-016

- [ ] **TASK-033**: Add group/ungroup functionality (Bonus)
  - Object grouping
  - Group transformation
  - Ungroup functionality
  - **Estimated Time**: 3 hours
  - **Dependencies**: TASK-022

### 9.3 Collaboration Features (Bonus)

- [ ] **TASK-034**: Implement real-time collaboration (Bonus)

  - WebSocket integration
  - Multi-user cursor display
  - Conflict resolution
  - **Estimated Time**: 8+ hours
  - **Dependencies**: Multiple previous tasks

- [ ] **TASK-035**: Add version history (Bonus)
  - Project version tracking
  - Version comparison
  - Rollback functionality
  - **Estimated Time**: 6 hours
  - **Dependencies**: TASK-020

---

## Phase 10: Testing & Documentation (Priority: Medium)

_Dependencies: Core features completion_

### 10.1 Testing

- [ ] **TASK-036**: Write unit tests

  - Component testing
  - Reducer testing
  - Utility function testing
  - **Estimated Time**: 6 hours
  - **Dependencies**: Various completed tasks

- [ ] **TASK-037**: Add integration tests
  - Canvas interaction testing
  - Project management flow testing
  - **Estimated Time**: 4 hours
  - **Dependencies**: TASK-036

### 10.2 Documentation

- [ ] **TASK-038**: Create comprehensive README

  - Setup instructions
  - Architecture explanation
  - Trade-offs documentation
  - **Estimated Time**: 3 hours
  - **Dependencies**: Project completion

- [ ] **TASK-039**: Add code documentation
  - JSDoc comments
  - Component prop documentation
  - API documentation
  - **Estimated Time**: 4 hours
  - **Dependencies**: Project completion

---

## Estimated Timeline

### Week 1 (Days 1-2)

- **Focus**: Foundation & Core Infrastructure
- **Tasks**: TASK-001 through TASK-005
- **Deliverable**: Solid project foundation with proper typing and state management

### Week 1 (Days 3-4)

- **Focus**: Authentication, Project Management, and Basic Canvas
- **Tasks**: TASK-006 through TASK-012
- **Deliverable**: Working project management system with zoomable canvas

### Week 1 (Days 5-7)

- **Focus**: Core Drawing Tools
- **Tasks**: TASK-013 through TASK-019
- **Deliverable**: Functional drawing tools (brush, shapes, text, eraser)

### Week 2 (Days 1-2)

- **Focus**: Advanced Features and Polish
- **Tasks**: TASK-020 through TASK-029
- **Deliverable**: Complete core application with good UX

### Week 2 (Days 3+)

- **Focus**: Bonus Features and Documentation
- **Tasks**: TASK-030 through TASK-039
- **Deliverable**: Enhanced features, testing, and documentation

---

## Priority Legend

- **Critical**: Must-have for MVP
- **High**: Important for good user experience
- **Medium**: Nice-to-have features
- **Low**: Bonus features

## Status Legend

- ✅ **Completed**
- ⏳ **In Progress**
- ❌ **Not Started**
- 🔄 **Blocked/Waiting**

---

_Last Updated: [Current Date]_
_Next Review: [Next Review Date]_
