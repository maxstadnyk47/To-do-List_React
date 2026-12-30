📝 React To-Do Application (Feature-Sliced Design)

A modern, scalable task management application built with React and Vite, structured according to the Feature-Sliced Design (FSD) architectural methodology. 🔗 Live ** **[Demo](https://to-do-list-react-five-coral.vercel.app)**

✨ Key Features

• Full CRUD Functionality: Create, view, complete, and delete tasks effortlessly. • Task Filtering & Search: Quickly filter tasks and locate incomplete items with smooth auto-scrolling (useIncompleteTaskScroll). • Client-Side Routing: Dedicated task detail pages and clean navigation powered by a custom Router setup. • Data Persistence: Seamless state synchronization using React Context API, REST API (json-server / db.json5), and localStorage support. • Modular Styling: Scoped component styles built with SCSS Modules and global CSS variables.

🏗️ Architecture (Feature-Sliced Design)

The codebase is organized into strict, decoupled FSD layers to ensure maintainability and scalability:

src/ 
├── app/ # App initialization, global styles, and routing configuration 
├── pages/ # Application pages and route views 
├── widgets/ # Composite UI blocks combining features and entities 
├── features/ # User interactions and business actions (search, task mutations) 
├── entities/ # Core business entities (Todo model, TasksContext, custom hooks, TodoItem/TodoList UI) 
└── shared/ # Reusable UI kit components, helpers, and utilities

🛠️ Tech Stack

• Core: React, JavaScript (ES6+) • Architecture: Feature-Sliced Design (FSD) • State Management: React Context API & Custom Hooks (useTasks, useTasksLocalStorage) • Styling: SCSS Modules, CSS3 Variables, Normalize.css • Build & Tooling: Vite, ESLint