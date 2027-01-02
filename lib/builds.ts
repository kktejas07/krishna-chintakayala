// The build archive. To add a build, put a new entry at the TOP of this list.
export type Build = {
  slug: string;
  number: number;
  name: string;
  title: string; // the engineering, in one line
  intro: string;
  color: string;
  color2: string; // second colour of the gradient
  numbers: [string, string][];
  layers: { label: string; nodes: string[] }[]; // top to bottom
  flows: { title: string; steps: [string, string][] }[];
  built: [string, string][];
  stack: [string, string][];
  skills: [string, string, string][]; // name, what it is, how it is used here
  date: string; // day it was published, YYYY-MM-DD
  topics: string[];
  repo?: string; // public code, when there is some
  code: { title: string; file: string; text: string }; // a short simplified sample, written for the page
  link?: { label: string; url: string };
};

const site = (d: string) => ({ label: d, url: `https://${d}` });

export const BUILDS: Build[] = [
  {
    slug: "wehive-visa-graph", number: 8, name: "WeHive Visa Graph", color: "#0e7c86", color2: "#123a6b",
    title: "A visa knowledge graph that plans multi-country trips",
    intro: "A deep dive into one part of WeHive. Some visa questions connect several countries, and text search alone answers them badly. So the rules are also held as a graph, and the assistant reads facts from it before it answers.",
    numbers: [["7", "kinds of entry rule"], ["29", "Schengen members, one visa"], ["5 s", "limit on a graph lookup in chat"]],
    layers: [
      { label: "Source of truth", nodes: ["Visa rules table", "Schengen list", "Territories", "Country names"] },
      { label: "Graph in memory", nodes: ["Country nodes", "Rule nodes", "Labelled edges"] },
      { label: "API", nodes: ["Trip planner", "Transit lookup", "Graph plus documents", "Admin rebuild"] },
    ],
    flows: [
      { title: "Building the graph at startup", steps: [
        ["Rules", "Each kind of entry rule becomes a node."],
        ["Countries", "Each destination gets a node and an edge from India that carries its rule."],
        ["Schengen", "Members are linked to one shared membership node."],
        ["Small states and territories", "Each points to the country whose visa gets you in."],
        ["Swap", "The finished graph replaces the old one under a lock."],
      ] },
      { title: "Planning a multi-stop trip", steps: [
        ["Sort", "Each stop is no visa before travel, Schengen, or its own visa."],
        ["Group", "All Schengen stops share one application."],
        ["Count", "Every other country adds one application."],
        ["Explain", "The plan comes back as groups and a plain sentence."],
      ] },
      { title: "Graph plus documents in chat", steps: [
        ["Spot", "Find the countries named in the question."],
        ["Read the graph", "Collect each country's rule and its links."],
        ["Retrieve", "Fetch matching passages from the vector store."],
        ["Answer", "The model gets both as context."],
        ["Time box", "Chat waits five seconds, then carries on without the graph."],
      ] },
    ],
    built: [
      ["One table, one derived graph", "The rules live in a single table. The graph is rebuilt from it at startup, and an admin can rebuild it while the API runs."],
      ["Only when it helps", "Chat consults the graph only when a question is about visas and names a place."],
      ["Failure is not fatal", "If the graph cannot be built the API still starts, and graph lookups answer that they are not ready."],
      ["Easy to inspect", "Admins can see node and edge counts and the neighbours of any country."],
      ["Bounded requests", "A trip plan takes up to 20 countries, and graph questions are rate limited."],
    ],
    stack: [["API", "FastAPI, Pydantic"], ["Graph", "NetworkX"], ["Data", "MongoDB, Qdrant"]],
    skills: [
      ["Knowledge graphs", "Storing facts as things and the links between them.", "Countries, rules and territories are nodes joined by labelled edges."],
      ["Retrieval-augmented generation", "The model answers from documents it is given.", "Graph facts and retrieved passages go into one prompt."],
      ["Data modelling", "Choosing the shape data is stored in.", "A territory is an edge to its parent country, not a copy of its rule."],
      ["Graceful degradation", "Keeping the main path working when a part fails.", "A slow or missing graph never blocks a chat reply."],
      ["Rate limiting", "Capping how often something may be tried.", "A sliding window caps graph questions per minute."],
    ],
    date: "2027-01-02", topics: ["Data and search", "AI agents"],
    code: { title: "One Schengen visa covers many stops", file: "trip_plan.py", text: "NO_VISA_FIRST = {\"visa_free\", \"on_arrival\", \"evisa_or_on_arrival\"}\n\ndef plan(stops: list[str]) -> dict:\n    free, schengen, own = [], [], []\n    for c in stops:\n        if RULES.get(c) in NO_VISA_FIRST:\n            free.append(c)\n        elif c in SCHENGEN or c in REACHED_VIA_SCHENGEN:\n            schengen.append(c)\n        else:\n            own.append(c)\n\n    groups = [{\"visa\": c, \"covers\": [c]} for c in own]\n    if schengen:  # one application covers them all\n        groups.insert(0, {\"visa\": \"Schengen\", \"covers\": schengen})\n    return {\"applications\": len(groups),\n            \"groups\": groups, \"no_visa\": free}" },
    link: site("wehive.co.in"),
  },
  {
    slug: "chitti", number: 7, name: "Chitti", color: "#ff5e1c", color2: "#d6124a",
    title: "A voice agent that operates a web page",
    intro: "Chitti listens or reads, decides what the visitor wants, and then acts on the page itself. The model never touches the page directly: it asks for a named tool, and the browser carries it out.",
    numbers: [["20", "questions per visitor per hour"], ["300", "daily cap by default"], ["45 s", "limit on a model call"]],
    layers: [
      { label: "Browser", nodes: ["Text and speech input", "Page actions", "Spoken replies"] },
      { label: "Server", nodes: ["Next.js API route", "Agent rules", "Rate limits"] },
      { label: "Model", nodes: ["Claude", "Tool calls", "Web search"] },
    ],
    flows: [{ title: "One question, start to finish", steps: [
      ["Capture", "The visitor types or speaks."],
      ["Guard", "The server checks the hourly and daily limits."],
      ["Decide", "Claude answers, searches the web or asks for a page tool."],
      ["Recover", "If search returns nothing usable, the question is asked again without it."],
      ["Act", "The browser scrolls, highlights or drafts a message, and shows sources."],
    ] }],
    built: [
      ["A fixed set of tools", "The model can only do what a tool allows, such as opening a section or drafting a message for the visitor to send."],
      ["Paused turns are resumed", "A long web search can pause a reply, so the server continues it before answering."],
      ["Cost control", "Per-visitor and daily limits keep the bill predictable, and search can be switched off."],
    ],
    stack: [["Frontend", "Web Speech API, three.js"], ["Server", "Next.js, TypeScript"], ["AI", "Claude"], ["Hosting", "Dokploy"]],
    skills: [
      ["LLM tool calling", "The model returns a structured request instead of only text.", "Each page action is a tool with a typed input."],
      ["Speech interfaces", "Turning voice into text and text into voice.", "Visitors can talk to the page and hear it answer."],
      ["API design", "Deciding what a server accepts and returns.", "One route returns text, sources and actions together."],
    ],
    date: "2027-01-01", topics: ["AI agents", "Consumer apps"], repo: "https://github.com/kktejas07/krishna-chintakayala",
    code: { title: "A page action as a tool", file: "route.ts", text: "const TOOLS = [{\n  name: \"show_section\",\n  description: \"Scroll the page to a section.\",\n  input_schema: {\n    type: \"object\",\n    properties: { section: { type: \"string\" } },\n    required: [\"section\"],\n  },\n}];\n\n// Nothing usable came back with search on,\n// so ask once more without it.\nif (!answered() && search) {\n  search = false;\n  continue;\n}" },
    link: { label: "Talk to Chitti", url: "/" },
  },
  {
    slug: "tap-tap", number: 6, name: "Tap Tap", color: "#0f8a5f", color2: "#0a5c7a",
    title: "Payments on a phone: card tap and UPI",
    intro: "Money code has to be right when networks fail, requests repeat and providers send late events. The design rests on three things: a state machine, a double-entry ledger and idempotent requests.",
    numbers: [["8", "payment states"], ["3", "ledger accounts"], ["72 h", "of webhook retries"]],
    layers: [
      { label: "App", nodes: ["Expo and React Native", "Stripe Terminal SDK"] },
      { label: "API", nodes: ["FastAPI", "State machine", "Double-entry ledger", "Webhook sender", "Rate limiter"] },
      { label: "Data and providers", nodes: ["PostgreSQL", "Stripe", "Razorpay"] },
    ],
    flows: [
      { title: "A payment, step by step", steps: [
        ["Create", "The app sends an amount with an idempotency key."],
        ["Wait for the customer", "Card tap or UPI QR scan."],
        ["Verify", "Only a verified provider event can mark money as captured."],
        ["Post to the ledger", "Debits and credits must net to zero."],
        ["Notify", "A signed webhook goes to the merchant's system."],
      ] },
    ],
    built: [
      ["States only move forward", "A declined or cancelled payment cannot quietly become paid. A late capture is treated as its own case."],
      ["Retries are safe", "The same key returns the same payment. The same key with different details is rejected."],
      ["Append-only history", "Every payment change is recorded as an event."],
      ["Webhooks that survive outages", "Deliveries are queued with the transaction, signed with HMAC-SHA256 and retried with backoff."],
      ["An agent that only advises", "A review agent applies fixed rules to shop accounts. A person approves or rejects, and no names or account numbers are sent to the model."],
    ],
    stack: [["Mobile and web", "Expo, React Native, Expo Router"], ["API", "FastAPI, SQLAlchemy"], ["Database", "PostgreSQL, Alembic"], ["Payments", "Stripe Terminal, Razorpay"], ["Deploy", "Docker, nginx, Dokploy"]],
    skills: [
      ["Idempotency", "Making a repeated request harmless.", "Every payment request carries a key that is checked before anything is created."],
      ["State machines", "A fixed list of states and the moves allowed between them.", "Eight payment states with explicit transitions."],
      ["Double-entry ledger", "Each movement is recorded twice, so books always balance.", "Captures and refunds post matching debits and credits."],
      ["Webhooks", "One system telling another that something happened.", "Incoming events are verified and outgoing ones signed."],
      ["Rate limiting", "Capping how often something may be tried.", "A sliding window protects sign-in codes and PINs."],
    ],
    date: "2027-01-01", topics: ["Payments", "Consumer apps"], repo: "https://github.com/kktejas07/taptap",
    code: { title: "States only move forward", file: "states.py", text: "TRANSITIONS = {\n    CREATED: {REQUIRES_ACTION, AUTHORIZED,\n              CAPTURED, DECLINED, CANCELLED},\n    REQUIRES_ACTION: {AUTHORIZED, CAPTURED,\n                      DECLINED, CANCELLED},\n    AUTHORIZED: {CAPTURED, DECLINED, CANCELLED},\n    CAPTURED: {PARTIALLY_REFUNDED, REFUNDED},\n    DECLINED: set(),\n    CANCELLED: set(),\n    REFUNDED: set(),\n}\n\ndef can_transition(current: str, new: str) -> bool:\n    return new in TRANSITIONS.get(current, set())" },
  },
  {
    slug: "studentalumni", number: 5, name: "StudentAlumni.ai", color: "#6b3fd4", color2: "#2a1a8f",
    title: "One product on web and mobile, with semantic search and scheduled agents",
    intro: "A large campus platform: shared clients for web and mobile, search by meaning across people, jobs and events, and agents that run on a schedule without running twice.",
    numbers: [["6", "kinds of content indexed"], ["1", "worker holds the scheduler at a time"], ["2", "clients from one codebase"]],
    layers: [
      { label: "Clients", nodes: ["Web", "Mobile (Expo)"] },
      { label: "API", nodes: ["FastAPI workers", "WebSocket hub", "Leader-elected scheduler", "Agents"] },
      { label: "Data", nodes: ["MongoDB", "Qdrant vector index"] },
    ],
    flows: [
      { title: "Semantic search", steps: [
        ["Index", "Jobs, events, courses, alumni, mentors and documents are embedded."],
        ["Search", "The question is matched by meaning in Qdrant."],
        ["Filter", "Results are narrowed by content type and the user's role."],
        ["Fall back", "Keyword matching answers if the vector store is unavailable."],
      ] },
      { title: "Background jobs on several workers", steps: [
        ["Ask for the lease", "Each worker tries to take a short lease in MongoDB."],
        ["One leader runs", "Only the holder starts the schedulers."],
        ["Take over", "If it stops, the lease expires and another worker continues."],
      ] },
    ],
    built: [
      ["No duplicate sends", "Leader election stops newsletters and agent loops running once per worker."],
      ["Live visitor view", "A WebSocket hub streams activity to admins, with polling as the fallback."],
      ["Deployment", "Non-root containers behind Traefik, with health checks."],
    ],
    stack: [["Clients", "Expo, React Native, NativeWind, Zustand"], ["API", "FastAPI, APScheduler, WebSockets"], ["Data", "MongoDB, Qdrant"], ["AI", "FastEmbed, LiteLLM"], ["Deploy", "Docker, nginx, Traefik"]],
    skills: [
      ["Vector search", "Finding text by meaning instead of exact words.", "Campus content is embedded with a BGE model and stored in Qdrant."],
      ["Distributed scheduling", "Making timed jobs run once across many processes.", "A lease in the database elects one leader."],
      ["Real-time updates", "Pushing data to the screen as it changes.", "Admin dashboards receive events over WebSockets."],
      ["Cross-platform UI", "One codebase for browser and phone.", "Expo builds both from the same screens."],
    ],
    date: "2027-01-01", topics: ["Consumer apps", "Data and search"],
    code: { title: "One worker leads the schedulers", file: "leader.py", text: "async def try_lead(db, me: str, ttl: int = 30) -> bool:\n    now = utcnow()\n    try:\n        lease = await db.leases.find_one_and_update(\n            {\"_id\": \"scheduler\",\n             \"$or\": [{\"holder\": me},\n                     {\"expires\": {\"$lt\": now}}]},\n            {\"$set\": {\"holder\": me,\n                      \"expires\": now + seconds(ttl)}},\n            upsert=True, return_document=True,\n        )\n    except DuplicateKeyError:\n        return False  # another worker holds it\n    return lease[\"holder\"] == me" },
    link: site("studentalumni.ai"),
  },
  {
    slug: "wehive", number: 4, name: "WeHive", color: "#b4231f", color2: "#5c0a2e",
    title: "A self-correcting RAG loop and a visa knowledge graph",
    intro: "A wrong visa answer is costly, so the assistant checks what it retrieved before it answers, and uses a graph for questions that connect several countries.",
    numbers: [["30", "candidates per collection"], ["5", "kept after reranking"], ["3", "rewrites at most"]],
    layers: [
      { label: "Clients", nodes: ["React web", "Expo app"] },
      { label: "Orchestration", nodes: ["FastAPI", "LangGraph", "Reranker", "Student memory"] },
      { label: "Knowledge", nodes: ["Qdrant hybrid search", "Visa graph", "MongoDB"] },
    ],
    flows: [{ title: "The retrieval loop", steps: [
      ["Remember", "Load what is known about this student."],
      ["Retrieve", "Hybrid search across the collections that match the intent."],
      ["Fuse and rerank", "Merge the lists and keep the best five."],
      ["Grade", "A model judges whether the results can answer the question."],
      ["Rewrite", "If not, rephrase and search again, up to three times."],
      ["Answer", "Reply from the retrieved text only, with numbered citations."],
    ] }],
    built: [
      ["A graph of visa rules", "Countries, requirements and territories form a directed graph, used for Schengen access, transit and multi-stop trips."],
      ["Private documents stay private", "A student's own uploads are searched with a filter on their user ID."],
      ["Quality is measured", "Retrieval answers are evaluated with RAGAS."],
      ["Checks on every change", "CI runs backend unit tests, type checks, lint and end-to-end tests."],
    ],
    stack: [["Clients", "React, Tailwind, Expo"], ["API", "FastAPI, MongoDB"], ["AI", "LangGraph, Ollama, Qdrant"], ["Graph", "NetworkX"], ["Testing", "Pytest, Jest, Playwright, Maestro"]],
    skills: [
      ["Retrieval-augmented generation", "The model answers from documents it is given.", "Answers are limited to retrieved text and cite it."],
      ["LangGraph", "Building an agent as a graph of steps with conditions.", "Grade and rewrite form a bounded loop."],
      ["Rank fusion and reranking", "Combining several result lists, then re-scoring the top ones.", "Thirty candidates per collection become five."],
      ["Knowledge graphs", "Storing facts as things and the links between them.", "Visa rules are walked to plan multi-country trips."],
    ],
    date: "2027-01-01", topics: ["AI agents", "Data and search"],
    code: { title: "Grade, then answer or retry", file: "rag_loop.py", text: "MAX_RETRIES = 3\n\ndef route_after_grade(state) -> str:\n    if state[\"retrieval_quality\"] == \"good\":\n        return \"generate\"\n    if state[\"retry_count\"] >= MAX_RETRIES:\n        return \"generate\"\n    return \"reformulate\"\n\ngraph.add_edge(\"retrieve\", \"grade\")\ngraph.add_conditional_edges(\"grade\", route_after_grade)\ngraph.add_edge(\"reformulate\", \"retrieve\")\ngraph.add_edge(\"generate\", END)" },
    link: site("wehive.co.in"),
  },
  {
    slug: "codespectra", number: 3, name: "CodeSpectra", color: "#0b6fa4", color2: "#121a66",
    title: "Running untrusted code, and searching only what you may see",
    intro: "An assessment platform runs code written by strangers and holds data for many organisations. Both need hard boundaries: an isolated runner, and access rules built into every search.",
    numbers: [["40+", "languages in the runner"], ["3", "ways to run vector search"], ["0", "internet routes from the sandbox"]],
    layers: [
      { label: "Browser", nodes: ["Monaco editor", "Proctoring camera", "Fullscreen guard"] },
      { label: "Application", nodes: ["Next.js", "FastAPI", "LangGraph agents"] },
      { label: "Isolated and stored", nodes: ["Piston sandbox", "MongoDB", "pgvector"] },
    ],
    flows: [{ title: "Hybrid search with access control", steps: [
      ["Scope", "Build the access filter for this caller first."],
      ["Vector search", "pgvector, Atlas or an in-process fallback."],
      ["Keyword search", "Run alongside, with the same filter."],
      ["Fuse", "Reciprocal rank fusion merges the two lists."],
      ["Rerank", "An optional cross-encoder orders the best results."],
    ] }],
    built: [
      ["Sandboxed execution", "Submitted code runs in a Piston container on an internal network with no route out."],
      ["Access rules inside the query", "Nothing outside the caller's scope is ever read, and an unknown caller matches nothing."],
      ["Model-safe vectors", "Only vectors from the same embedding model are compared, with one table per model."],
      ["Integrity checks", "Face, gaze and screen monitoring during assessments."],
    ],
    stack: [["Frontend", "Next.js, React, TypeScript, Tailwind"], ["Backend", "FastAPI"], ["Data", "MongoDB, PostgreSQL, pgvector, Redis"], ["AI", "Claude, Gemini, GPT, LangGraph"], ["Runtime", "Docker Compose, Piston"]],
    skills: [
      ["Code sandboxing", "Running code so it cannot harm anything else.", "A separate container on a network with no internet."],
      ["pgvector and HNSW", "Vector search inside Postgres with a fast index.", "Filters apply during the index scan, so small tenants still get full results."],
      ["Multi-tenancy", "Many organisations on one system, each seeing only its own data.", "Every search carries a tenant filter."],
      ["Network isolation", "Deciding which containers may talk to which.", "The runner is reachable only from the application."],
    ],
    date: "2027-01-01", topics: ["Developer tools", "Security"],
    code: { title: "Access rules inside the query", file: "acl.ts", text: "// A filter no document can satisfy.\nconst MATCH_NOTHING = { tenant_key: { $in: [] } };\n\nexport function aclFilter(caller?: Caller) {\n  if (!caller?.userId) return MATCH_NOTHING;\n  if (caller.role === \"superadmin\") return {};\n  if (!caller.tenantId) return MATCH_NOTHING;\n  return {\n    $or: [\n      { tenant_key: caller.tenantId },\n      { tenant_key: PLATFORM, visibility: \"public\" },\n    ],\n  };\n}" },
    link: site("codespectra.ai"),
  },
  {
    slug: "applylane", number: 2, name: "ApplyLane", color: "#9a5b00", color2: "#5a2a00",
    title: "An agent loop with a human approval queue",
    intro: "Agents prepare the work and people decide. Each run is bounded, checks its own answer and leaves a record of what it did and what it cost.",
    numbers: [["10", "steps at most per run"], ["8", "model profiles"], ["2", "retrieval paths"]],
    layers: [
      { label: "Clients", nodes: ["React web", "Expo app"] },
      { label: "Agents", nodes: ["Runtime", "Tools", "Model router", "Approval queue"] },
      { label: "Data", nodes: ["MongoDB", "Vector index", "Run records"] },
    ],
    flows: [{ title: "One agent run", steps: [
      ["Pick a model", "A profile chooses speed, cost or depth."],
      ["Think", "The model produces an answer or asks for tools."],
      ["Use tools", "Results are fed back into the next step."],
      ["Critique", "With no tool to call, the agent checks its own output."],
      ["Record", "Steps, tokens, duration and cost are saved."],
      ["Review", "Prepared applications wait in a queue for a person."],
    ] }],
    built: [
      ["Bounded runs", "A step limit stops an agent looping forever."],
      ["Retrieval with a fallback", "Atlas vector search first, cosine similarity in Python second, with metrics on which was used."],
      ["Local-first embeddings", "A local model is used first, with a hosted one as the fallback."],
    ],
    stack: [["Clients", "React, React Query, Expo"], ["API", "FastAPI"], ["Data", "MongoDB, Atlas Vector Search"], ["AI", "Claude, Ollama, LiteLLM"]],
    skills: [
      ["Agent runtimes", "The loop that lets a model work in steps.", "Tool calls, self-critique and a hard step limit."],
      ["Model routing", "Using a different model for a different job.", "Cheap profiles for triage, deeper ones for reasoning."],
      ["Observability", "Being able to see what the system did.", "Each run is stored with its cost and duration."],
      ["Human in the loop", "A person approves before it counts.", "Applications move from queued to approved."],
    ],
    date: "2027-01-01", topics: ["AI agents"],
    code: { title: "A bounded agent loop", file: "agent_runtime.py", text: "for step in range(self.max_iterations):\n    output = await self.call_model(prompt)\n    calls = self.extract_tool_calls(output)\n\n    if calls:\n        results = await self.run_tools(calls)\n        prompt = refine(output, results)\n    else:\n        prompt = critique(output)\n\n    self.steps.append(trace(step, output))\n    if \"FINAL_OUTPUT:\" in output:\n        break" },
  },
  {
    slug: "hyra", number: 1, name: "Hyra", color: "#2034dc", color2: "#5a12b8",
    title: "A multi-tenant HR platform with AI agents",
    intro: "The largest build: one API serving many companies, a single gateway for every AI operation, and a knowledge pipeline over each company's own documents.",
    numbers: [["~2,000", "REST endpoints"], ["15", "middleware layers"], ["800", "tokens per document chunk"]],
    layers: [
      { label: "Clients", nodes: ["React web", "Expo app"] },
      { label: "Edge of the API", nodes: ["Request IDs", "Security headers", "Auth", "Rate limits", "Metrics"] },
      { label: "Application", nodes: ["FastAPI domain modules", "AI gateway", "Agent event bus", "Webhooks"] },
      { label: "Data and jobs", nodes: ["MongoDB", "Vector search", "Job queue"] },
    ],
    flows: [
      { title: "The AI gateway", steps: [
        ["Classify", "Work out what is being asked."],
        ["Retrieve", "Fetch the company's relevant data."],
        ["Reason", "The chosen agent works on it."],
        ["Confirm", "A person confirms before an action."],
        ["Act and verify", "Carry it out, then check the result."],
        ["Respond", "Return the answer."],
      ] },
      { title: "Document search pipeline", steps: [
        ["Version", "A new upload archives the old version."],
        ["Chunk", "800 tokens with a 100-token overlap."],
        ["Embed", "Each chunk gets a vector."],
        ["Search", "Vector and keyword results are merged."],
        ["Rerank", "The best passages come back with their sources."],
      ] },
    ],
    built: [
      ["One door for AI", "Agents and tools sit behind one gateway with role-based access."],
      ["Agents that talk to each other", "A publish and subscribe bus with a shared scratchpad passes context between agents."],
      ["Jobs that are not lost", "A database-backed queue claims jobs atomically and retries with exponential backoff."],
      ["Per-company webhooks", "Each subscription is signed with its own secret."],
    ],
    stack: [["Clients", "React, Tailwind, Expo"], ["API", "FastAPI, Pydantic, WebSockets"], ["Data", "MongoDB, Atlas Vector Search, Neo4j"], ["AI", "Claude, GPT, Gemini, MCP"], ["Operations", "Prometheus, Langfuse, PostHog"]],
    skills: [
      ["API architecture", "Keeping a very large API organised.", "Feature modules behind one shared middleware stack."],
      ["Agent orchestration", "Deciding which agent does what, with which tools.", "A gateway classifies, routes and enforces roles."],
      ["MCP", "A standard way to give models tools.", "Native and external tools are called through one interface."],
      ["Hybrid search", "Meaning and keywords together.", "Used over versioned company documents."],
      ["Background processing", "Doing slow work outside the request.", "Queued jobs with retries and failure records."],
    ],
    date: "2027-01-01", topics: ["AI agents", "Business software"],
    code: { title: "Claim a job once, retry with backoff", file: "job_queue.py", text: "job = await db.jobs.find_one_and_update(\n    {\"status\": \"queued\", \"run_after\": {\"$lte\": now()}},\n    {\"$set\": {\"status\": \"running\"},\n     \"$inc\": {\"attempts\": 1}},\n    sort=[(\"run_after\", 1)],\n)\n\ntry:\n    await handlers[job[\"type\"]](job[\"payload\"])\n    await mark(job, \"done\")\nexcept Exception:\n    delay = min(300, 2 ** job[\"attempts\"] * 5)\n    await requeue(job, after=seconds(delay))" },
    link: site("hyra.org.in"),
  },
];

export const day = (b: Build) => String(b.number).padStart(2, "0");
export const tools = (b: Build) => b.stack.flatMap(([, items]) => items.split(", "));
export const fmtDate = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** Counts how many builds carry each value, most common first. */
export function tally(pick: (b: Build) => string[]) {
  const m = new Map<string, number>();
  for (const b of BUILDS) for (const v of new Set(pick(b))) m.set(v, (m.get(v) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
