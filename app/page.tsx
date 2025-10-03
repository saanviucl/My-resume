'use client'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, Phone, Linkedin, Download, MapPin,
  Briefcase, GraduationCap, FolderGit2, Award, Wrench
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Section = ({ id, icon: Icon, title, children }: any) => (
  <section id={id} className="scroll-mt-24">
    <div className="flex items-center gap-2 mb-4">
      <Icon className="h-5 w-5" />
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    </div>
    {children}
  </section>
)

const Badge = ({ children }: any) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
    {children}
  </span>
)

const KPI = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-xl border p-4 text-center">
    <div className="text-2xl font-bold leading-none">{value}</div>
    <div className="text-xs text-muted-foreground mt-1">{label}</div>
  </div>
)

export default function Page() {
  const skills = useMemo(
    () => ({
      languages: ['Python', 'Java', 'C/C++', 'Haskell', 'Dart', 'SQL (Postgres)', 'HTML'],
      frameworks: ['Flutter', 'FastAPI', 'Flask', 'Streamlit', 'JUnit', 'Docker', 'Firebase', 'REST APIs'],
      libraries: ['pandas', 'NumPy', 'SciPy', 'Matplotlib', 'scikit-learn', 'XGBoost', 'TensorFlow'],
      tools: ['Git', 'Docker Compose', 'TravisCI', 'Google Cloud Platform', 'VS Code', 'PyCharm', 'IntelliJ', 'Arduino IDE'],
    }),
    []
  )

  const contact = {
    name: 'Saanvi Kanodia',
    phone: '+44 7887 229244',
    email: 'saanvikanodiaofficial@gmail.com',
    location: 'London, United Kingdom',
    linkedin: 'https://www.linkedin.com/in/saanvikanodia',
    resumeUrl: '/tech-cv-final-2.pdf',
  }

  const exp = [
    {
      role: 'Technology Intern',
      company: 'Paytm',
      date: 'Jul 2025 – Aug 2025',
      bullets: [
        'Built India’s 2nd-ever H3 geospatial intelligence system (~50M+ UPI txns) to rank areas by strategic importance.',
        'Engineered an AI merchant-segmentation engine improving targeting efficiency by 15% and unlocking ~$500M revenue potential.',
        'Automated legacy ops into microservices (days → minutes), boosting agent earnings 10%, reducing churn 5%, increasing ROI 5%.',
        'Developed high-performance algorithms across 100M+ financial records; ML-driven resource allocation raised efficiency by 11%.',
      ],
    },
    {
      role: 'Data Science Intern',
      company: 'Epack Durable',
      date: 'May 2024 – Aug 2024',
      bullets: [
        'Deployed multivariate LSTM for SKU-level demand forecasting, improving inventory turnover by 15%.',
        'Built a reinforcement-learning agent for reorder policies balancing holding vs stockout costs.',
        'Designed hybrid Bayesian–EOQ model integrating IoT sensor data for adaptive planning under volatility.',
        'Automated batch pipelines for sensor data → anomaly detection and predictive maintenance scheduling.',
      ],
    },
    {
      role: 'Research Intern',
      company: 'Quick isCool',
      date: 'Jun 2023 – Sep 2023',
      bullets: [
        'Developed interpretable ML teaching modules in Python (regression, trees, forests, Naive Bayes, GPs).',
        'Built interactive notebooks & visualizations for 50+ interns on feature engineering and model evaluation.',
        'Designed auto-graded exercises with synthetic datasets, cutting grading workload by 60%.',
      ],
    },
    {
      role: 'Investment Banking Intern',
      company: 'SUPROS',
      date: 'May 2021 – Jun 2021',
      bullets: [
        'Supported strategic & financial due diligence for Britannia’s $1M acquisition of Kenafric biscuits; contributed to negotiations.',
      ],
    },
  ]

  const projects = [
    {
      name: 'Sealed-Bid Auction Engine',
      stack: ['Python', 'FastAPI', 'XGBoost', 'Streamlit', 'Docker'],
      date: 'Aug 2025',
      bullets: [
        'Cryptographic commitments (SHA-256) for bid confidentiality; pathway to HE & TEE.',
        'Monotone GB + isotonic calibration for risk scoring using microstructure features.',
        'Vickrey & k-unit clearance; audit-ready case files and charts.',
      ],
    },
    {
      name: 'Portfolio Risk Dashboard',
      stack: ['Python', 'Streamlit', 'pandas/NumPy/SciPy', 'scikit-learn', 'yfinance', 'AlphaVantage', 'Docker'],
      date: 'Jul 2025',
      bullets: [
        'Automated VaR/CVaR, drawdown, beta, Sharpe with caching and Ledoit–Wolf shrinkage.',
        'Dynamic risk budgeting and regime-aware What-If simulator.',
      ],
    },
    {
      name: 'Tetris AI Autoplayer',
      stack: ['Python', 'Heuristic Search', 'Genetic Algorithms'],
      date: 'Nov 2024',
      bullets: [
        'Beam search with pruning & transposition hashing (thousands of states per move in ms).',
        'GA with tournament selection & adaptive mutation → near-perfect gameplay.',
      ],
    },
    {
      name: 'EMG Prosthetic Leg',
      stack: ['Python', 'Arduino', 'Signal Processing', 'Bioinformatics'],
      date: 'Jun 2023 – Jul 2023',
      bullets: [
        'EMG pipeline (adaptive Butterworth + notch) + PCA + Random Forests → 98% multi-muscle accuracy.',
        'DMA-optimized firmware, double-buffered I/O → <50 ms end-to-end response.',
      ],
    },
    {
      name: 'Swasthya Camps (Healthcare Accessibility App)',
      stack: ['Dart', 'Flutter', 'Firebase', 'REST APIs'],
      date: 'Oct 2022 – Jan 2023',
      bullets: [
        'Cross-platform app with realtime sync, scalable APIs, push notifications, analytics dashboard.',
        '↑ Attendance by 40%; endorsed by 20+ orgs; featured in Hindustan Times & Asian Age.',
      ],
    },
  ]

  const education = [
    {
      school: 'University College London (UCL)',
      detail: 'MEng Computer Science, Minor in Quantitative Finance & Machine Learning — First Class Honours (Y1: 82%)',
      location: 'London, United Kingdom',
      date: 'Sep 2024 – Jun 2028',
    },
    {
      school: 'Bal Bharati Public School (BBPS), Pitampura — CBSE',
      detail: 'Class 12: 96% (Maths, Physics, Chemistry, CS, English)',
      location: 'New Delhi, India',
      date: 'Mar 2020 – Jun 2024',
    },
  ]

  const leadership = [
    { title: 'Transition Mentor, UCL', date: 'Sep 2025 – Present', desc: 'Guided 15+ first-year CS students on academics and university transition.' },
    { title: 'Welfare Officer, CS Society, UCL', date: 'Jun 2025 – Present', desc: 'Managed student-welfare initiatives and peer-support programmes.' },
    { title: 'CS Student Ambassador, UCL', date: 'Feb 2025 – Present', desc: 'Outreach in 20+ London schools; coached 500+ students in AI & Robotics workshops.' },
    { title: 'Student Ambassador, Indian Stroke & Paralysis Foundation', date: 'Jan 2021 – Aug 2024', desc: 'Organised 35+ rehabilitation sessions; built clustering + predictive models for care recommendations.' },
  ]

  const awards = [
    { title: 'Principal’s Gold Award, BBPS', date: 'May 2024', desc: 'Highest honour — 1/400 for excellence in academics & co-curriculars.' },
    { title: 'Winner — Mathematics Extempore', date: 'Jul 2023', desc: 'Constructed on-the-spot proofs; outperformed 297 peers across 40+ schools.' },
    { title: 'Student Heritage Ambassador (Govt. of India & ITIHAAS)', date: 'Sep 2021 – Jan 2022', desc: 'Led cultural tours, heritage interviews, and 3D laser restoration project.' },
  ]

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 bg-background/80 border-b">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight">{contact.name}</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#experience" className="hover:underline">Experience</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#education" className="hover:underline">Education</a>
            <a href="#awards" className="hover:underline">Awards</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button className="rounded-xl" onClick={() => window.open(contact.linkedin, '_blank')}>
              <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
            </Button>
            <a href={contact.resumeUrl} download>
              <Button className="rounded-xl">
                <Download className="h-4 w-4 mr-2" /> Download CV
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* HERO with subtle gradient background */}
      <section className="relative mt-10">
        {/* background gradient */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          {/* soft top-right glow */}
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-slate-200 via-white to-transparent" />
          {/* gentle left-to-right wash */}
          <div className="absolute inset-0 opacity-70 bg-gradient-to-br from-slate-50 via-white to-transparent" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl md:text-4xl font-bold tracking-tight"
        >
          Building AI, FinTech, and systems that ship.
        </motion.h1>

        <p className="mt-3 text-muted-foreground max-w-2xl">
          UCL MEng Computer Science (First Class Y1: 82%) with a minor in Quantitative Finance & ML.
          Experience across geospatial intelligence, forecasting, RL, and high-performance data systems.
        </p>

        {/* KPIs */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          <KPI label="AI products shipped" value="5+" />
          <KPI label="Data processed" value="100M+ rows" />
          <KPI label="Uplift achieved" value="5–15%" />
        </div>

        {/* Contact badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge><Mail className="h-3 w-3 mr-1" /> {contact.email}</Badge>
          <Badge><Phone className="h-3 w-3 mr-1" /> {contact.phone}</Badge>
          <Badge><MapPin className="h-3 w-3 mr-1" /> {contact.location}</Badge>
        </div>

        {/* Two boxes BELOW contact */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="border-dashed">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground mb-3">What I’m great at</p>
              <ul className="space-y-2 text-sm">
                <li>• Turning noisy financial & operational data into fast, reliable systems.</li>
                <li>• Building ML pipelines that are auditable, scalable, and production-ready.</li>
                <li>• Quantitative modeling — forecasting, risk optimization, reinforcement learning.</li>
                <li>• Communicating complex AI/finance ideas to both technical & business stakeholders.</li>
                <li>• Bridging CS fundamentals with real-world ROI: efficiency gains, revenue uplift, cost reduction.</li>
                <li>• Applying academic depth (CS + Quant Finance minor) to solve fintech & banking challenges.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-dashed">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground mb-3">What I’m interested in</p>
              <ul className="space-y-2 text-sm">
                <li>• AI Engineering — scalable model deployment & ML systems design.</li>
                <li>• Data Science & ML Research — forecasting, anomaly detection, interpretable models.</li>
                <li>• Quantitative Finance — algorithmic trading, risk management, market microstructure.</li>
                <li>• Investment Banking Technology — analytics, dashboards, high-performance financial systems.</li>
                <li>• AI for Markets & Regulation — adversarial simulations, manipulation detection, regtech innovation.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* EXPERIENCE */}
      <div className="mt-12" />
      <Section id="experience" icon={Briefcase} title="Experience">
        <div className="grid gap-4">
          {exp.map((e, i) => (
            <Card key={i} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{e.role} · {e.company}</h3>
                    <p className="text-xs text-muted-foreground">{e.date}</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="leading-relaxed">• {b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <div className="mt-12" />
      <Section id="projects" icon={FolderGit2} title="Selected Projects">
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <Card key={i} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.date}</p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.stack.map((s, k) => <Badge key={k}>{s}</Badge>)}
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {p.bullets.map((b, j) => <li key={j}>• {b}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <div className="mt-12" />
      <Section id="skills" icon={Wrench} title="Technical Skills">
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-2">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((s) => <Badge key={s}>{s}</Badge>)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-2">Frameworks & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((s) => <Badge key={s}>{s}</Badge>)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-2">Libraries</h3>
              <div className="flex flex-wrap gap-2">
                {skills.libraries.map((s) => <Badge key={s}>{s}</Badge>)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-2">Developer Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((s) => <Badge key={s}>{s}</Badge>)}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* EDUCATION */}
      <div className="mt-12" />
      <Section id="education" icon={GraduationCap} title="Education">
        <div className="grid gap-4">
          {education.map((ed, i) => (
            <Card key={i}>
              <CardContent className="p-5">
                <h3 className="font-semibold">{ed.school}</h3>
                <p className="text-sm mt-1">{ed.detail}</p>
                <p className="text-xs text-muted-foreground mt-1">{ed.location} · {ed.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* AWARDS & LEADERSHIP */}
      <div className="mt-12" />
      <Section id="awards" icon={Award} title="Leadership & Awards">
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-3">Roles</h3>
              <ul className="space-y-3 text-sm">
                {leadership.map((l, i) => (
                  <li key={i}>
                    <div className="font-medium">{l.title}</div>
                    <div className="text-xs text-muted-foreground">{l.date}</div>
                    <div className="mt-1">{l.desc}</div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-medium mb-3">Awards</h3>
              <ul className="space-y-3 text-sm">
                {awards.map((a, i) => (
                  <li key={i}>
                    <div className="font-medium">{a.title}</div>
                    <div className="text-xs text-muted-foreground">{a.date}</div>
                    <div className="mt-1">{a.desc}</div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="mt-12 border-t pt-6 pb-12 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-3">
          <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${contact.email}`}>
            <Mail className="h-4 w-4" /> {contact.email}
          </a>
          <span>•</span>
          <a className="inline-flex items-center gap-2 hover:underline" href={contact.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <span>•</span>
          <span className="inline-flex items-center gap-2">
            <Phone className="h-4 w-4" /> {contact.phone}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {contact.location}
          </span>
        </div>
        <p className="mt-3">© {new Date().getFullYear()} {contact.name}. All rights reserved.</p>
      </footer>
    </main>
  )
}
