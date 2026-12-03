import type { Experience, Education, Speaking } from "@/types/portfolio";

export const PERSONAL_INFO = {
	name: "Arthur Krieger",
	title: "Software and Platform Engineer · CS and Data Science",
	tagline: "Building at the intersection of Data and Software.",
	email: "arthur.e.krieger@gmail.com",
	resumePdf: "/arthurs-portfolio/Arthur_Krieger_Resume.pdf",
	links: {
		linkedin: "https://www.linkedin.com/in/arthur-krieger-3b986220a/",
		github: "https://github.com/NeedlessAlloy",
		instagram: "https://www.instagram.com/needless2say_dbfan/",
		kriegerdataforge: "https://kriegerdataforge.com",
	},
	bio: "I graduated from the University of Michigan College of Engineering in 2025 with a Bachelor of Science in Computer Science and a minor in Data Science. I work as a Software and Platform Engineer at Charles Schwab on the Wealth Asset Management Engineering Team, where I lead the AI engineering front for our Snowflake data platform team and build data platform infrastructure, CI/CD automation and internal tooling, including cloud infrastructure, shared Python packages and dashboards.",
	summary:
		"Software and platform engineer at Charles Schwab on the Wealth Asset Management Engineering Team, focused on data platform infrastructure, CI/CD automation, AI engineering and internal tooling for our Snowflake data platform team, where I lead the AI engineering front. I provision GCP infrastructure with Terraform, build GitHub Actions CI/CD, and own the Streamlit dashboards, shared Python packages and dashboard template that tenant data teams build on. I also designed and built the metadata reconciliation system that keeps warehouse metadata safe through schema deployments. I build systems that are safe to run again, easy to observe and simple for non engineers to use.",
};

export const EDUCATION: Education[] = [
	{
		school: "University of Michigan College of Engineering",
		location: "Ann Arbor, MI",
		degree: "B.S. Computer Science Engineering",
		minor: "Data Science Minor",
		gpa: "3.75 / 4.0",
		period: "Sep 2022 - May 2025",
		coursework: [
			"EECS 281 - Data Structures & Algorithms",
			"EECS 370 - Computer Architecture",
			"EECS 442 - Computer Vision",
			"EECS 445 - Intro to ML",
			"EECS 449 - Conversational AI",
			"EECS 481 - Software Development",
			"EECS 485 - Web Systems",
			"EECS 492 - Intro to AI",
			"DATASCI 315 - Deep Learning",
		],
	},
	{
		school: "Michigan State University College of Engineering",
		location: "East Lansing, MI",
		degree: "B.S. Computer Science (transferred)",
		gpa: "3.93 / 4.0",
		period: "Sep 2021 - May 2022",
		honors: "Honors College",
		coursework: [],
	},
];

