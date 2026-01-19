# RFP-AI — AI-Assisted Request for Proposal Management System

RFP-AI is a full-stack application that helps organizations create, parse, manage, and evaluate Requests for Proposals (RFPs) using AI.
Users can submit unstructured procurement requirements, automatically convert them into structured RFPs using an LLM (LLaMA via Ollama), invite vendors, and manage proposals in a single workflow.

---

## 1. Project Setup

### 1.a Prerequisites

Ensure the following are installed on your system:

* **Node.js**: v18+
* **npm**: v9+
* **MongoDB**: Local instance or MongoDB Atlas
* **Ollama** (for AI parsing)
* **Git**

Optional (for email features):

* SMTP credentials (Gmail / SendGrid / Mailgun)

---

### 1.b Installation Steps

#### Clone the repository

```bash
git clone <repository-url>
cd RFP-AI
```

---

#### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/rfp_ai
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
```

Start backend:

```bash
node server.js
```

Expected output:

```
MongoDB connected
Server running on port 5001
```

---

#### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3001
```

---

### 1.c Email Configuration (Optional)

Email support can be added for vendor notifications.

Environment variables example:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

(Current implementation assumes email support but does not enforce it.)

---

### 1.d Running Everything Locally

1. Start MongoDB
2. Start Ollama

   ```bash
   ollama serve
   ollama pull llama3
   ```
3. Start backend (`localhost:5001`)
4. Start frontend (`localhost:3001`)

---

### 1.e Seed Data / Initial Scripts

No mandatory seed scripts.
You can manually create:

* Vendors via API
* RFPs via UI or API

---

## 2. Tech Stack

### Frontend

* React
* JavaScript (ES6+)
* Fetch API
* Basic CSS

### Backend

* Node.js
* Express.js
* Mongoose (MongoDB ODM)

### Database

* MongoDB

### AI Provider

* **LLaMA 3 via Ollama (Local LLM)**

### Email (Optional)

* SMTP (configurable)

### Key Libraries

* axios
* dotenv
* mongoose
* express

---

## 3. API Documentation

### 3.1 Create RFP (AI-Parsed)

**POST** `/api/rfps`

#### Request Body

```json
{
  "rawText": "We need 20 laptops with 16GB RAM and 15 monitors 27 inch. Budget is 50000. Delivery in 30 days."
}
```

#### Success Response (201)

```json
{
  "_id": "696becb76fde6c1072074715",
  "rawText": "...",
  "structuredData": {
    "items": [
      { "name": "Laptops", "quantity": 20, "specs": "16GB RAM" },
      { "name": "Monitors", "quantity": 15, "specs": "27 inch" }
    ],
    "budget": 50000
  },
  "status": "DRAFT"
}
```

#### Error Response (400/500)

```json
{ "message": "rawText is required" }
```

---

### 3.2 List All RFPs

**GET** `/api/rfps`

---

### 3.3 Add Vendors to RFP

**POST** `/api/rfps/:rfpId/vendors`

```json
{
  "vendorIds": ["<vendorId1>", "<vendorId2>"]
}
```

---

### 3.4 Submit Vendor Proposal

**POST** `/api/proposals/:rfpId`

```json
{
  "vendorId": "<vendorId>",
  "price": 48000,
  "deliveryDays": 28,
  "warranty": "1 year"
}
```

---

## 4. Decisions & Assumptions

### 4.a Key Design Decisions

* **AI Parsing at Creation Time**
  RFPs are parsed immediately on creation to keep structured data immutable.

* **Local LLM (Ollama + LLaMA)**
  Chosen over OpenAI for:

  * Zero API cost
  * Offline capability
  * Privacy

* **Flexible Schema Design**

  * `structuredData` stored as JSON for extensibility
  * Easy to add scoring, compliance, or comparison later

* **Separation of Concerns**

  * AI logic isolated in `aiService.js`
  * Controllers kept thin

---

### 4.b Assumptions

* RFP text is written in reasonably clear English
* AI output is validated and sanitized before DB storage
* Vendor scoring is manual (future scope)
* Email notifications are optional

---

## 5. AI Tools Usage

### 5.a AI Tools Used

* **Ollama (LLaMA 3)** — real-time RFP parsing

---

### 5.b What AI Helped With

* Designing backend API flows
* Debugging AI parsing errors
* JSON schema consistency
* Prompt engineering for structured output
* Frontend–backend integration issues

---

### 5.c Notable Prompt Approach

LLM was instructed to:

* Output **strict JSON only**
* Avoid markdown
* Use predictable keys (`items`, `budget`, `timeline`)

Example prompt strategy:

> “Extract procurement items, quantities, specs, budget, and timeline as valid JSON only.”

---

### 5.d Learnings

* LLM output must always be validated
* Local LLMs are production-viable for parsing tasks
* Strict JSON enforcement is critical
* Aligning frontend and backend contracts early saves time

---

## Future Improvements

* Vendor scoring & ranking
* Proposal comparison dashboard
* Email notifications
* Authentication & roles
* PDF export of RFPs

---
