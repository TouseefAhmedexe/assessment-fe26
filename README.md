# FE26 - Responsive Admin Dashboard

## Task

Build a responsive admin dashboard using a selected styling approach and UI library. The dashboard must include a sidebar, top navigation bar, summary cards, a data table with search and filter, a modal form, light and dark theme support, reusable components, and proper responsive behavior across mobile, tablet, and desktop screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | UI library for building component-based interfaces |
| Vite 8 | Build tool and development server |
| Tailwind CSS 4 | Utility-first CSS framework for styling and responsive design |
| React Router DOM 7 | Client-side routing between pages |
| Lucide React | Icon library used throughout the UI |
| ESLint | Code linting to enforce consistent code quality |

## Features Implemented

- Responsive sidebar with mobile overlay and desktop static layout
- Top navigation bar with theme toggle, notifications button, and user avatar
- Dashboard page with summary stat cards and department bar chart
- Employees page with data table, search, department filter, status filter, and pagination
- Add Employee modal with full client-side form validation
- Departments page showing headcount, active count, and average salary per department
- Settings page with theme toggle
- Light and dark theme using CSS custom properties, toggled via a context
- 404 Not Found page
- Reusable components: Button, Input, Select, Badge, Avatar

## File Structure

```
touseef_ahmed_fe26_admin_dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Avatar.jsx         # Initials-based avatar with deterministic color
│   │   ├── Badge.jsx          # Status badge (Active / Inactive / On Leave)
│   │   ├── Button.jsx         # Reusable button with variant and size props
│   │   ├── Input.jsx          # Labeled input with error display and forwardRef
│   │   ├── Select.jsx         # Labeled select dropdown with error display
│   │   ├── Sidebar.jsx        # Navigation sidebar, responsive
│   │   └── TopNav.jsx         # Top header with menu toggle, theme, and user info
│   ├── context/
│   │   ├── ThemeContext.jsx   # ThemeProvider component
│   │   ├── themeContextValue.js  # createContext call (separated for Fast Refresh)
│   │   └── useTheme.js        # useTheme hook
│   ├── data/
│   │   ├── constants.js       # DEPARTMENTS, ROLES, STATUSES, NAV_LINKS, ROWS_PER_PAGE
│   │   └── employees.js       # 40 generated mock employees
│   ├── pages/
│   │   ├── AddEmployeeModal.jsx  # Modal form for adding a new employee
│   │   ├── Dashboard.jsx      # Summary cards and recent hires overview
│   │   ├── Departments.jsx    # Department cards with stats
│   │   ├── Employees.jsx      # Employee table with search, filter, pagination
│   │   ├── NotFound.jsx       # 404 page
│   │   └── Settings.jsx       # Theme preference settings
│   ├── App.jsx                # Root layout with sidebar, topnav, and routes
│   ├── index.css              # Global styles, Tailwind import, CSS custom properties
│   └── main.jsx               # React entry point with BrowserRouter and ThemeProvider
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

**3. Build for production**

```bash
npm run build
```

**4. Preview the production build**

```bash
npm run preview
```

**5. Run the linter**

```bash
npm run lint
```

## Responsive Behavior

| Screen | Sidebar | Table Columns Visible |
|---|---|---|
| Mobile (< 768px) | Hidden, opens via hamburger button | Employee name + status + actions |
| Tablet (768px–1024px) | Hidden, opens via hamburger button | + Department |
| Desktop (> 1024px) | Always visible on the left | All columns |
