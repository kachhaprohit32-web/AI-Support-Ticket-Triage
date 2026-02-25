# AI-Powered Support Ticket Triage

A complete, full-stack application that intelligently analyzes, categorizes, and prioritizes customer support tickets using strictly local, heuristic-based Natural Language Processing. 

## 🚀 Setup and Docker Run Instructions

This project is completely Dockerized using `docker-compose`. Ensure you have Docker and Docker Compose installed on your system.

1. **Clone/Navigate** to the project directory:
   \`\`\`bash
   cd support-triage
   \`\`\`
2. **Build and Start** the containers:
   \`\`\`bash
   docker-compose up --build
   \`\`\`
3. **Access the Application**:
   Open your browser and navigate to \`http://localhost:3000\`.
   The backend API will be proxied via Nginx and is available at \`http://localhost:3000/api/tickets\`.

## 🏗️ Architecture and Design Notes

The system follows a classic client-server separation of concerns:

- **Frontend (React + Vite + Tailwind CSS)**: 
  A modern, responsive, and aesthetically pleasing single-page application. Handles user ticket submission, displays rich AI analysis results, and maintains a history of processed tickets. Built with Vite for rapid development and Tailwind CSS v4 for UI consistency. Behind the scenes in Docker, it's served securely via **Nginx** acting as a reverse proxy for API loops.
  
- **Backend (Node.js + Express)**: 
  Provides RESTful endpoints cleanly abstracted into Controllers and Services.
  - \`POST /api/tickets/analyze\` - Ingesses and classifies text, saving results to SQLite.
  - \`GET /api/tickets\` - Retrieves the latest ticketing history.
  
- **Database (SQLite)**: 
  A lightweight file-based database (\`database.sqlite\`) mounted via Docker volumes to persist ticket records locally without the overhead of Postgres/MySQL.

## 🧠 Approach to Classification (Local AI/NLP)

The 'AI' aspect of this tool relies strictly on locally executed, rules-based heuristic Natural Language Processing. No external LLMs (OpenAI/Claude) are queried.

Dependencies are defined in \`backend/src/config/rules.json\`:
- **Categorization**: Operates by scanning for overlapping keywords belonging to groups (Billing, Technical, Account, Feature Request). The category with the highest frequency of matched keywords wins.
- **Priority and Urgency**: Urgency signals (e.g., "ASAP", "Urgent", "Broken") are specifically caught. Zero signals result in P3. One signal results in P2. Two or more result in P1.
- **Confidence Scoring**: Starts at 0, goes up by 10 points for a category match and 5 points for urgency, capping at 100 max.

### 🔒 Custom Twist Rule (Security Override)
As mandated, the system features a **Custom Twist Rule** for security incidents.

**Rationale & Implementation**: If any message contains strings like \`"security"\`, \`"hack"\`, or \`"breach"\`, standard NLP categorization is immediately overridden. These specific keywords present a severe liability and risk to infrastructure or users. 
- The ticket is forcefully classified as **'Account'**.
- The Priority is immediately escalated to **'P0' (Critical)**.
- A **'Security Risk'** signal is appended to the metadata.
- Confidence Score is maximized to **100**.

## 🤔 Reflection: Trade-offs & Limitations

### Data Model & API Structure
- **Trade-off**: The database data model stringifies the \`signals\` array (JSON) into a standard SQLite \`TEXT\` field. 
- **Limitation**: This works well conceptually for basic persistence but queries against specific signals (e.g., "Find me all tickets with the 'asap' signal") might be slow or difficult as we have to use \`LIKE\` queries instead of relational pivot tables. 
- **Improvement**: In the future, building a \`ticket_signals\` relational table would normalize the database payload for advanced analytics.

### Classification Approach
- **Trade-off**: The pure-heuristic NLP approach guarantees 0ms latency and 100% data privacy/residency, but is rigidly confined to its vocabulary dictionary (\`rules.json\`). 
- **Limitation**: It will fail to understand context. For example, "It would be 'urgent' if I didn't have a backup" might trigger a P2/P1 classification despite the user meaning the exact opposite.
- **Improvement**: Integrating a local execution environment for a small HuggingFace model (e.g. \`Xenova/Transformers.js\` or ONNX model) could analyze true Semantic Sentiment and Intent directly in the Node.js context without giving up data privacy.

---
*Built with ❤️ for rapid, local-first support team triaging.*
