const flashcards = [
  {
    id: "react-001",
    front: "What is React?",
    options: ["A JavaScript library", "A database", "A CSS framework", "A programming language"],
    back: "A JavaScript library"
  },
  {
    id: "react-002",
    front: "What is JSX?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extension"],
    back: "JavaScript XML"
  },
  {
    id: "react-003",
    front: "Which hook manages component state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    back: "useState"
  },
  {
    id: "react-004",
    front: "How do you pass data to a child component?",
    options: ["State", "Hooks", "Props", "Context only"],
    back: "Props"
  },
  {
    id: "react-005",
    front: "What is the purpose of useEffect?",
    options: ["Manage CSS", "Synchronize with external systems", "Create components", "Update props"],
    back: "Synchronize with external systems"
  },
  {
    id: "react-006",
    front: "Which prop is used to identify list items?",
    options: ["id", "ref", "key", "index"],
    back: "key"
  },
  {
    id: "react-007",
    front: "How do you handle a click event in JSX?",
    options: ["onclick", "onClick", "click", "on-click"],
    back: "onClick"
  },
  {
    id: "react-008",
    front: "What does useRef return?",
    options: ["An array", "A function", "A mutable ref object", "A promise"],
    back: "A mutable ref object"
  },
  {
    id: "react-009",
    front: "What happens when React state changes?",
    options: ["Page reloads", "Component may re-render", "Component unmounts", "Nothing"],
    back: "Component may re-render"
  },
  {
    id: "react-010",
    front: "Which method is commonly used to render arrays in JSX?",
    options: ["forEach()", "filter()", "map()", "reduce()"],
    back: "map()"
  },
  {
    id: "react-011",
    front: "What is a Fragment used for?",
    options: ["Adding CSS", "Grouping elements without extra DOM nodes", "Managing state", "Handling events"],
    back: "Grouping elements without extra DOM nodes"
  },
  {
    id: "react-012",
    front: "What does useMemo optimize?",
    options: ["Function execution", "DOM manipulation", "Calculated values", "Network requests"],
    back: "Calculated values"
  },
  {
    id: "react-013",
    front: "What does useCallback memoize?",
    options: ["Objects", "Functions", "Components", "DOM elements"],
    back: "Functions"
  },
  {
    id: "react-014",
    front: "What is prop drilling?",
    options: ["Updating props", "Passing props through intermediate components", "Removing props", "Using default props"],
    back: "Passing props through intermediate components"
  },
  {
    id: "react-015",
    front: "Which hook is used for complex state logic?",
    options: ["useRef", "useMemo", "useReducer", "useId"],
    back: "useReducer"
  },
  {
    id: "react-016",
    front: "Can React components return multiple sibling elements?",
    options: ["Yes, using a Fragment", "No", "Only class components", "Only with arrays"],
    back: "Yes, using a Fragment"
  },
  {
    id: "react-017",
    front: "What is a controlled input?",
    options: ["An input styled with CSS", "An input controlled by React state", "An input without a value", "An input without events"],
    back: "An input controlled by React state"
  },
  {
    id: "react-018",
    front: "What does React.memo do?",
    options: ["Memoizes component rendering based on props", "Stores state", "Fetches data", "Creates a context"],
    back: "Memoizes component rendering based on props"
  },
  {
    id: "react-019",
    front: "What does the dependency array in useEffect control?",
    options: ["Component styling", "Effect re-synchronization", "State initialization", "DOM structure"],
    back: "Effect re-synchronization"
  },
  {
    id: "react-020",
    front: "Which hook provides access to Context values?",
    options: ["useRef", "useContext", "useMemo", "useReducer"],
    back: "useContext"
  },
  {
    id: "react-021",
    front: "What is lifting state up?",
    options: ["Moving state to a common parent", "Moving state to CSS", "Using localStorage", "Moving state to a child"],
    back: "Moving state to a common parent"
  },
  {
    id: "react-022",
    front: "What does the children prop contain?",
    options: ["Component state", "Nested JSX content", "CSS properties", "Event listeners"],
    back: "Nested JSX content"
  },
  {
    id: "react-023",
    front: "Which hook stores a value without triggering re-renders?",
    options: ["useState", "useEffect", "useRef", "useReducer"],
    back: "useRef"
  },
  {
    id: "react-024",
    front: "What is a custom hook?",
    options: ["A reusable function using React hooks", "A React component", "A CSS utility", "A browser API"],
    back: "A reusable function using React hooks"
  },
  {
    id: "react-025",
    front: "What does React.lazy() do?",
    options: ["Delays state updates", "Loads components on demand", "Removes components", "Caches API responses"],
    back: "Loads components on demand"
  },
  {
    id: "react-026",
    front: "Which component works with React.lazy() to show fallback UI?",
    options: ["Fragment", "StrictMode", "Suspense", "Profiler"],
    back: "Suspense"
  },
  {
    id: "react-027",
    front: "What is reconciliation?",
    options: ["Comparing UI trees to determine updates", "Compiling JSX", "Fetching APIs", "Managing CSS"],
    back: "Comparing UI trees to determine updates"
  },
  {
    id: "react-028",
    front: "What can happen when array indexes are used as keys in reordered lists?",
    options: ["Browser crashes", "State may associate with the wrong item", "All components disappear", "React disables rendering"],
    back: "State may associate with the wrong item"
  },
  {
    id: "react-029",
    front: "What does React Context help avoid?",
    options: ["Re-rendering", "Prop drilling", "Component nesting", "Event handling"],
    back: "Prop drilling"
  },
  {
    id: "react-030",
    front: "What is the purpose of useLayoutEffect?",
    options: ["Run effects after browser paint", "Synchronize before browser paint", "Manage global state", "Fetch API data"],
    back: "Synchronize before browser paint"
  },
  {
    id: "react-031",
    front: "What does createPortal() allow?",
    options: ["Rendering children into another DOM node", "Creating components dynamically", "Fetching external data", "Creating state"],
    back: "Rendering children into another DOM node"
  },
  {
    id: "react-032",
    front: "What is the purpose of an Error Boundary?",
    options: ["Handle rendering errors in descendant components", "Catch every JavaScript error", "Prevent API failures", "Validate props"],
    back: "Handle rendering errors in descendant components"
  },
  {
    id: "react-033",
    front: "What does useId() generate?",
    options: ["Random passwords", "IDs for accessibility relationships", "Database IDs", "API tokens"],
    back: "IDs for accessibility relationships"
  },
  {
    id: "react-034",
    front: "What is the purpose of useTransition()?",
    options: ["Animate elements", "Mark updates as non-urgent", "Persist state", "Replace useEffect"],
    back: "Mark updates as non-urgent"
  },
  {
    id: "react-035",
    front: "What does batching state updates mean?",
    options: ["Combining updates to reduce renders", "Combining components", "Saving state to storage", "Merging props"],
    back: "Combining updates to reduce renders"
  },
  {
    id: "react-036",
    front: "Can you call hooks conditionally?",
    options: ["Yes, always", "Only in useEffect", "No, hooks must follow the Rules of Hooks", "Only with useState"],
    back: "No, hooks must follow the Rules of Hooks"
  },
  {
    id: "react-037",
    front: "What does StrictMode help identify?",
    options: ["CSS errors", "Potential problems during development", "Network failures", "Memory leaks in the browser"],
    back: "Potential problems during development"
  },
  {
    id: "react-038",
    front: "What is the virtual DOM?",
    options: ["A browser API", "A JavaScript representation of UI", "A database", "A CSS engine"],
    back: "A JavaScript representation of UI"
  },
  {
    id: "react-039",
    front: "What does useSyncExternalStore help with?",
    options: ["Subscribing to external stores", "Managing CSS", "Creating portals", "Memoizing functions"],
    back: "Subscribing to external stores"
  },
  {
    id: "react-040",
    front: "What is hydration in React?",
    options: ["Adding interactivity to server-rendered HTML", "Clearing component state", "Fetching images", "Compiling JSX"],
    back: "Adding interactivity to server-rendered HTML"
  },
  {
    id: "react-041",
    front: "What is the purpose of useImperativeHandle?",
    options: ["Customize the value exposed through a ref", "Manage component state", "Create context", "Handle promises"],
    back: "Customize the value exposed through a ref"
  },
  {
    id: "react-042",
    front: "What does flushSync() do?",
    options: ["Forces updates to flush synchronously", "Clears all state", "Delays rendering", "Memoizes components"],
    back: "Forces updates to flush synchronously"
  },
  {
    id: "react-043",
    front: "What is a stale closure in React?",
    options: ["A component that unmounts", "A function capturing outdated values", "An outdated DOM node", "A failed API request"],
    back: "A function capturing outdated values"
  },
  {
    id: "react-044",
    front: "What happens when a component's key changes?",
    options: ["Its state is preserved", "React treats it as a different component and resets its state", "Only its CSS changes", "Nothing"],
    back: "React treats it as a different component and resets its state"
  },
  {
    id: "react-045",
    front: "What is the purpose of useDeferredValue?",
    options: ["Defer updating a value to keep urgent UI responsive", "Delay API requests permanently", "Cache component state", "Prevent all re-renders"],
    back: "Defer updating a value to keep urgent UI responsive"
  },
  {
    id: "react-046",
    front: "Can a React state setter accept a function?",
    options: ["No", "Only in class components", "Yes, as a functional updater", "Only with useReducer"],
    back: "Yes, as a functional updater"
  },
  {
    id: "react-047",
    front: "What is the purpose of useActionState?",
    options: ["Manage state associated with an Action", "Create DOM references", "Memoize values", "Manage CSS transitions"],
    back: "Manage state associated with an Action"
  },
  {
    id: "react-048",
    front: "Which React API is used to create a context?",
    options: ["createContext()", "useContext()", "createPortal()", "useReducer()"],
    back: "createContext()"
  },
  {
    id: "react-049",
    front: "What does React.StrictMode do in production builds?",
    options: ["Runs extra development checks", "Adds no extra development-only checks", "Disables hooks", "Prevents state updates"],
    back: "Adds no extra development-only checks"
  },
  {
    id: "react-050",
    front: "Why should state objects be updated immutably?",
    options: ["To help React detect changes through new references", "To convert objects into strings", "To prevent all renders", "To reduce bundle size"],
    back: "To help React detect changes through new references"
  },
  {
    id: "react-051",
    front: "What is the main purpose of React Server Components?",
    options: ["Run component logic on the server", "Replace all client-side JavaScript", "Manage browser storage", "Replace CSS"],
    back: "Run component logic on the server"
  }
];

export default flashcards;