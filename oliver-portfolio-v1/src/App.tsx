import React, { useMemo, useState } from "react";

// -----------------------------
// Oliver Wen — Portfolio (React SPA)
// TailwindCSS is loaded via CDN in index.html.
// Replace placeholder links/text with your real assets when ready.
// -----------------------------

// ——— Data: Journalism (from your provided links) ———
const ARTICLES = [
  {
    title: "Students lose more than $8 million to Chinese police scam",
    outlet: "Salience @ Sydney",
    date: "2023-12-19",
    url: "https://www.salienceatsydney.org/blog/2023/12/19/students-lose-more-than-8-million-to-chinese-police-scam/",
    tags: ["policy", "crime", "international students", "Australia", "Chinese diaspora"],
    summary:
      "Investigation into ‘Chinese police’ impersonation scams targeting Chinese international students, documenting cases, losses and prevention advice.",
  },
  {
    title:
      "‘We lived in a racist country from day one’: Aboriginal Council on NT curfew law",
    outlet: "Salience @ Sydney",
    date: "2024-06-07",
    url: "https://www.salienceatsydney.org/blog/2024/06/07/we-lived-in-a-racist-country-from-day-one-aboriginal-council-on-nt-curfew-law/",
    tags: ["First Nations", "policy", "youth", "Northern Territory"],
    summary:
      "Community voices on the NT youth-curfew law — government rationale, Aboriginal leaders’ critiques, and social outcomes.",
  },
  {
    title:
      "Saharawi advocates call for action on Western Sahara–Morocco conflict",
    outlet: "Salience @ Sydney",
    date: "2024-07-12",
    url: "https://www.salienceatsydney.org/blog/2024/07/12/saharawi-advocates-call-for-action-on-western-sahara-morocco-conflict/",
    tags: ["foreign affairs", "advocacy", "human rights"],
    summary:
      "Coverage of activist Mohamed Mayara’s Australian visit and calls for UN monitoring amid the Western Sahara conflict.",
  },
  {
    title: "Academic professionals slam Government’s decision on AUKUS",
    outlet: "Salience @ Sydney",
    date: "2024-09-04",
    url: "https://www.salienceatsydney.org/blog/2024/09/04/academic-professionals-slam-governments-decision-on-aukus/",
    tags: ["AUKUS", "defence", "public debate", "policy"],
    summary:
      "Experts debate purpose, costs and mandate of the updated AUKUS framework, with commentary from leading academics.",
  },
  {
    title: "USYD students demand university cut ties with Israel",
    outlet: "MegaphoneOz",
    date: "2024-05-01",
    url: "https://megaphoneoz.com/usyd-students-demand-university-cut-ties-with-israel/",
    tags: ["campus", "Middle East", "activism"],
    summary:
      "Report on USYD student meeting and pro‑Palestine motions on divestment and partnerships amid wider campus activism.",
  },
  {
    title:
      "Donald’s Inferno Review: The Great Nationalist Sentiment of ‘China’",
    outlet: "MegaphoneOz",
    date: "2025-03-01",
    url: "https://megaphoneoz.com/donalds-inferno-review-the-great-nationalist-sentiment-of-china/",
    tags: ["arts", "theatre", "reviews", "Chinese history"],
    summary:
      "Theatre review of Jon‑Claire Lee’s ‘Donald’s Inferno’ at The Concourse — an imaginative, funny take on modern Chinese history.",
  },
  {
    title:
      "Trump’s Misuse of ‘Socialism’: A political strategy built on fear and misunderstanding",
    outlet: "MegaphoneOz",
    date: "2024-10-28",
    url: "https://megaphoneoz.com/trumps-misuse-of-socialism-a-political-strategy-built-on-fear-and-misunderstanding/",
    tags: ["US politics", "opinion", "rhetoric"],
    summary:
      "Analysis of how ‘socialism’ is leveraged as a fear label in US politics and the effects on public discourse.",
  },
  {
    title: "Backlog at New Migration Tribunal",
    outlet: "MegaphoneOz",
    date: "2025-08-01",
    url: "https://megaphoneoz.com/backlog-at-new-migration-tribunal/",
    tags: ["migration", "administrative law", "process"],
    summary:
      "Explainer on the Administrative Review Tribunal’s migration backlog and what shifting rules mean for applicants.",
  },
];

// ——— Data: Gallery placeholders ———
const VIDEOS = [
  {
    title: "Community event live stream (Mandarin)",
    role: "Host · Producer · Editor",
    languages: ["EN", "中文"],
    blurb: "Multilingual live stream covering a community workshop with Q&A.",
    link: "#",
  },
  {
    title: "Short social explainer — policy 101",
    role: "Script · Edit · Graphics",
    languages: ["EN"],
    blurb: "60‑second breakdown tailored for Meta + LinkedIn vertical.",
    link: "#",
  },
];

