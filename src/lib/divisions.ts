export const AGS3_LITE_DEMO_URL = "https://kaliyugaa-ags3-lite.onrender.com/talk";

export const divisions = [
  {
    id: "bpo-automation",
    number: "01",
    title: "BPO automation operation",
    lede: "Customer care and back-office queues run by specialist agents, with humans on the exceptions.",
    body: "AGS3 takes the volume across voice and non-voice — care, claims, KYC, billing, order ops — and works it as a supervised queue. Every contact writes back into one customer record, so the next agent, human or not, already knows the account.",
    points: [
      "Voice and non-voice on one floor, one memory",
      "Exception-first queues instead of linear headcount",
      "Dual-control on money, PII, and irreversible actions",
    ],
  },
  {
    id: "it-support",
    number: "02",
    title: "Automated IT / tech support",
    lede: "L1 and L2 that actually close tickets, with runbooks the agents follow — and update.",
    body: "Password, access, device, network, and SaaS issues are diagnosed against your knowledge base. The system proposes the fix, executes approved actions, and files a clean ticket. Recurring incidents become playbooks automatically.",
    points: [
      "Identity-aware troubleshooting",
      "Approved remote actions with a paper trail",
      "Recurring incidents turned into playbooks",
    ],
  },
  {
    id: "business-analysis",
    number: "03",
    title: "Marketing / business analysis",
    lede: "What customers say in every contact, read as market signal.",
    body: "Contacts already contain what people want, what confuses them, and why they leave. We turn that stream into themes, trends, and early warnings that marketing and business teams can act on.",
    points: [
      "Themes and trends from live conversations",
      "Early warning on product, pricing, and campaign issues",
      "Reports shaped for marketing and business leadership",
    ],
  },
  {
    id: "analysis-improvement",
    number: "04",
    title: "Analysis improvement",
    lede: "The loop that makes every other division better after the first week.",
    body: "Findings do not stop at a report. Analysis feeds back into scripts, routing, staffing, and playbooks, then measures whether the change worked — so quality improves on a schedule, not by accident.",
    points: [
      "Findings pushed straight into playbooks and routing",
      "Before-and-after measurement of every change",
      "Quality that compounds week over week",
    ],
  },
] as const;

export const comingSoon = [
  {
    name: "IT-Sup",
    for: "IT support",
    body: "A dedicated product for automated IT support — diagnosis, approved fixes, and clean tickets.",
  },
  {
    name: "MABI",
    for: "Marketing",
    body: "A dedicated product for marketing and business insight, built on what customers tell you.",
  },
] as const;
