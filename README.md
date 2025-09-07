React Components Assignment
A React project featuring two reusable components: InputField and DataTable, built with TypeScript, TailwindCSS, and Storybook, with comprehensive tests and a demo application.
Overview
This project fulfills the requirements of the React Component Development Assignment by implementing two reusable UI components:

InputField: A versatile text input with customizable styles and functionality.
DataTable: A dynamic table for displaying tabular data with sorting and selection capabilities.

The components are integrated into a demo application (App.jsx) with light/dark theme support, documented using Storybook, and tested with Vitest.
Features

InputField:
Supports label, placeholder, helper text, and error messages.
States: disabled, invalid, loading.
Variants: filled, outlined, ghost.
Sizes: small, medium, large.
Features: clear button, password visibility toggle.
Responsive design with TailwindCSS.
Accessible with ARIA attributes (aria-label, aria-invalid, aria-disabled).


DataTable:
Displays tabular data with customizable columns.
Supports column sorting and row selection (single/multiple).
Handles loading and empty states.
Responsive with horizontal scrolling (overflow-x-auto).
Accessible with ARIA attributes (aria-sort, role="status").


Demo: App.jsx showcases both components with sample data and a light/dark theme toggle.
Documentation: Storybook with autodocs for all component states and variants.
Tests: 12 passing tests (7 for InputField, 5 for DataTable) using Vitest and Testing Library.
Styling: TailwindCSS with light/dark theme support (dark: classes).
Type Safety: TypeScript with proper typing (e.g., generic T for DataTable).


Install Dependencies:npm install


Run the Application:npm run dev


Open http://localhost:5173 to view the demo.


Run Storybook:npm run storybook


Open http://localhost:6006 to view component documentation.


Run Tests:npm run test


Executes 12 tests for InputField and DataTable.


Build Storybook (optional):npm run build-storybook


Generates storybook-static/ for static documentation.



Project Structure
react-components-assignment/
├── src/
│   ├── components/
│   │   ├── InputField.tsx          # InputField component
│   │   ├── DataTable.tsx           # DataTable component
│   │   ├── __tests__/
│   │   │   ├── InputField.test.tsx # Tests for InputField
│   │   │   ├── DataTable.test.tsx  # Tests for DataTable
│   ├── stories/
│   │   ├── InputField.stories.tsx  # Storybook stories for InputField
│   │   ├── DataTable.stories.tsx   # Storybook stories for DataTable
│   ├── App.jsx                     # Demo application
│   ├── index.css                  # TailwindCSS styles
│   ├── main.tsx                   # Entry point
├── .storybook/
│   ├── main.js                    # Storybook configuration
│   ├── preview.js                 # Storybook preview settings
├── public/
│   ├── vite.svg                   # Vite assets
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # TailwindCSS configuration
├── vitest.config.ts               # Vitest configuration
├── .gitignore                     # Git ignore rules
├── README.md                      # This file

Approach
The project was developed with a focus on modularity, reusability, and modern web development practices. Key aspects of the approach include:

Component Design:
InputField: Designed as a flexible input component using TypeScript for type safety. Props control styling (variants, sizes) and behavior (disabled, invalid, loading, clear button, password toggle). TailwindCSS ensures responsive, theme-aware styling. Accessibility was prioritized with ARIA attributes (e.g., aria-invalid for error states).
DataTable: Built as a generic component (<T>) to handle any data type, with props for columns, data, sorting, and selection. Sorting is implemented using useMemo for performance, and row selection uses state for dynamic updates. Responsive design uses overflow-x-auto, and accessibility includes aria-sort and role="status".


Styling: TailwindCSS was chosen for its utility-first approach, enabling rapid styling and consistent light/dark theme support via dark: classes. Global styles are applied in index.css.
Type Safety: TypeScript ensures robust typing, with InputField using explicit prop types and DataTable using generics for flexible data handling.
Testing: Vitest and React Testing Library were used to write 12 tests, covering rendering, states, interactions (e.g., sorting, selection), and accessibility. Tests are isolated and use jest-dom matchers for clarity.
Documentation: Storybook with autodocs provides interactive documentation, showcasing all component states and variants. Stories are organized for easy exploration.
Demo: App.jsx demonstrates both components with sample data, including a theme toggle to showcase light/dark mode. The demo is simple yet comprehensive, highlighting all features.
Development Process: Iterative development with frequent testing (npm run test) and Storybook previews (npm run storybook). TypeScript errors were resolved promptly (e.g., verbatimModuleSyntax, Column<User> typing). Accessibility was enhanced iteratively (e.g., adding role="status").

Dependencies

React, React DOM: Core framework.
TypeScript: Type safety.
TailwindCSS: Styling.
Lucide-React: Icons for theme toggle, loading, and sorting.
Vite: Build tool and development server.
Vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event, jsdom: Testing suite.
Storybook: Component documentation.