const GRAPHICS = [
  {
    title: "Event poster — Workshop A",
    role: "Designer · Copy",
    purpose: "Event promo",
    notes: "Accessible layout, bilingual headline",
    file: "#",
  },
  {
    title: "Carousel — Campaign highlights",
    role: "Designer · Copy",
    purpose: "Impact recap",
    notes: "Alt text included for each slide",
    file: "#",
  },
];

// ——— Utilities ———
const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

// ——— UI Components ———
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700">
      {children}
    </span>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-zinc-900/60 shadow-sm hover:shadow-md transition-shadow p-5">
      {children}
    </div>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">
            {subtitle}
          </p>
        )}
        <div className="mt-6 md:mt-8">{children}</div>
      </div>
    </section>
  );
}

// ——— Main App ———
export default function App() {
  const [page, setPage] = useState<
    "home" | "journalism" | "editorial" | "marketing" | "gallery" | "contact"
  >("home");
  const [query, setQuery] = useState("");
  const [outlet, setOutlet] = useState("All");
  const [tag, setTag] = useState("All");
  const outlets = useMemo(() => ["All", ...Array.from(new Set(ARTICLES.map(a => a.outlet)))], []);
  const tags = useMemo(() => ["All", ...Array.from(new Set(ARTICLES.flatMap(a => a.tags)))], []);

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter(a => {
      const matchQuery = `${a.title} ${a.summary} ${a.outlet}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchOutlet = outlet === "All" || a.outlet === outlet;
      const matchTag = tag === "All" || a.tags.includes(tag);
      return matchQuery && matchOutlet && matchTag;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [query, outlet, tag]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-zinc-950/70 border-b border-gray-200/60 dark:border-gray-800/60">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-black/90 dark:bg-white/90" />
            <span className="font-semibold tracking-tight">Oliver Wen</span>
            <span className="hidden md:inline text-sm text-gray-500 dark:text-gray-400">
              · Journalism · Editorial · Marketing · Multimedia
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            {[
              { key: "home", label: "Home" },
              { key: "journalism", label: "Journalism" },
              { key: "editorial", label: "Editorial" },
              { key: "marketing", label: "Marketing" },
              { key: "gallery", label: "Gallery" },
              { key: "contact", label: "Contact" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setPage(item.key as any)}
                className={`px-3 py-2 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-zinc-800 ${
                  page === item.key ? "bg-gray-900 text-white dark:bg-white dark:text-black" : ""
                }`}
                aria-current={page === item.key ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="md:hidden">
            <select
              className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 p-2"
              value={page}
              onChange={(e) => setPage(e.target.value as any)}
              aria-label="Navigate"
            >
              <option value="home">Home</option>
              <option value="journalism">Journalism</option>
              <option value="editorial">Editorial</option>
              <option value="marketing">Marketing</option>
              <option value="gallery">Gallery</option>
              <option value="contact">Contact</option>
            </select>
          </div>
        </div>
      </header>

      {/* Pages */}
      {page === "home" && <Home setPage={setPage} />}
      {page === "journalism" && (
        <Journalism
          query={query}
          setQuery={setQuery}
          outlet={outlet}
          setOutlet={setOutlet}
          tag={tag}
          setTag={setTag}
          outlets={outlets}
          tags={tags}
          articles={filteredArticles}
        />
      )}
      {page === "editorial" && <Editorial />}
      {page === "marketing" && <Marketing />}
      {page === "gallery" && <Gallery />}
      {page === "contact" && <Contact />}

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-10">
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p>© {new Date().getFullYear()} Oliver Wen · Sydney, Australia</p>
            <nav className="flex gap-4">
              <a href="#" className="hover:underline">LinkedIn</a>
              <a href="#" className="hover:underline">YouTube</a>
              <a href="mailto:hello@example.com" className="hover:underline">Email</a>
              <a href="#" className="hover:underline">Download CV</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ——— Sections ———
function Home({ setPage }: { setPage: (p: any) => void }) {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
                Journalism · Editorial · Digital Marketing · Multimedia
              </h1>
              <p className="mt-5 text-base md:text-lg text-gray-600 dark:text-gray-300">
                AI‑savvy, multilingual communicator working across reporting, editing and data‑driven campaigns.
                Experienced with community organisations, higher‑ed, media, and civic programs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => setPage("journalism")}
                  className="px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-black"
                >
                  View Journalism
                </button>
                <button
                  onClick={() => setPage("marketing")}
                  className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700"
                >
                  Marketing Cases
                </button>
                <button
                  onClick={() => setPage("gallery")}
                  className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700"
                >
                  Gallery
                </button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2 text-sm text-gray-600 dark:text-gray-300">
                <li><Chip>English</Chip></li>
                <li><Chip>中文（普通话）</Chip></li>
                <li><Chip>中文（粤语）</Chip></li>
                <li><Chip>Reporting</Chip></li>
                <li><Chip>Copy‑editing</Chip></li>
                <li><Chip>Video · Graphics</Chip></li>
                <li><Chip>Live Streaming</Chip></li>
              </ul>
            </div>
            <div className="md:pl-10">
              <div className="aspect-[4/3] w-full rounded-3xl bg-gradient-to-br from-gray-200 to-gray-100 dark:from-zinc-800 dark:to-zinc-700 border border-gray-200 dark:border-gray-700 shadow-inner flex items-center justify-center text-gray-500">
                <span className="text-sm">Your portrait / hero image placeholder</span>
              </div>
              <p className="mt-3 text-xs text-gray-500 text-center">Replace with a real photo or short intro video.</p>
            </div>
          </div>

          {/* Featured tiles */}
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <Card>
              <h3 className="font-medium">Community Media & Campaigns — CASS Care</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Multilingual content, social campaigns and event promotion to grow reach and engagement.</p>
              <button onClick={() => setPage("marketing")} className="mt-4 text-sm underline">Open case</button>
            </Card>
            <Card>
              <h3 className="font-medium">Journalism — Salience & MegaphoneOz</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Reporting on policy, social issues and community stories; selected works and interviews.</p>
              <button onClick={() => setPage("journalism")} className="mt-4 text-sm underline">Read stories</button>
            </Card>
            <Card>
              <h3 className="font-medium">Editorial & Comms — Civic & Academic</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Copywriting, bilingual editing and content for civic, cultural and academic contexts.</p>
              <button onClick={() => setPage("editorial")} className="mt-4 text-sm underline">See editorial</button>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}

function Journalism({
  query,
  setQuery,
  outlet,
  setOutlet,
  tag,
  setTag,
  outlets,
  tags,
  articles,
}: any) {
  return (
    <Section
      id="journalism"
      title="Journalism — Selected Works"
      subtitle="Stories at the intersection of public interest, community and policy. Use filters to explore."
    >
      <div className="flex flex-col md:flex-row gap-3 md:items-center">
        <input
          type="search"
          placeholder="Search titles & summaries"
          className="w-full md:w-1/2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2"
          value={outlet}
          onChange={(e) => setOutlet(e.target.value)}
        >
          {outlets.map((o: string) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <select
          className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          {tags.map((t: string) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {articles.map((a: any) => (
          <Card key={a.url}>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="font-medium">{a.outlet}</span>
                <span>·</span>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </div>
              <h3 className="text-lg font-semibold leading-snug">{a.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">{a.summary}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {a.tags.map((t: string) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <div className="mt-3 flex gap-3">
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm underline"
                >
                  Read full story ↗
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Editorial() {
  return (
    <Section
      id="editorial"
      title="Editorial & Communications"
      subtitle="Editing, adaptation and comms across civic, academic and community settings."
    >
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-medium">Communications for MPs (North Sydney & Bradfield)</h3>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
            <li>Drafted news posts, event recaps and bilingual materials; liaised with Chinese‑language media.</li>
            <li>Plain‑English framing, fact‑checks, and consistent tone across channels.</li>
            <li>Impact: clearer constituent updates; improved accessibility for Chinese‑speaking audiences.</li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-medium">Reconciliation NSW — Program Comms</h3>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
            <li>Delivery and comms for civic/education initiatives with government and activists.</li>
            <li>Sensitivity reads, inclusive language, stakeholder approvals.</li>
            <li>Impact: consistent messaging across high‑visibility programs.</li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-medium">FASIC / Academic‑adjacent Editing</h3>
          <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
            <li>Editorial planning and proofreading meeting higher academic standards.</li>
            <li>Bilingual summaries and platform‑specific adaptation.</li>
            <li>Impact: professional tone and accuracy for academic/cultural audiences.</li>
          </ul>
        </Card>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <Card>
          <h4 className="font-medium">Services</h4>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Copyediting · Proofreading · Bilingual adaptation (EN ⇄ 中文) · Editorial calendars · Stakeholder sign‑off workflows · Accessibility & inclusivity checks.</p>
        </Card>
        <Card>
          <h4 className="font-medium">Tooling</h4>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Google Workspace · Adobe Suite (PR/AE/PS/ID) · AI copilots · Style guides · Version control for copy.</p>
        </Card>
      </div>
    </Section>
  );
}

function Marketing() {
  return (
    <Section
      id="marketing"
      title="Digital Marketing Cases"
      subtitle="Data‑informed campaigns with multilingual creative and community reach."
    >
      <div className="grid md:grid-cols-3 gap-6">
        <CaseCard
          org="CASS Care — Community Awareness & Events"
          context="Multiplatform social, video and event promotion to grow reach across multilingual audiences."
          objectives={["Awareness", "Event RSVPs", "Volunteer engagement"]}
          tactics={["Meta + LinkedIn", "Short‑form video", "Bilingual posts", "Community outreach", "Basic SEO"]}
          outcomes={["+[#]% engagement", "[#] sign‑ups", "[#]% video completion"]}
        />
        <CaseCard
          org="ACIC — Student Recruitment Content"
          context="Interviews with university leaders; end‑to‑end video and graphics for prospective students and parents."
          objectives={["Trust", "Qualified enquiries"]}
          tactics={["YouTube shorts", "Instagram reels", "Parent‑focused carousels"]}
          outcomes={["[#] enquiries", "[#]% CTR", "[#] avg. watch time"]}
        />
        <CaseCard
          org="Civic/Advocacy — Reconciliation NSW / MPs"
          context="Program/event comms and content distribution across channels."
          objectives={["Awareness", "Attendance", "Stakeholder clarity"]}
          tactics={["Event pages", "Press notes", "Post‑event recaps"]}
          outcomes={["[#] attendees", "[#]% social saves/shares"]}
        />
      </div>

      <Card>
        <h4 className="font-medium">Analytics Framework</h4>
        <ol className="mt-2 list-decimal pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
          <li>Define goals & hypotheses</li>
          <li>Content matrix by audience & language</li>
          <li>UTMs and platform tags (consistent naming)</li>
          <li>Weekly learnings → next iteration</li>
        </ol>
      </Card>
    </Section>
  );
}

function CaseCard({ org, context, objectives, tactics, outcomes }: { org: string; context: string; objectives: string[]; tactics: string[]; outcomes: string[] }) {
  return (
    <Card>
      <h3 className="font-medium">{org}</h3>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{context}</p>
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div>
          <h4 className="font-medium">Objectives</h4>
          <ul className="mt-1 list-disc pl-5 text-gray-700 dark:text-gray-300">
            {objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Tactics</h4>
          <ul className="mt-1 list-disc pl-5 text-gray-700 dark:text-gray-300">
            {tactics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-3">
        <h4 className="font-medium">Outcomes</h4>
        <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{outcomes.join(" · ")} <span className="text-gray-500">(replace with real metrics)</span></p>
      </div>
    </Card>
  );
}

function Gallery() {
  return (
    <Section id="gallery" title="Video & Graphic Galleries" subtitle="Visual proof — embed or thumbnail‑grid with clear credits and roles.">
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-medium">Video</h3>
          <div className="mt-3 space-y-4">
            {VIDEOS.map((v) => (
              <div key={v.title} className="border border-gray-200 dark:border-gray-700 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{v.title}</h4>
                  <a className="text-sm underline" href={v.link} target="_blank" rel="noreferrer">Open ↗</a>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{v.blurb}</p>
                <p className="text-xs text-gray-500 mt-1">Role: {v.role} · Languages: {v.languages.join(" / ")}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-medium">Graphics</h3>
          <div className="mt-3 space-y-4">
            {GRAPHICS.map((g) => (
              <div key={g.title} className="border border-gray-200 dark:border-gray-700 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{g.title}</h4>
                  <a className="text-sm underline" href={g.file} target="_blank" rel="noreferrer">View ↗</a>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Purpose: {g.purpose}</p>
                <p className="text-xs text-gray-500 mt-1">Role: {g.role} · Notes: {g.notes}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="For commissions, collaborations or speaking, drop a line.">
      <Card>
        <form className="grid gap-3 md:grid-cols-2">
          <div className="grid gap-1">
            <label htmlFor="name" className="text-sm">Name</label>
            <input id="name" className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2" placeholder="Jane Doe" />
          </div>
          <div className="grid gap-1">
            <label htmlFor="email" className="text-sm">Email</label>
            <input id="email" type="email" className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2" placeholder="name@example.com" />
          </div>
          <div className="md:col-span-2 grid gap-1">
            <label htmlFor="msg" className="text-sm">Message</label>
            <textarea id="msg" rows={5} className="rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-zinc-900/80 px-3 py-2" placeholder="What would you like to work on?" />
          </div>
          <div className="md:col-span-2 flex items-center justify-between">
            <p className="text-xs text-gray-500">Or email me directly: <a className="underline" href="mailto:hello@example.com">hello@example.com</a></p>
            <button type="button" className="px-4 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-black">Send</button>
          </div>
        </form>
      </Card>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <Card>
          <h4 className="font-medium">Based in Sydney</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Available for remote and on‑site projects across Australia.</p>
        </Card>
        <Card>
          <h4 className="font-medium">Availability</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">Freelance commissions · Short‑term contracts · Speaking/hosting.</p>
        </Card>
        <Card>
          <h4 className="font-medium">Languages</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">English · 中文（普通话/粤语）</p>
        </Card>
      </div>
    </Section>
  );
}
