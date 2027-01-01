const mockConversations = [
    {
        id: 1,
        title: "Understanding React useEffect"
    },
    {
        id: 2,
        title: "Introduction to Machine Learning"
    },
    {
        id: 3,
        title: "EECS 281 Dynamic Programming Review"
    },
    {
        id: 4,
        title: "How to Build an AI Agent"
    },
    {
        id: 5,
        title: "Understanding RAG and Vector Databases"
    },
    {
        id: 6,
        title: "Planning My Winter Semester"
    },
    {
        id: 7,
        title: "CSS Flexbox Explained"
    },
    {
        id: 8,
        title: "Python Asynchronous Programming"
    },
    {
        id: 9,
        title: "Differences Between Fine-Tuning and Retrieval-Augmented Generation"
    },
    {
        id: 10,
        title: "Preparing for Software Engineering Interviews"
    },
    {
        id: 11,
        title: "Understanding SQL Foreign Keys"
    },
    {
        id: 12,
        title: "Long-Term Memory Management for AI Agents"
    }
];

const mockMessages = {
    1: [
        {
            id: 101,
            role: "user",
            content: "What exactly does useEffect do?"
        },
        {
            id: 102,
            role: "assistant",
            content: "useEffect allows a React component to synchronize with external systems, such as APIs, timers and browser event listeners."
        },
        {
            id: 103,
            role: "user",
            content: "When does it execute?"
        },
        {
            id: 104,
            role: "assistant",
            content: "By default, it runs after every committed render. You can control when it runs again by providing a dependency array."
        },
        {
            id: 105,
            role: "user",
            content: "Can it depend on a prop?"
        },
        {
            id: 106,
            role: "assistant",
            content: "Yes. React compares dependency values between renders regardless of whether they come from props or local state."
        },
        {
            id: 107,
            role: "user",
            content: "What happens if I provide an empty dependency array?"
        },
        {
            id: 108,
            role: "assistant",
            content: "The effect runs when the component mounts. In development, React Strict Mode may also perform an extra setup and cleanup cycle to help identify bugs."
        }
    ],

    2: [
        {
            id: 201,
            role: "user",
            content: "What is machine learning?"
        },
        {
            id: 202,
            role: "assistant",
            content: "Machine learning is a field of artificial intelligence in which computer systems learn patterns from data to make predictions or decisions."
        },
        {
            id: 203,
            role: "user",
            content: "What should I learn first?"
        },
        {
            id: 204,
            role: "assistant",
            content: "Start with Python, NumPy, linear regression and gradient descent. These concepts will provide a foundation for understanding neural networks."
        }
    ],

    3: [
        {
            id: 301,
            role: "user",
            content: "How do I approach a dynamic programming problem?"
        },
        {
            id: 302,
            role: "assistant",
            content: "There are five common steps:\n\n1. Define the state.\n2. Identify the base cases.\n3. Derive the recurrence relation.\n4. Determine the computation order.\n5. Analyze the time and space complexity."
        },
        {
            id: 303,
            role: "user",
            content: "Can you give me a classic example?"
        },
        {
            id: 304,
            role: "assistant",
            content: "Consider the 0/1 knapsack problem. Given a collection of items with different weights and values, determine the maximum value you can obtain without exceeding the capacity of your backpack."
        }
    ],

    4: [
        {
            id: 401,
            role: "user",
            content: "What is an AI agent?"
        },
        {
            id: 402,
            role: "assistant",
            content: "An AI agent is a system that uses a language model to make decisions, interact with external tools and perform actions toward a goal."
        },
        {
            id: 403,
            role: "user",
            content: "Does my note-taking application qualify as an agent?"
        },
        {
            id: 404,
            role: "assistant",
            content: "Yes. Your assistant can independently decide whether to search, create or delete notes based on a natural language request. Those tool-calling capabilities give it agentic behavior."
        }
    ],

    5: [
        {
            id: 501,
            role: "user",
            content: "How does RAG work?"
        },
        {
            id: 502,
            role: "assistant",
            content: "Retrieval-Augmented Generation combines information retrieval with language model generation.\n\nFirst, documents are divided into chunks and converted into embeddings. These embeddings are stored in a vector database.\n\nWhen a user submits a question, the system retrieves relevant chunks and provides them to the language model as additional context.\n\nThe model then uses this retrieved information to generate a response."
        },
        {
            id: 503,
            role: "user",
            content: "Why do we need ChromaDB?"
        },
        {
            id: 504,
            role: "assistant",
            content: "ChromaDB allows us to store embeddings and efficiently retrieve semantically similar documents."
        }
    ],

    6: [
        {
            id: 601,
            role: "user",
            content: "Help me organize my winter semester."
        },
        {
            id: 602,
            role: "assistant",
            content: "Let's start by identifying your courses, research commitments, project deadlines and available study hours."
        }
    ],

    7: [
        {
            id: 701,
            role: "user",
            content: "What does flex: 1 mean?"
        },
        {
            id: 702,
            role: "assistant",
            content: "It allows a flex item to grow and occupy available space along the main axis of its parent."
        },
        {
            id: 703,
            role: "user",
            content: "What about flex-shrink?"
        },
        {
            id: 704,
            role: "assistant",
            content: "flex-shrink determines how a flex item participates in shrinking when its parent has insufficient available space."
        }
    ],

    8: [
        {
            id: 801,
            role: "user",
            content: "What is the purpose of async and await in Python?"
        },
        {
            id: 802,
            role: "assistant",
            content: "They allow you to write asynchronous programs that can perform other work while waiting for operations such as network requests to complete."
        }
    ],

    9: [
        {
            id: 901,
            role: "user",
            content: "Should I use fine-tuning or RAG for my AI application?"
        },
        {
            id: 902,
            role: "assistant",
            content: "It depends on your objective.\n\nFine-tuning is useful when you want to modify a model's behavior or improve its performance on a specific task.\n\nRAG is useful when you want the model to access external information that changes frequently.\n\nFor your personal note assistant, RAG is a natural choice because users continuously create, modify and delete notes."
        }
    ],

    10: [
        {
            id: 1001,
            role: "user",
            content: "How should I prepare for software engineering interviews?"
        },
        {
            id: 1002,
            role: "assistant",
            content: "Focus on data structures, algorithms, communication skills and explaining the architectural decisions behind your personal projects."
        }
    ],

    11: [
        {
            id: 1101,
            role: "user",
            content: "What is a foreign key?"
        },
        {
            id: 1102,
            role: "assistant",
            content: "A foreign key establishes a relationship between records in different database tables. For example, conversation_id in chat_history can reference the primary key of the conversations table."
        }
    ],

    12: [
        {
            id: 1201,
            role: "user",
            content: "How do AI agents remember information across conversations?"
        },
        {
            id: 1202,
            role: "assistant",
            content: "An AI agent can maintain long-term memory through several operations:\n\n1. Extract important information from conversations.\n2. Store the information in persistent storage.\n3. Retrieve relevant memories when processing new requests.\n4. Inject those memories into the model context.\n5. Update or remove outdated information."
        },
        {
            id: 1203,
            role: "user",
            content: "Where should we store these memories?"
        },
        {
            id: 1204,
            role: "assistant",
            content: "For our project, we can use SQLite to store structured memory records and ChromaDB to support semantic retrieval."
        }
    ]
};


export async function getMockConversations() {
    return mockConversations;
}

export async function getMockMessages(id) {
    return mockMessages[id] ?? [];
}
