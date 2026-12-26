## Project Information

- **Project Name:** CloudWise – Smart Cloud Service & Cost Advisor
- **Developer:** Om Jee Maurya
- **Roll Number:** 2500320100791
- **Problem:** Problem 2 – CloudWise

## Verification Status

- Calculation tests: 9 passed
- Production build: Successful
- Backend health endpoint: HTTP 200
- `/api/estimate`: Recommendations, cost calculations and scaling verified.

## Important Links

- **Live Application:** [Add deployed frontend URL]
- **Health Endpoint:** [Add deployed backend /health URL]
- **GitHub Repository:** [https://github.com/omjeemaurya260/CloudWise]

# CloudWise - Smart Cloud Service Model & Cost Advisor

## 1. Project overview
- **Project:** CloudWise
- **Developer name:** To be completed
- **Roll number:** To be completed
- **Problem:** 2
- **Summary:** CloudWise evaluates workloads, compares cloud costs, and simulates elastic scaling.

## 2. System parameters
All fixed calculation parameters are in `config/cloudRates.ts`.
- Month: 30 days / 720 hours
- Target utilization: 70%
- Minimum instances: 1
- Scale-up delay: 1 hour
- IaaS Small: 2 vCPU, 4 GB RAM, 100 RPS, ₹4/hour
- IaaS Medium: 4 vCPU, 8 GB RAM, 200 RPS, ₹8/hour
- IaaS Large: 8 vCPU, 16 GB RAM, 400 RPS, ₹16/hour
- Reserved IaaS: 40% discount
- PaaS: ₹6/hour per instance, 150 RPS
- SaaS: ₹150/user/month
- On-premise: ₹240,000 server, 36-month amortization, ₹3,000 monthly power and maintenance
- Storage: ₹2/GB/month
- Data transfer: ₹5/GB

## 3. Technical architecture
Next.js App Router, React, TypeScript, Tailwind CSS, Recharts, PostgreSQL/Prisma, Next.js API routes, and Vercel serverless hosting.

```text
User -> Next.js Frontend -> Workload Analyzer -> Recommendation Engine
     -> Cost Calculation Engine -> Auto-Scaling Simulator -> REST API -> PostgreSQL
```

## 4. Proof of zero cost
- Vercel Hobby is a free tier.
- Neon or Supabase PostgreSQL offers a free tier.
- GitHub public repositories are free.
- No card or paid plan is required by the application.

## 5. Scaling to 800 users
At 800 users, traffic peaks must be sized against the 24-hour RPS pattern. Database latency, serverless cold starts, burst traffic, and API limits may fail before application CPU. Elastic provisioning provisions the required instance count while respecting the one-hour scale-up delay. Fixed provisioning stays at peak capacity and wastes capacity during low traffic.

## 6. Setup and API
```bash
npm install
cp .env.example .env
npm run db:push
npm run dev
```
Set `DATABASE_URL` to a Neon or Supabase PostgreSQL connection string in `.env` locally and in the Vercel project's Environment Variables. `npm install` generates the Prisma Client under `src/generated/prisma`; the PostgreSQL scenarios API requires this database connection.

Endpoints:
- `GET /api/health`
- `POST /api/estimate`
- `GET /api/scenarios`
- `POST /api/scenarios`
- `GET /api/scenarios/:id`
- `PUT /api/scenarios/:id`
- `DELETE /api/scenarios/:id`
- `POST /api/compare`

## 7. Important links
- Live application: to be added after deployment
- Health endpoint: to be added after deployment
- GitHub repository: to be added
- Demo video: to be added

## 8. Declaration
This project is individual work. AI-assisted tools were used to help implement and validate the application.


