# 🌌 LyraSpace

**An emotionally intelligent digital safe space that helps users experience empathy through perspective-taking.**

LyraSpace is a web-based mental health companion designed to help people express, process, and understand their emotions in a world where text-based communication often hides how we truly feel.

At the heart of LyraSpace is **Empathy Mirror™**, a novel interaction that reflects a user’s emotions through different human perspectives — teaching empathy as an experience, not just a response.

---

## 🧠 Core Features

### 🪞 Empathy Mirror™ (Signature Innovation)

Instead of only replying to emotions, LyraSpace allows users to **see their feelings through another perspective**, such as:

* **Future You**
* **Someone Who Cares About You**
* **A Peer on a Similar Path**

Each reflection follows a structured, intentional format:

1. What you expressed
2. How it’s understood from another perspective
3. A gentle reframe

This helps users articulate emotions, feel validated, and reduce emotional isolation.

---

### 💬 Lyra — Emotionally Intelligent Companion

Lyra is a warm, non-clinical AI companion that:

* Reflects emotions clearly and compassionately
* Avoids diagnoses or medical advice
* Encourages gentle self-reflection and emotional clarity
* Creates a safe, judgment-free experience

---

### 📊 Mood Insights

* Emotional tone is tracked across sessions
* Weekly mood trends are visualized using charts
* Helps users notice emotional patterns over time without medicalizing emotions

---

### 🎨 Calming, Hacker-Inspired UI

* Built with Tailwind CSS and Framer Motion
* Soothing animations and transitions
* A friendly mascot that creates a welcoming digital safe space

---

## 🛠️ Tech Stack

**Frontend**

* Next.js (App Router)
* React
* Tailwind CSS
* Framer Motion

**AI & NLP**

* Groq LLM API
* Perspective-based system prompts
* Structured emotional reflection

**Backend & Data**

* Firebase (session records, mood logs)

**Data Visualization**

* Chart.js (mood trends and insights)

---

## 🚀 Getting Started (Local Setup)

### Prerequisites

* Node.js 18+
* npm / yarn / pnpm / bun
* Firebase project credentials
* Groq API key

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/smhonds72-ux/lyra
cd lyra
```

---

### 2️⃣ Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

---

### 3️⃣ Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

GROQ_API_KEY=your_groq_api_key
```

---

### 4️⃣ Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the app.

---



## 🎯 Hackathon Tracks Alignment

* **Tech for Empathy** — Empathy Mirror™ teaches perspective-taking

---

## 🧪 Disclaimer

LyraSpace is **not a medical or therapeutic tool**.
It does not provide diagnoses or professional mental health advice.
It is designed to support emotional reflection and encourage reaching out to trusted people or professionals when needed.

---

## 🌱 What’s Next for LyraSpace

* Cultural and intergenerational empathy perspectives
* Enhanced mascot animations and interactions
* Optional peer-to-peer empathy reflections (moderated & opt-in)
* Educational use cases for teaching empathy and emotional literacy
* Voice input and output
* Connecting Peerbridge Mental Health experts to users when necessary

---

## 📄 License

MIT License

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


