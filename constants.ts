import { WeekContent, ProjectDetail } from './types';

export const WEEKLY_CURRICULUM: WeekContent[] = [
  {
    weekNumber: 1,
    title: "Foundations of Modern AI",
    duration: "7 Hours",
    objective: "Build strong conceptual clarity around AI and modern LLM-based systems.",
    topics: [
      "Evolution of Artificial Intelligence",
      "AI vs ML vs Deep Learning (Conceptual)",
      "What are Large Language Models (LLMs)?",
      "How LLMs work (Tokens, Embeddings, Transformers)",
      "Popular LLM ecosystems (Open-source vs Closed)",
      "Real-world AI use cases across industries"
    ],
    handsOn: [
      "Using an LLM via API",
      "First AI-powered text generation app"
    ]
  },
  {
    weekNumber: 2,
    title: "Prompt Engineering & LLM Optimization",
    duration: "7 Hours",
    objective: "Learn how to control and optimize LLM outputs effectively.",
    topics: [
      "Zero-shot, Few-shot, & Role prompting",
      "Chain-of-thought (conceptual)",
      "Context window and token limits",
      "Handling hallucinations",
      "Evaluation of LLM responses"
    ],
    handsOn: [
      "Build a prompt-driven AI assistant",
      "Prompt experimentation and optimization"
    ]
  },
  {
    weekNumber: 3,
    title: "Retrieval-Augmented Generation (RAG)",
    duration: "7 Hours",
    objective: "Enable AI systems to answer using external and private data.",
    topics: [
      "Why RAG is needed & Architecture overview",
      "Vector databases and embeddings (conceptual)",
      "Data ingestion and chunking strategies",
      "Similarity search",
      "RAG vs Fine-tuning",
      "Common RAG challenges and best practices"
    ],
    handsOn: [
      "Build a RAG pipeline for document retrieval",
      "Implement similarity search with Vector DBs"
    ]
  },
  {
    weekNumber: 4,
    title: "Fine-Tuning, AI Agents & Workflows",
    duration: "7 Hours",
    objective: "Move beyond static prompts to adaptive AI systems.",
    topics: [
      "What is Fine-tuning & When to use it",
      "Types of fine-tuning (Instruction tuning, LoRA)",
      "AI Agents overview",
      "Tool calling and function execution",
      "Multi-step reasoning workflows",
      "Autonomous vs semi-autonomous agents"
    ],
    handsOn: [
      "Fine-tune a model on custom data",
      "Design a multi-step agent workflow"
    ]
  },
  {
    weekNumber: 5,
    title: "Deployment, Scaling & Responsible AI",
    duration: "7 Hours",
    objective: "Prepare AI systems for real-world production use.",
    topics: [
      "AI application architecture & Backend integration",
      "Cost optimization strategies",
      "Latency and performance considerations",
      "AI safety, bias, and ethical concerns",
      "Data privacy and compliance",
      "Monitoring and evaluation of AI systems"
    ],
    handsOn: [
      "Deploy AI application to cloud",
      "Implement safety guardrails"
    ]
  }
];

export const PROJECTS: ProjectDetail[] = [
  {
    id: 1,
    title: "Intelligent Inventory Control System",
    description: "Retail and supply-chain businesses need accurate, context-aware inventory insights. You will fine-tune a language model using inventory data, product catalogs, and stock history.",
    skills: ["Fine-Tuning", "Data Processing", "Model Optimization"],
    frameworks: ["PyTorch", "Hugging Face", "Pandas", "OpenAI API"],
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2400",
    useCase: "A large retail chain struggles with unstructured inventory queries like 'Do we have enough winter coats for the Chicago branch?'. Standard SQL requires rigid queries. This system allows managers to ask natural language questions. It parses the intent, converts it into specific database lookups, and generates a summarized report suggesting restock levels based on historical sales trends.",
    highlights: [
      "Custom Dataset Creation: Generating synthetic Q&A pairs from SQL tables.",
      "Fine-Tuning Llama-3-8B on Colab using LoRA adapters.",
      "Evaluating model accuracy against golden reference SQL queries."
    ]
  },
  {
    id: 2,
    title: "AI-Driven Campaign Management System",
    description: "Marketing teams need quick insights from past campaigns. Build a RAG pipeline to retrieve campaign documents and generate actionable strategies and answers.",
    skills: ["RAG Architecture", "Vector Databases", "Document Retrieval"],
    frameworks: ["LangChain", "Pinecone", "React", "FastAPI"],
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2400",
    useCase: "Marketing strategists waste hours searching through PDFs of past campaigns to find what worked. This tool ingests PDF reports, chunks them, and stores embeddings in Pinecone. Users can query: 'What was the ROI of the Summer 2023 Influencer campaign?'. The system retrieves the exact page and summarizes the key metrics.",
    highlights: [
      "Hybrid Search: Combining keyword search with semantic vector search.",
      "Citing Sources: The UI highlights exactly which document page the answer came from.",
      "Multi-modal RAG: Handling charts and graphs inside the PDF reports."
    ]
  },
  {
    id: 3,
    title: "Smart CRM Assistant (Agentic AI)",
    description: "Customer support teams require automation. Design an autonomous agentic AI workflow to plan actions, retrieve customer context, and execute follow-up tasks.",
    skills: ["Agentic AI", "Function Calling", "Autonomous Workflows"],
    frameworks: ["LangGraph", "Docker", "PostgreSQL", "Next.js"],
    level: "Capstone",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2400",
    useCase: "Standard chatbots fail when an action is required, like 'Change my shipping address' or 'Refund my order'. This Agentic workflow uses an LLM as a reasoning engine. It checks the policy manual, queries the PostgreSQL database for order status, and calls a 'ProcessRefund' tool if the criteria are met—all autonomously while maintaining a human-like conversation.",
    highlights: [
      "State Management: Keeping track of the conversation flow using LangGraph.",
      "Tool Definition: Creating strict JSON schemas for the LLM to call API functions.",
      "Human-in-the-loop: Implementing a pause mechanism for refund approvals over $100."
    ]
  }
];