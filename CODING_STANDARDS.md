# Coding Standards & Guidelines

## TypeScript Standards

### 1. Type Imports

- **ALWAYS** use `import type` for TypeScript type-only imports
- This ensures better tree-shaking and clearer separation between types and runtime code

```typescript
// ✅ CORRECT
import type { IUser, IProject, ID } from "../types";
import { createSlice } from "@reduxjs/toolkit";

// ❌ INCORRECT
import { IUser, IProject, ID, createSlice } from "../types";
```

### 2. String Literals

- **ALWAYS** use double quotes `"` for strings
- Consistent with project configuration

```typescript
// ✅ CORRECT
const message = "Hello world";
type Status = "pending" | "completed";

// ❌ INCORRECT
const message = "Hello world";
type Status = "pending" | "completed";
```

### 3. Arrow Functions

- **ALWAYS** wrap single parameters in parentheses for consistency

```typescript
// ✅ CORRECT
array.filter((item) => item.active);
array.map((item) => item.name);

// ❌ INCORRECT
array.filter((item) => item.active);
```

### 4. Import Formatting

- Use multiline imports for better readability when importing multiple items
- Keep related imports grouped

```typescript
// ✅ CORRECT - Multiple imports
import type {
  ICanvasState,
  ICanvasElement,
  ID,
  Position,
  DEFAULT_ZOOM,
} from "../../types";

// ✅ CORRECT - Single import
import type { IUser } from "../types";
```

## React Standards

### 1. React Imports

- **DO NOT** import React in component files (React 17+ JSX Transform)
- Only import React when using specific React APIs

```typescript
// ✅ CORRECT - No React import needed
interface ButtonProps {
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({ onClick }) => {
  return <button onClick={onClick}>Click me</button>;
};

// ✅ CORRECT - Import React only when needed
import { useState, useEffect } from "react";
```

### 2. Component Structure

- Use functional components with TypeScript interfaces
- Props interface should be clearly defined above component

```typescript
// ✅ CORRECT
interface ToolbarProps {
  onToolChange: (tool: string) => void;
  currentTool: string;
}

const Toolbar: React.FC<ToolbarProps> = ({ onToolChange, currentTool }) => {
  return <div>{/* Component content */}</div>;
};
```

## Redux Standards

### 1. Slice Structure

- Use Redux Toolkit's `createSlice`
- Export actions and reducer separately
- Use descriptive action names

```typescript
// ✅ CORRECT
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
    },
    loginSuccess: (state, action: PayloadAction<IUser>) => {
      state.currentUser = action.payload;
    },
  },
});

export const { loginStart, loginSuccess } = authSlice.actions;
export default authSlice.reducer;
```

### 2. State Updates

- Use Immer-style mutations (Redux Toolkit handles immutability)
- Keep actions simple and focused

```typescript
// ✅ CORRECT
addItem: (state, action: PayloadAction<Item>) => {
  state.items.push(action.payload);
},

// ❌ INCORRECT (unnecessary spread in RTK)
addItem: (state, action: PayloadAction<Item>) => {
  return { ...state, items: [...state.items, action.payload] };
},
```

## File Organization Standards

### 1. Folder Structure

- Group by feature, not by file type
- Use index.ts files for clean exports
- Keep related files together

```
src/
├── features/
│   ├── auth/
│   │   ├── reducer.ts
│   │   └── index.ts
│   └── canvas/
├── components/
│   ├── Canvas/
│   └── Toolbar/
└── types/
```

### 2. File Naming

- Use PascalCase for components: `Canvas.tsx`
- Use camelCase for utilities: `canvasUtils.ts`
- Use kebab-case for pages: `project-dashboard.tsx` (if needed)

### 3. Export Patterns

- Use default exports for main components/reducers
- Use named exports for utilities and actions
- Re-export through index files

```typescript
// ✅ CORRECT - In reducer.ts
export const { loginStart, loginSuccess } = authSlice.actions;
export default authSlice.reducer;

// ✅ CORRECT - In index.ts
export { default as authReducer } from "./reducer";
export * from "./reducer";
```

## Code Quality Standards

### 1. Comments

- Use JSDoc-style comments for functions
- Include brief descriptions for complex logic
- Avoid obvious comments

```typescript
/**
 * Calculate distance between two points
 */
export const getDistance = (point1: Position, point2: Position): number => {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
};
```

### 2. Error Handling

- Handle errors gracefully in reducers
- Provide meaningful error messages
- Use loading states appropriately

```typescript
// ✅ CORRECT
loginFailure: (state, action: PayloadAction<string>) => {
  state.isAuthenticated = false;
  state.currentUser = null;
  state.isLoading = false;
  state.error = action.payload;
},
```

### 3. Type Safety

- Avoid `any` types
- Use proper generic constraints
- Define clear interfaces for complex objects

```typescript
// ✅ CORRECT
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// ❌ INCORRECT
interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
}
```

## Performance Standards

### 1. Bundle Size

- Use `import type` for type-only imports
- Avoid importing entire libraries when only using specific functions
- Use tree-shakable imports

```typescript
// ✅ CORRECT
import { debounce } from "lodash/debounce";

// ❌ INCORRECT
import _ from "lodash";
```

### 2. Re-renders

- Use proper dependency arrays in hooks
- Memoize expensive calculations
- Use proper React.memo when needed

## Testing Standards

### 1. Test Structure

- Test file should be adjacent to source file or in `__tests__` folder
- Use descriptive test names
- Group related tests with `describe` blocks

### 2. Redux Testing

- Test reducers with different action types
- Test initial state
- Test error conditions

## Documentation Standards

### 1. README Files

- Each feature should have clear documentation
- Include usage examples
- Document any complex business logic

### 2. Code Documentation

- Document public interfaces
- Explain complex algorithms
- Keep documentation up to date

---

## Quick Reference Checklist

Before committing code, ensure:

- [ ] All type imports use `import type`
- [ ] All strings use double quotes
- [ ] Arrow function parameters are wrapped in parentheses
- [ ] No unnecessary React imports
- [ ] Proper TypeScript interfaces defined
- [ ] Redux actions are properly typed
- [ ] Error states are handled
- [ ] Code follows project structure
- [ ] Comments explain complex logic
- [ ] No `any` types used

---

_This document should be referenced for all development work and updated as standards evolve._
