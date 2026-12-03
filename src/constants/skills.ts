import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
	{
		label: "AI Engineering",
		color: "cosmic",
		skills: [
			"Claude Code",
			"Codex CLI",
			"GitHub Copilot CLI",
			"Multi agent workflows",
			"Agent guardrails",
			"Evals"
		],
	},
	{
		label: "Languages",
		color: "nebula",
		skills: [
			"Python",
			"SQL",
			"TypeScript",
			"JavaScript",
			"Java",
			"C/C++",
			"R",
			"HTML/CSS"
		],
	},
	{
		label: "Data & Cloud",
		color: "stellar",
		skills: [
			"Snowflake (stored procedures, tasks, external stages, Iceberg)",
			"Databricks",
			"Azure",
			"GCP (Cloud Run, Composer, Cloud Storage, Secret Manager)",
			"AWS",
			"PostgreSQL",
			"DuckDB",
			"Streamlit",
			"Pandas",
			"SQLGlot",
			"PyTorch",
			"TensorFlow",
		],
	},
	{
		label: "Data Governance",
		color: "green",
		skills: [
			"Metadata catalogs",
			"Data contracts",
			"Data quality rules",
			"Least privilege RBAC",
			"Audit logging",
			"Run traceability from CI to warehouse logs"
		],
	},
	{
		label: "Backend",
		color: "green",
		skills: [
			"FastAPI",
			"REST APIs",
			"Spring Boot",
			"SQLModel",
			"SQLAlchemy",
			"Pydantic",
			"Alembic"
		],
	},
	{
		label: "Frontend",
		color: "cosmic",
		skills: [
			"Next.js",
			"React",
			"Tailwind CSS",
			"Zod",
			"Jinja"
		],
	},
	{
		label: "DevOps & Infrastructure",
		color: "green",
		skills: [
			"Terraform",
			"GitHub Actions",
			"Docker",
			"Kubernetes",
			"CI/CD",
			"Control-M",
			"Airflow",
			"Bitbucket",
			"Bamboo",
			"Vercel"
		],
	},
	{
		label: "Auth & Security",
		color: "nebula",
		skills: [
			"OAuth 2.0",
			"OIDC",
			"JWT / JWKS",
			"PKCE",
			"argon2id",
			"OWASP",
			"Bandit",
			"Veracode",
			"Black Duck",
			"CodeQL"
		],
	},
	{
		label: "Testing & Quality",
		color: "stellar",
		skills: [
			"pytest",
			"Mutation testing",
			"Playwright",
			"Ruff",
			"mypy",
			"pylint",
			"ESLint"
		],
	},
	{
		label: "Tools",
		color: "gray",
		skills: [
			"Git / GitHub",
			"Jira",
			"Confluence",
			"Agile / Scrum",
			"Power BI",
			"Excel"
		],
	},
];
