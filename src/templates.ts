interface ProjectTemplate {
  label: string;
  description: string;
  structure: SubTemplate[];
}

interface SubTemplate {
  name: string;
  description: string;
}

export const templates: ProjectTemplate[] = [
    {
        label: "Python",
        description: "Create a Python project",
        structure: [
            {
                name: "Basic",
                description: "A simple Python project structure",
            },
            {
                name: "Backend",
                description: "A scalable Python backend structure",
            },
            {
                name: "FastAPI",
                description: "A production-oriented FastAPI backend structure",
            },
        ],
    },

    {
        label: "Node",
        description: "Create a TS project",
        structure: [
            {
                name: "Basic",
                description: "A simple Node.js / TypeScript project structure",
            },
            {
                name: "Backend",
                description: "A scalable Node.js backend structure",
            },
            {
                name: "Express",
                description: "An Express.js backend structure",
            },
        ],
    },

    {
        label: "Rust",
        description: "Create a Rust project",
        structure: [
            {
                name: "Basic",
                description: "A simple Rust application structure",
            },
            {
                name: "CLI",
                description: "A structured Rust command-line application",
            },
            {
                name: "Backend",
                description: "A scalable Rust backend structure",
            },
        ],
    },
];