export const EXPERIENCE: Experience[] = [
	{
		role: "Software and Platform Engineer",
		company: "Charles Schwab",
		team: "Wealth Asset Management Engineering",
		location: "Chicago, IL",
		period: "June 2025 - Present",
		bullets: [],
		groups: [
			{
				label: "AI engineering and automation",
				bullets: [
					"Lead AI engineering for the platform team. Built an agentic workflow on GitHub Copilot CLI with an orchestrator and parallel support agents, a fixed lifecycle that runs from intake and research through design, planning, implementation, verification and hand off, team standards encoded as rules, tool limited specialist agents and a weekly golden task eval suite.",
					"Used it to deliver October's sprint work, with test harnesses and UAT checks for each change, adding up to about 160 commits and more than 11 tracked initiatives in one month. I use it daily to design and implement my work, and I'm still developing it into a versioned agentic kit for the team.",
					"Helped develop the team's MCP server, which gives Copilot retrieval augmented search over our codebase and Snowflake metadata. Weekly Airflow jobs pull object definitions and access grants from Snowflake, code and metadata are chunked and embedded with Vertex AI into Cloud SQL with pgvector, and access is checked against Snowflake role grants before any search runs.",
					"Designed the target state for team AI tooling, including a platform CLI support agent, a multi model review panel that hides model identity to avoid self preference, and an approval gate that limits publishing to a team's own scope. My manager pitched it to our director, who approved it, and I will lead and implement its development.",
				],
			},
			{
				label: "Platform access and infrastructure for tenant teams",
				bullets: [
					"Provision GCP infrastructure with Terraform across sandbox, dev, QA, UAT and PROD environments, including Cloud Run apps, jobs and buckets, and build CI/CD that ships Docker images to Cloud Run.",
					"Helped develop the shared GitHub Actions workflow repository that all of our CI/CD pipelines reference. Tens of teams depend on it every day for their non production and production deployments, and it runs without issues.",
					"Shared ownership of infrastructure and CI/CD for a research team's portfolio optimizer proof of concept, which moves data from on premises to GCP to Snowflake Iceberg and back, and created the Cloud Run job pattern the team now reuses for batch workloads.",
					"Built an access controlled CD workflow that rotates Snowflake access tokens for 16 service accounts, covering 48 token to secret mappings across four environments, with an expiry policy, approved runners and an audit trail.",
					"Run Snowflake role based access control for tenant onboarding. I provision each tenant team's accounts, service accounts and roles with RBAC through our config driven grant system in Snowflake across environments, and make sure every role and service account has exactly the permissions its team needs, following least privilege.",
					"Migrated more than 20 repositories, 2 Airflow environments and Power BI, Alteryx and Denodo connections to disaster recovery ready Snowflake endpoints, working with the owning teams.",
					"Upgraded on premises Linux servers from RHEL 8 to RHEL 9 and Python 3.9 to 3.12, tested scheduled jobs before release, wrote the runbook production support used to deploy it, and documented the steps in Confluence for the upcoming RHEL 9 to RHEL 10 migration.",
					"Upgraded a Java API to Spring Boot 4 and a current Snowflake JDBC driver, got it running locally for the first time on the team, and cleared its Black Duck and CodeQL findings to green. I also cleared the dashboard's Veracode findings.",
					"Coordinate weekly PROD releases, more than 14 so far, with change request templates and an archived release channel.",
					"Build and maintain pipelines delivering financial data to analysts and data scientists, including merging three sources and six files into one and fixing missed after market files.",
					"Introduced Pydantic into a custom pipeline builder's architecture, replacing hundreds of lines of hand written validation.",
					"Created shared Python packages for single sign on with PKCE, GCP access and Snowflake access, with masked secrets, secret caching and SQL injection checks, published through CI with unit tests.",
					"Built a shared Streamlit utilities package and migrated duplicated auth, grid, session and URL code out of four dashboards. It enforces sign on policy centrally and passes 1,781 tests with a 10.00 pylint score.",
					"Published a Streamlit dashboard template with sign on, Snowflake access, Docker, security scanning and Cloud Run deployment ready out of the box, plus scripts that provision a new dashboard repository in minutes.",
					"Onboarded three tenant teams onto the dashboard platform with their own Cloud Run infrastructure and the template, and gave a fourth team its own Cloud Run job and storage bucket.",
				],
			},
			{
				label: "Data governance and integrity",
				bullets: [
					"Architected and implemented a declarative metadata reconciliation system that stops schema deployments from silently stripping warehouse governance metadata. I took it from the first conversation in mid April to working end to end in production at the end of August 2026. It replaced fragile per deploy snapshot and restore logic, cut recovery of thousands of metadata rows from three to four hours of manual rework to seconds, and has absorbed more than 200 schema deployments since go live with no human involvement.",
					"Built the end to end metadata pipeline with Git YAML as the single source of truth. The governance team defines metadata in Excel, and my scripts convert it to YAML that is merged to the main branch on GitHub through pull requests with metadata quality checks in CI, then published to Google Cloud Storage buckets. Snowflake reads the files through an external stage, where a scanner stored procedure compares file hashes to find changed and removed files and records them in a state table that a worker procedure processes. Excel keeps metadata management fast for the governance team, and YAML keeps it easy to parse, review and deploy. Snowflake is reconciled to the YAML with typed mapping contracts, tracked lifecycle states, dry runs and a full replay mode that rebuilds metadata after drift or an incident.",
					"Engineered it to be provably recoverable. Every phase is idempotent and time boxed to fit under Snowflake's statement timeout, and state lives in a control table so a crashed run resumes where it stopped. Post deployment repair is one set based state update per table instead of per object work, and failed rows go through capped, tiered retry with dead lettering. Eight independent checks fail closed, so the failure mode is inaction rather than corruption. Every action is audit logged and linked to its CI run, and one control switch halts the whole system during an incident.",
					"Designed it to be object type agnostic and multi tenant. It governs descriptions, tags, contacts and data contracts across every Snowflake object type. A new metadata category is onboarded with a registry entry and zero changes to the execution engines, and any team can adopt it from a repository template in minutes. It manages more than 2,500 object mappings today, including 2,181 descriptions, 207 tags, 131 contacts and 52 data contracts.",
					"Moved apply and recovery into Snowflake native stored procedures and tasks, with no CI runner, API token or external orchestrator in the production path, so metadata still deploys if GitHub is down. Built the new engines additively, with a golden hash parity test proving both paths produce identical results, and set up a daily Control-M job that copies the YAML files from GCP to the lower environments and PROD.",
					"Cut the governance team's manual work per metadata change from several hours to about one minute, and moved processing from one early morning run to hourly windows spread through the day, so changes land within hours instead of the next day.",
					"Let non engineers keep working in Excel. A generator turns their spreadsheets into validated YAML and runs from a GitHub issue with no local setup. Their first load of a few thousand metadata items ran with no failures.",
					"Isolated account wide metadata privileges to a single least privilege role used only by scheduled tasks, managed with RBAC through our config driven grant system in Snowflake, with safeguards against accidental file deletion.",
					"Won my manager's approval for a full redesign over a patch with a design document that answered my tech lead's objections point by point. Scope grew during the build, and the architecture in that document is the architecture that shipped.",
					"After a few months in production, presented and demoed the system to about 50 to 60 attendees on the monthly Snowflake data call in November 2026, onboarded the governance team, and wrote the system's operational documentation and diagrams.",
				],
			},
			{
				label: "Cost, performance and observability",
				bullets: [
					"Took ownership of the team's Streamlit dashboard when I came back full time. The team had used the dashboard I built as an intern as its baseline, and I rebuilt it to be much smoother, more efficient and easier to navigate, around a feature based architecture with shared components and developer documentation, and turned it into a template other tenant teams start from. The template saves teams weeks, if not a month, of development time, because the boilerplate comes already set up with SSO and our shared Streamlit utilities Python package.",
					"Rewrote 33 queries and 6 dependent views across every data domain for the Streamlit observability dashboard, which has more than 100 daily users, so these queries ran 10 or more times every day. The rewrite cut execution time roughly in half and removed disk spill. On the SLA and data quality queries, run time fell from more than 3 minutes to under 1 minute, data scanned fell from 50 MB to 28 MB, and partitions read were roughly halved.",
					"Moved queries onto a centralized pipeline metadata table, cutting run time and partitions scanned by at least 50%, and added a cross session cache so new sessions reuse results instead of querying Snowflake again.",
					"Rebuilt pipeline monitoring on 6 zone specific views and table functions with timestamp pruning, so every source shows under its own domain. Queries stay well under the 300 second warehouse limit, at 21 seconds for 7 days and 57 seconds for full history.",
					"Caught pipeline failure notifications silently missing every recently onboarded data source, and rebuilt the queries to close the gap.",
					"Made the dashboard configurable per domain and subdomain, so it loads only each team's pages across three data zones and three page types. The zones are source, connected store and consumption mart, and the page types are SLA, data quality and pipeline.",
					"Built governed exception workflows so teams can suppress known data quality rules and securities with a reason and a validity window, and pass rates are recalculated to match. Tens of thousands of known securities were loaded at launch.",
					"Rebuilt single sign on so login takes one click instead of three and logout fully clears the session, and fixed data quality summary and detail counts to zero mismatches in UAT.",
					"Rebuilt the data governance dashboard from scratch with monitoring, audit, run trace, metadata search, coverage and data contract pages, plus a YAML and Excel authoring assistant. I'm now working with the governance team and its stakeholders on the enhancements they want.",
				],
			},
		],
		tech: [
			"Python",
			"SQL",
			"SQLGlot",
			"Snowflake",
			"GCP (Cloud Run, Composer, Secret Manager, Cloud Storage)",
			"Terraform",
			"GitHub Actions",
			"Docker",
			"Kubernetes",
			"Streamlit",
			"Control-M",
			"Java",
			"Spring Boot",
			"GitHub Copilot CLI",
			"Veracode",
			"Black Duck",
			"CodeQL",
			"Bitbucket",
			"Bamboo",
			"MCP",
			"RAG",
			"Vertex AI",
			"pgvector",
		],
	},
	{
		role: "Data Engineer Intern",
		company: "Charles Schwab",
		location: "Lone Tree, CO",
		period: "June 2024 - August 2024",
		bullets: [
			"Spearheaded proving Streamlit for the team's data dashboard use case. The team then used my dashboard as its baseline and built on it.",
			"Built Streamlit and Snowflake dashboards for data observability, pipeline operations and data profiling metrics as part of an Agile scrum team.",
			"Presented a research plan on using generative AI to synthesize data and improve fraud protection.",
		],
		tech: ["Python", "Streamlit", "Snowflake", "SQL"],
	},
	{
		role: "Data Engineer Intern",
		company: "Revantage, a Blackstone portfolio company",
		location: "Chicago, IL",
		period: "June 2023 - August 2023",
		bullets: [
			"Integrated the Azure DevOps REST API into Databricks with Python and SQL to track software changes.",
			"Researched and implemented Snowflake external tables to reduce costs and avoid unnecessary data transfers.",
			"Presented to stakeholders at the end of each three week sprint.",
		],
		tech: ["Python", "SQL", "Databricks", "Azure", "Azure DevOps"],
	},
	{
		role: "Research Assistant",
		company: "Department of Obstetrics and Gynecology, Wayne State University",
		location: "Detroit, MI",
		period: "September 2021 - August 2022",
		bullets: [
			"Analyzed gene expression rates in R and generated visualizations for a published preeclampsia research paper.",
			"Built an R Shiny app for researchers to query a SQL database and plot results interactively.",
		],
		tech: ["R", "SQL", "ggplot2", "R Shiny"],
	},
];

export const CERTIFICATIONS = [
	"Snowflake SnowPro Core - October 2025",
	"Google Cloud Certified: Associate Cloud Engineer - August 2025",
	"Microsoft Certified: Azure Fundamentals - August 2023",
	"Academy Accreditation: Databricks Lakehouse Fundamentals - August 2023",
];

export const SPEAKING: Speaking[] = [
	{
		title: "Guest Lecturer, EECS 481 Software Engineering",
		org: "University of Michigan, College of Engineering · Prof. Westley Weimer",
		date: "November 2025",
		detail:
			"Invited by Professor Westley Weimer to give one of the course's four yearly guest lectures, which go to alumni within six months of graduating. Talked with 100+ students about going from university to industry, which coursework carried over most directly, and how to find internships, followed by a Q&A. Also joined Professor Weimer's lunch with Master's and PhD students to talk about research and industry practice.",
		videos: [
			{ label: "Lecture", id: "3r0xsfJqhnw" },
			{ label: "Q&A", id: "bcbiZgvfEPM" },
		],
	},
];