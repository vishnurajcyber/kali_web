# Kaliyugaa Web

Marketing and product site for **Kaliyugaa AGS3** — the AI-automated BPO system.

---

## Quick deploy (3 steps)

### Option A — Local / VPS

```bash
# 1. Clone
git clone https://github.com/vishnurajvv/kali-web
cd kali-web

# 2. Run the deploy script (installs, builds, starts)
bash deploy.sh
```

Open **http://localhost:8080**. Set `PORT=xxxx` before running to change the port.

---

### Option B — Docker

```bash
docker build -t kaliyugaa-web .
docker run -p 8080:8080 kaliyugaa-web
```

---

### Option C — Dev mode (hot reload)

```bash
npm install
npm run dev
```

---

## Customising content

All site copy, contact info, and product data lives in **one file**:

```
src/lib/site.ts
```

Key fields:

| Field | What it controls |
|---|---|
| `company.name` | Brand name everywhere |
| `company.email` | Contact/briefing email |
| `company.phone` | Working experience phone (AGS3) |
| `company.city` / `region` | Office location |
| `services[]` | Service line cards |
| `faqs[]` | FAQ accordion on AGS3 page |
| `layers[]` | Architecture section |

Edit that file, rebuild, done.

---

## Stack

- **React** + **TanStack Router**
- **Vite** build
- **Tailwind CSS**

---

## Contact / Working Experience

**+91 80 6535 5109** — Kaliyugaa AGS3 product model working experience
