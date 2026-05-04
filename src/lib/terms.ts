import type { Term, Category } from "@/lib/types";

export const terms: Term[] = [
  // ─── SDLC & Project Management ───────────────────────────────────────────────

  {
    id: "sdlc-sprint",
    term: "Sprint",
    category: "sdlc",
    definition:
      "A fixed time period (usually 1–2 weeks) during which a team commits to completing a specific set of work.",
    example:
      "We're kicking off a new sprint on Monday — can you make sure the designs are finalized by then?",
    relatedTerms: ["sdlc-standup", "sdlc-backlog", "sdlc-retro"],
  },
  {
    id: "sdlc-standup",
    term: "Standup",
    category: "sdlc",
    definition:
      "A short daily team meeting (usually 15 minutes or less) where each person shares what they did yesterday, what they're doing today, and anything blocking them.",
    example:
      "In standup this morning, the backend team flagged that the payments API is down.",
    relatedTerms: ["sdlc-sprint", "sdlc-blocker"],
  },
  {
    id: "sdlc-retro",
    term: "Retro",
    category: "sdlc",
    definition:
      "A meeting held at the end of a sprint where the team discusses what went well, what didn't, and what to improve next time. Short for retrospective.",
    example:
      "In retro, we agreed we need to start code reviews earlier in the sprint.",
    relatedTerms: ["sdlc-sprint", "sdlc-postmortem"],
  },
  {
    id: "sdlc-backlog",
    term: "Backlog",
    category: "sdlc",
    definition:
      "A prioritized list of all the work (features, bugs, improvements) a team plans to do but hasn't started yet.",
    example:
      "That feature request sounds great — let's add it to the backlog and prioritize it next sprint.",
    relatedTerms: ["sdlc-sprint", "sdlc-epic", "sdlc-user-story"],
  },
  {
    id: "sdlc-epic",
    term: "Epic",
    category: "sdlc",
    definition:
      "A large body of work that can be broken down into smaller tasks or user stories. Epics usually span multiple sprints.",
    example:
      "The authentication epic covers login, signup, password reset, and SSO.",
    relatedTerms: ["sdlc-user-story", "sdlc-backlog", "sdlc-scoping"],
  },
  {
    id: "sdlc-user-story",
    term: "User Story",
    category: "sdlc",
    definition:
      "A short description of a feature written from the perspective of the end user, usually in the format 'As a [user], I want [goal] so that [reason].'",
    example:
      "The user story is: 'As a team admin, I want to invite members by email so I don't have to share a link.'",
    relatedTerms: ["sdlc-epic", "sdlc-acceptance-criteria"],
  },
  {
    id: "sdlc-acceptance-criteria",
    term: "Acceptance Criteria",
    category: "sdlc",
    definition:
      "A checklist of conditions that must be true for a feature or task to be considered complete and ready to ship.",
    example:
      "One of the acceptance criteria is that the form shows an error if the email is already taken.",
    relatedTerms: ["sdlc-user-story", "sdlc-scoping"],
  },
  {
    id: "sdlc-greenfield",
    term: "Greenfield",
    category: "sdlc",
    definition:
      "A brand-new project built from scratch with no existing code or constraints to work around.",
    example:
      "This is a greenfield project, so we get to pick our own tech stack.",
    relatedTerms: ["sdlc-brownfield", "sdlc-mvp"],
  },
  {
    id: "sdlc-brownfield",
    term: "Brownfield",
    category: "sdlc",
    definition:
      "A project that involves modifying or building on top of an existing codebase, often with legacy constraints.",
    example:
      "It's a brownfield situation — we need to integrate with their existing database schema.",
    relatedTerms: ["sdlc-greenfield", "sdlc-tech-debt"],
  },
  {
    id: "sdlc-tech-debt",
    term: "Tech Debt",
    category: "sdlc",
    definition:
      "Shortcuts or quick fixes in code that save time now but create extra work later. Like financial debt, it accumulates interest over time.",
    example:
      "We took on some tech debt to hit the launch date — we'll need to refactor that module next quarter.",
    relatedTerms: ["culture-refactor", "sdlc-brownfield", "sdlc-deprecation"],
  },
  {
    id: "sdlc-mvp",
    term: "MVP",
    category: "sdlc",
    definition:
      "Minimum Viable Product — the simplest version of a product that has just enough features to be usable and gather feedback from real users.",
    example:
      "Let's ship the MVP with just email login and worry about SSO later.",
    relatedTerms: ["sdlc-poc", "sdlc-greenfield", "sdlc-shipping"],
  },
  {
    id: "sdlc-poc",
    term: "POC",
    category: "sdlc",
    definition:
      "Proof of Concept — a small experiment or prototype built to test whether an idea or technology will actually work before investing fully in it.",
    example:
      "Before we commit to switching databases, let's build a quick POC to see if the performance is better.",
    relatedTerms: ["sdlc-mvp", "sdlc-scoping"],
  },
  {
    id: "sdlc-scoping",
    term: "Scoping",
    category: "sdlc",
    definition:
      "The process of defining how much work is involved in a task or project, including what's included and what's not.",
    example:
      "We need to scope this feature before we can estimate how long it'll take.",
    relatedTerms: ["sdlc-epic", "sdlc-scope-creep", "sdlc-acceptance-criteria"],
  },
  {
    id: "sdlc-dogfooding",
    term: "Dogfooding",
    category: "sdlc",
    definition:
      "Using your own product internally before releasing it to customers, so you can catch issues firsthand.",
    example:
      "We've been dogfooding the new editor for a week — the team already found three bugs.",
    relatedTerms: ["sdlc-mvp", "sdlc-shipping"],
  },
  {
    id: "sdlc-feature-flag",
    term: "Feature Flag",
    category: "sdlc",
    definition:
      "A toggle that lets you turn a feature on or off for specific users without deploying new code. Useful for gradual rollouts and testing.",
    example:
      "The new onboarding flow is behind a feature flag — we're only showing it to 10% of users right now.",
    relatedTerms: ["devops-canary-deploy", "sdlc-shipping", "sdlc-breaking-change"],
  },
  {
    id: "sdlc-release-train",
    term: "Release Train",
    category: "sdlc",
    definition:
      "A fixed schedule for releasing software (e.g., every two weeks). Features that are ready get on the train; ones that aren't wait for the next one.",
    example:
      "The next release train leaves Thursday — if your PR isn't merged by then, it ships in two weeks.",
    relatedTerms: ["sdlc-sprint", "sdlc-shipping", "devops-deploy"],
  },
  {
    id: "sdlc-hotfix",
    term: "Hotfix",
    category: "sdlc",
    definition:
      "An urgent, unplanned code change pushed directly to production to fix a critical bug, bypassing the normal release process.",
    example:
      "Billing is broken in prod — we need to ship a hotfix right now.",
    relatedTerms: ["sdlc-incident", "devops-rollback", "sdlc-postmortem"],
  },
  {
    id: "sdlc-postmortem",
    term: "Postmortem",
    category: "sdlc",
    definition:
      "A meeting or document created after an incident to analyze what went wrong, why, and how to prevent it from happening again. Blameless by convention.",
    example:
      "The postmortem showed that the outage was caused by a missing database index.",
    relatedTerms: ["sdlc-incident", "sdlc-retro", "devops-incident-response"],
  },
  {
    id: "sdlc-incident",
    term: "Incident",
    category: "sdlc",
    definition:
      "An unplanned event that disrupts or degrades a service for users, like an outage, data loss, or security breach.",
    example:
      "We declared an incident after users started reporting 500 errors on the dashboard.",
    relatedTerms: ["sdlc-postmortem", "sdlc-hotfix", "devops-on-call"],
  },
  {
    id: "sdlc-sla",
    term: "SLA",
    category: "sdlc",
    definition:
      "Service Level Agreement — a formal promise about how reliable or available a service will be, often expressed as a percentage like 99.9% uptime.",
    example:
      "Our SLA guarantees 99.9% uptime, so we can only afford about 8 hours of downtime per year.",
    relatedTerms: ["devops-uptime", "sdlc-incident"],
  },
  {
    id: "sdlc-blocker",
    term: "Blocker",
    category: "sdlc",
    definition:
      "Something that completely prevents you from making progress on your current task until it's resolved.",
    example:
      "I have a blocker — I can't test the payment flow until the Stripe keys are added to staging.",
    relatedTerms: ["sdlc-standup", "sdlc-sprint"],
  },
  {
    id: "sdlc-regression",
    term: "Regression",
    category: "sdlc",
    definition:
      "A bug where something that previously worked correctly stops working after a new change is made.",
    example:
      "The latest deploy introduced a regression — the search filter is broken again.",
    relatedTerms: ["sdlc-breaking-change", "sdlc-hotfix", "devops-rollback"],
  },
  {
    id: "sdlc-scope-creep",
    term: "Scope Creep",
    category: "sdlc",
    definition:
      "When a project gradually expands beyond its original plan because new requirements keep getting added.",
    example:
      "We scoped this as a two-week project, but scope creep turned it into six weeks.",
    relatedTerms: ["sdlc-scoping", "sdlc-epic"],
  },
  {
    id: "sdlc-breaking-change",
    term: "Breaking Change",
    category: "sdlc",
    definition:
      "A code change that causes existing functionality to stop working, often requiring other teams or users to update their code.",
    example:
      "Renaming that API field is a breaking change — all the mobile clients will need to update.",
    relatedTerms: ["sdlc-deprecation", "sdlc-regression", "architecture-api"],
  },
  {
    id: "sdlc-deprecation",
    term: "Deprecation",
    category: "sdlc",
    definition:
      "Marking a feature or piece of code as outdated and scheduled for removal, while giving users time to switch to the replacement.",
    example:
      "We're deprecating the v1 API — it'll keep working for six months, but everyone should migrate to v2.",
    relatedTerms: ["sdlc-breaking-change", "sdlc-tech-debt"],
  },
  {
    id: "sdlc-shipping",
    term: "Shipping",
    category: "sdlc",
    definition:
      "Releasing a feature or product to users. In developer culture, shipping is highly valued — it means getting real work into people's hands.",
    example:
      "We're shipping the new dashboard tomorrow — QA signed off this afternoon.",
    relatedTerms: ["sdlc-mvp", "culture-ship-it", "devops-deploy"],
  },

  // ─── Git & Version Control ──────────────────────────────────────────────────

  {
    id: "git-pr",
    term: "PR (Pull Request)",
    category: "git",
    definition:
      "A request to merge your code changes into the main codebase. Other developers review it, leave comments, and approve it before it's merged.",
    example:
      "Can you review my PR? It adds validation to the signup form.",
    relatedTerms: ["git-branch", "git-merge-conflict", "culture-lgtm"],
  },
  {
    id: "git-merge-conflict",
    term: "Merge Conflict",
    category: "git",
    definition:
      "When two people edit the same part of the same file and the system can't automatically figure out which version to keep.",
    example:
      "I've got a merge conflict in the config file — looks like we both changed the same setting.",
    relatedTerms: ["git-pr", "git-rebase", "git-branch"],
  },
  {
    id: "git-rebase",
    term: "Rebase",
    category: "git",
    definition:
      "Replaying your changes on top of the latest version of the main branch, so your work appears as though it was done after the most recent changes.",
    example:
      "Can you rebase your branch on main? There have been a lot of changes since you branched off.",
    relatedTerms: ["git-merge-conflict", "git-branch", "git-squash"],
  },
  {
    id: "git-cherry-pick",
    term: "Cherry-pick",
    category: "git",
    definition:
      "Selecting one specific change from a branch and applying it to another branch, without bringing over everything else.",
    example:
      "Let's cherry-pick just the bug fix from the feature branch into the release branch.",
    relatedTerms: ["git-branch", "sdlc-hotfix", "git-revert"],
  },
  {
    id: "git-squash",
    term: "Squash",
    category: "git",
    definition:
      "Combining multiple small commits into a single commit to keep the history clean and easier to read.",
    example:
      "Before merging, squash your commits so we don't have 15 'fix typo' entries in the log.",
    relatedTerms: ["git-pr", "git-rebase"],
  },
  {
    id: "git-fork",
    term: "Fork",
    category: "git",
    definition:
      "Creating your own copy of someone else's code repository so you can make changes independently without affecting the original.",
    example:
      "I forked the open-source library so I could patch the bug ourselves while we wait for the maintainer.",
    relatedTerms: ["git-branch", "git-pr"],
  },
  {
    id: "git-branch",
    term: "Branch",
    category: "git",
    definition:
      "A separate line of development that lets you work on changes without affecting the main codebase until you're ready to merge.",
    example:
      "I'm working on a branch for the new settings page — I'll open a PR when it's ready.",
    relatedTerms: ["git-pr", "git-feature-branch", "git-trunk-based-development"],
  },
  {
    id: "git-head",
    term: "HEAD",
    category: "git",
    definition:
      "A pointer to the most recent commit on the branch you're currently working on. Think of it as 'where you are right now' in the code history.",
    example:
      "The tests pass on HEAD, so the issue must have been fixed in the last commit.",
    relatedTerms: ["git-branch", "git-revert"],
  },
  {
    id: "git-stash",
    term: "Stash",
    category: "git",
    definition:
      "Temporarily saving your uncommitted changes so you can switch to a clean state and come back to them later.",
    example:
      "Let me stash my changes real quick so I can pull down the latest and then re-apply them.",
    relatedTerms: ["git-branch", "git-diff"],
  },
  {
    id: "git-diff",
    term: "Diff",
    category: "git",
    definition:
      "A comparison showing exactly what changed between two versions of a file — which lines were added, removed, or modified.",
    example:
      "Can you look at the diff? I want to make sure I didn't accidentally delete anything.",
    relatedTerms: ["git-pr", "cursor-diff-view", "git-blame"],
  },
  {
    id: "git-blame",
    term: "Blame",
    category: "git",
    definition:
      "A tool that shows who last edited each line of a file and when, useful for understanding why code was written a certain way.",
    example:
      "I ran git blame on that file and the line was added three years ago — no one on the team remembers why.",
    relatedTerms: ["git-diff", "git-head"],
  },
  {
    id: "git-revert",
    term: "Revert",
    category: "git",
    definition:
      "Undoing a previous commit by creating a new commit that reverses its changes, keeping a record of what happened.",
    example:
      "That deploy broke search — let's revert the commit and figure out what went wrong.",
    relatedTerms: ["devops-rollback", "git-cherry-pick", "sdlc-regression"],
  },
  {
    id: "git-monorepo",
    term: "Monorepo",
    category: "git",
    definition:
      "A single code repository that contains multiple projects or services, rather than having a separate repo for each one.",
    example:
      "We use a monorepo so the frontend, backend, and shared libraries all live in one place.",
    relatedTerms: ["git-trunk-based-development", "architecture-microservices"],
  },
  {
    id: "git-trunk-based-development",
    term: "Trunk-based Development",
    category: "git",
    definition:
      "A workflow where all developers commit directly to a single main branch (the 'trunk') using short-lived branches, rather than maintaining long-running feature branches.",
    example:
      "We switched to trunk-based development so changes get merged multiple times a day instead of once a sprint.",
    relatedTerms: ["git-branch", "git-feature-branch", "devops-ci-cd"],
  },
  {
    id: "git-feature-branch",
    term: "Feature Branch",
    category: "git",
    definition:
      "A branch created specifically to develop a single feature or fix, which gets merged back into the main branch when complete.",
    example:
      "Create a feature branch for the dark mode work so we can review it separately.",
    relatedTerms: ["git-branch", "git-pr", "git-trunk-based-development"],
  },

  // ─── DevOps & CI/CD ─────────────────────────────────────────────────────────

  {
    id: "devops-ci-cd",
    term: "CI/CD",
    category: "devops",
    definition:
      "Continuous Integration / Continuous Deployment — automated systems that test your code changes and push them to production without manual steps.",
    example:
      "Our CI/CD pipeline runs the tests automatically whenever someone opens a pull request.",
    relatedTerms: ["devops-pipeline", "devops-deploy", "git-pr"],
  },
  {
    id: "devops-pipeline",
    term: "Pipeline",
    category: "devops",
    definition:
      "A sequence of automated steps that code goes through on its way to production, such as building, testing, and deploying.",
    example:
      "The pipeline failed on the linting step — you have an unused variable on line 42.",
    relatedTerms: ["devops-ci-cd", "devops-staging", "devops-deploy"],
  },
  {
    id: "devops-deploy",
    term: "Deploy",
    category: "devops",
    definition:
      "The process of releasing new code to a server where users can access it. Can be done to staging (for testing) or production (for real users).",
    example:
      "We deploy to staging first, run smoke tests, and then promote to production.",
    relatedTerms: ["devops-production", "devops-staging", "devops-rollback"],
  },
  {
    id: "devops-rollback",
    term: "Rollback",
    category: "devops",
    definition:
      "Reverting a deployment to the previous working version when a new release causes problems.",
    example:
      "The new version is causing timeouts — let's rollback to yesterday's build while we investigate.",
    relatedTerms: ["devops-deploy", "sdlc-hotfix", "git-revert"],
  },
  {
    id: "devops-canary-deploy",
    term: "Canary Deploy",
    category: "devops",
    definition:
      "Releasing a new version to a small percentage of users first, monitoring for problems before rolling it out to everyone.",
    example:
      "We're doing a canary deploy to 5% of traffic — if error rates stay flat, we'll go to 100%.",
    relatedTerms: ["devops-blue-green-deploy", "sdlc-feature-flag", "devops-deploy"],
  },
  {
    id: "devops-blue-green-deploy",
    term: "Blue-Green Deploy",
    category: "devops",
    definition:
      "Running two identical production environments — one active (blue) and one with the new version (green). You switch traffic to green once it's verified.",
    example:
      "With blue-green deploys, we can switch back instantly if anything goes wrong.",
    relatedTerms: ["devops-canary-deploy", "devops-rollback", "devops-deploy"],
  },
  {
    id: "devops-infrastructure-as-code",
    term: "Infrastructure as Code",
    category: "devops",
    definition:
      "Managing servers, networks, and other infrastructure by writing configuration files instead of manually clicking through dashboards.",
    example:
      "All our infrastructure is defined as code — we can spin up a new environment in minutes.",
    relatedTerms: ["cloud-terraform", "cloud-iac", "devops-containerization"],
  },
  {
    id: "devops-containerization",
    term: "Containerization",
    category: "devops",
    definition:
      "Packaging an application and all its dependencies into a lightweight, portable unit (a container) that runs the same way everywhere.",
    example:
      "Containerization solved our 'works on my machine' problem — now everyone runs the same environment.",
    relatedTerms: ["devops-docker", "devops-kubernetes"],
  },
  {
    id: "devops-docker",
    term: "Docker",
    category: "devops",
    definition:
      "A popular tool for creating and running containers — lightweight, portable packages that include everything an application needs to run.",
    example:
      "Just run 'docker compose up' and the entire dev environment spins up locally.",
    relatedTerms: ["devops-containerization", "devops-kubernetes"],
  },
  {
    id: "devops-kubernetes",
    term: "Kubernetes",
    category: "devops",
    definition:
      "An open-source system (often called K8s) for automatically managing, scaling, and deploying containers across many servers.",
    example:
      "Kubernetes handles auto-scaling for us — when traffic spikes, it spins up more containers automatically.",
    relatedTerms: ["devops-docker", "devops-containerization", "architecture-horizontal-scaling"],
  },
  {
    id: "devops-observability",
    term: "Observability",
    category: "devops",
    definition:
      "The ability to understand what's happening inside a system by looking at its outputs — logs, metrics, and traces.",
    example:
      "We need better observability — when things break, it takes too long to figure out why.",
    relatedTerms: ["devops-monitoring", "devops-alerting"],
  },
  {
    id: "devops-monitoring",
    term: "Monitoring",
    category: "devops",
    definition:
      "Continuously watching a system's health and performance (like error rates, response times, and CPU usage) to catch problems early.",
    example:
      "Our monitoring dashboard shows that API response times spiked after the last deploy.",
    relatedTerms: ["devops-observability", "devops-alerting", "devops-uptime"],
  },
  {
    id: "devops-alerting",
    term: "Alerting",
    category: "devops",
    definition:
      "Automatically notifying the team (via Slack, PagerDuty, email, etc.) when a monitored metric crosses a critical threshold.",
    example:
      "We set up alerting so the on-call engineer gets paged if error rates go above 1%.",
    relatedTerms: ["devops-monitoring", "devops-on-call", "devops-incident-response"],
  },
  {
    id: "devops-sre",
    term: "SRE",
    category: "devops",
    definition:
      "Site Reliability Engineering — a discipline focused on keeping systems reliable, scalable, and performant. SREs bridge the gap between development and operations.",
    example:
      "The SRE team is reviewing our architecture to make sure we can handle the expected Black Friday traffic.",
    relatedTerms: ["devops-uptime", "devops-on-call", "devops-observability"],
  },
  {
    id: "devops-uptime",
    term: "Uptime",
    category: "devops",
    definition:
      "The percentage of time a service is available and working. 99.9% uptime means about 8.7 hours of downtime per year.",
    example:
      "We're at 99.95% uptime this quarter — that one incident on Tuesday was our only blip.",
    relatedTerms: ["sdlc-sla", "devops-monitoring", "sdlc-incident"],
  },
  {
    id: "devops-incident-response",
    term: "Incident Response",
    category: "devops",
    definition:
      "The organized process a team follows when something goes wrong in production — detecting, communicating, fixing, and documenting the issue.",
    example:
      "Our incident response process has us assign a commander, communicate in a dedicated channel, and write a postmortem after.",
    relatedTerms: ["sdlc-incident", "sdlc-postmortem", "devops-runbook"],
  },
  {
    id: "devops-runbook",
    term: "Runbook",
    category: "devops",
    definition:
      "A documented set of step-by-step instructions for handling common operational tasks or incidents, so anyone on-call can follow them.",
    example:
      "Check the runbook for database failover — it walks you through exactly what to do.",
    relatedTerms: ["devops-incident-response", "devops-on-call"],
  },
  {
    id: "devops-on-call",
    term: "On-call",
    category: "devops",
    definition:
      "Being the designated person responsible for responding to alerts and production issues outside of normal work hours, usually on a rotating schedule.",
    example:
      "I'm on-call this week, so I'll keep my laptop nearby in case anything goes down tonight.",
    relatedTerms: ["devops-alerting", "devops-incident-response", "sdlc-incident"],
  },
  {
    id: "devops-staging",
    term: "Staging",
    category: "devops",
    definition:
      "A pre-production environment that closely mirrors production, used for final testing before releasing changes to real users.",
    example:
      "It works on staging, so I'm confident we can deploy to production.",
    relatedTerms: ["devops-production", "devops-deploy"],
  },
  {
    id: "devops-production",
    term: "Production",
    category: "devops",
    definition:
      "The live environment where real users interact with the software. Also called 'prod.' Changes here affect actual customers.",
    example:
      "Don't run that script in production — test it on staging first.",
    relatedTerms: ["devops-staging", "devops-deploy", "devops-rollback"],
  },

  // ─── Architecture & Systems ─────────────────────────────────────────────────

  {
    id: "architecture-monolith",
    term: "Monolith",
    category: "architecture",
    definition:
      "A software application built as a single, unified codebase where all features and components are tightly connected and deployed together.",
    example:
      "We started as a monolith, but as the team grew we started breaking pieces out into separate services.",
    relatedTerms: ["architecture-microservices", "sdlc-brownfield"],
  },
  {
    id: "architecture-microservices",
    term: "Microservices",
    category: "architecture",
    definition:
      "An architecture where an application is split into many small, independent services that each handle one specific function and communicate over a network.",
    example:
      "With microservices, the billing team can deploy changes without affecting the auth service.",
    relatedTerms: ["architecture-monolith", "architecture-api", "architecture-event-driven"],
  },
  {
    id: "architecture-serverless",
    term: "Serverless",
    category: "architecture",
    definition:
      "A cloud model where you write functions and the cloud provider handles all the servers, scaling, and infrastructure for you. You only pay when your code runs.",
    example:
      "We moved the image resizing to a serverless function so we don't pay for idle servers.",
    relatedTerms: ["cloud-cold-start", "cloud-edge-function", "architecture-edge-computing"],
  },
  {
    id: "architecture-edge-computing",
    term: "Edge Computing",
    category: "architecture",
    definition:
      "Running code on servers located physically close to users around the world, rather than in one central data center, to reduce response times.",
    example:
      "We moved our auth checks to the edge so users in Asia aren't waiting for a round trip to the US.",
    relatedTerms: ["architecture-cdn", "cloud-edge-function", "architecture-latency"],
  },
  {
    id: "architecture-api",
    term: "API",
    category: "architecture",
    definition:
      "Application Programming Interface — a defined way for two software systems to talk to each other, like a menu of available operations.",
    example:
      "The mobile app calls our API to fetch the user's profile data.",
    relatedTerms: ["architecture-rest", "architecture-graphql", "architecture-sdk"],
  },
  {
    id: "architecture-rest",
    term: "REST",
    category: "architecture",
    definition:
      "A common style for building APIs that uses standard web addresses (URLs) and HTTP methods (GET, POST, PUT, DELETE) to access and modify resources.",
    example:
      "Our REST API uses GET /users/:id to fetch a user and POST /users to create one.",
    relatedTerms: ["architecture-api", "architecture-graphql"],
  },
  {
    id: "architecture-graphql",
    term: "GraphQL",
    category: "architecture",
    definition:
      "An alternative to REST where clients can request exactly the data they need in a single query, rather than making multiple API calls.",
    example:
      "We switched to GraphQL so the mobile app could fetch the user profile and their recent orders in one request.",
    relatedTerms: ["architecture-api", "architecture-rest", "architecture-schema"],
  },
  {
    id: "architecture-webhook",
    term: "Webhook",
    category: "architecture",
    definition:
      "An automatic notification sent from one system to another when something happens. Instead of polling for updates, the system pushes data to your URL.",
    example:
      "Stripe sends us a webhook whenever a payment succeeds, and we update the user's subscription status.",
    relatedTerms: ["architecture-api", "architecture-event-driven"],
  },
  {
    id: "architecture-middleware",
    term: "Middleware",
    category: "architecture",
    definition:
      "Code that runs in between receiving a request and sending a response, often used for tasks like authentication, logging, or error handling.",
    example:
      "We added middleware that checks the auth token on every API request before it hits the route handler.",
    relatedTerms: ["architecture-api", "architecture-proxy"],
  },
  {
    id: "architecture-load-balancer",
    term: "Load Balancer",
    category: "architecture",
    definition:
      "A system that distributes incoming traffic across multiple servers so no single server gets overwhelmed.",
    example:
      "The load balancer routes requests to whichever server has the most capacity right now.",
    relatedTerms: ["architecture-horizontal-scaling", "architecture-proxy", "architecture-throughput"],
  },
  {
    id: "architecture-cdn",
    term: "CDN",
    category: "architecture",
    definition:
      "Content Delivery Network — a globally distributed network of servers that caches and serves static files (images, scripts, videos) from locations close to users.",
    example:
      "We serve all our static assets through a CDN so pages load fast no matter where the user is.",
    relatedTerms: ["architecture-caching", "architecture-edge-computing", "architecture-latency"],
  },
  {
    id: "architecture-caching",
    term: "Caching",
    category: "architecture",
    definition:
      "Storing a copy of frequently requested data in a fast-access location (like memory) so you don't have to fetch or compute it every time.",
    example:
      "We cache the homepage data for 60 seconds so we're not hitting the database on every page load.",
    relatedTerms: ["architecture-cdn", "architecture-latency"],
  },
  {
    id: "architecture-latency",
    term: "Latency",
    category: "architecture",
    definition:
      "The time delay between a request being sent and the response being received. Lower latency means a faster, snappier experience.",
    example:
      "The p99 latency on that endpoint is 800ms — we need to get it under 200ms.",
    relatedTerms: ["architecture-throughput", "architecture-caching", "architecture-cdn"],
  },
  {
    id: "architecture-throughput",
    term: "Throughput",
    category: "architecture",
    definition:
      "The amount of work a system can handle in a given time period, usually measured in requests per second.",
    example:
      "Our API handles about 10,000 requests per second, but we need to double our throughput before the launch.",
    relatedTerms: ["architecture-latency", "architecture-horizontal-scaling", "architecture-load-balancer"],
  },
  {
    id: "architecture-horizontal-scaling",
    term: "Horizontal Scaling",
    category: "architecture",
    definition:
      "Adding more machines to handle increased load, rather than upgrading the existing machine. Think of it as adding more lanes to a highway.",
    example:
      "We horizontally scale our web servers — when traffic goes up, Kubernetes spins up more instances.",
    relatedTerms: ["architecture-vertical-scaling", "architecture-load-balancer", "devops-kubernetes"],
  },
  {
    id: "architecture-vertical-scaling",
    term: "Vertical Scaling",
    category: "architecture",
    definition:
      "Making a single machine more powerful (more CPU, memory, or storage) to handle increased load. Think of it as widening a single lane.",
    example:
      "We can vertically scale the database to a bigger instance, but eventually we'll need to shard it.",
    relatedTerms: ["architecture-horizontal-scaling", "cloud-sharding"],
  },
  {
    id: "architecture-idempotent",
    term: "Idempotent",
    category: "architecture",
    definition:
      "An operation that produces the same result no matter how many times you run it. Important for preventing duplicate charges, orders, etc.",
    example:
      "Make sure the payment endpoint is idempotent — if the user accidentally clicks 'Pay' twice, we should only charge them once.",
    relatedTerms: ["architecture-api", "architecture-rest"],
  },
  {
    id: "architecture-event-driven",
    term: "Event-driven",
    category: "architecture",
    definition:
      "A design where systems react to events (things that happen) rather than directly calling each other. When something happens, an event is published and interested systems pick it up.",
    example:
      "Our architecture is event-driven — when a user signs up, it fires an event that triggers the welcome email, analytics, and CRM sync.",
    relatedTerms: ["architecture-pub-sub", "architecture-webhook", "architecture-microservices"],
  },
  {
    id: "architecture-pub-sub",
    term: "Pub/Sub",
    category: "architecture",
    definition:
      "Publish/Subscribe — a messaging pattern where senders (publishers) broadcast messages to a topic, and receivers (subscribers) listen for messages they care about.",
    example:
      "We use pub/sub so the order service publishes an 'order.completed' event and the shipping and invoicing services each pick it up independently.",
    relatedTerms: ["architecture-event-driven", "architecture-microservices"],
  },
  {
    id: "architecture-sdk",
    term: "SDK",
    category: "architecture",
    definition:
      "Software Development Kit — a package of tools, libraries, and documentation that makes it easier to build on top of a platform or service.",
    example:
      "We integrated Stripe using their Node SDK — it handles all the API calls and error handling for us.",
    relatedTerms: ["architecture-api", "architecture-rest"],
  },
  {
    id: "architecture-sandboxing",
    term: "Sandboxing",
    category: "architecture",
    definition:
      "Running code in an isolated environment where it can't affect or access anything outside its boundaries, used for security and testing.",
    example:
      "User-submitted code runs in a sandbox so it can't access our file system or network.",
    relatedTerms: ["devops-containerization", "devops-staging"],
  },
  {
    id: "architecture-upstream-downstream",
    term: "Upstream / Downstream",
    category: "architecture",
    definition:
      "Upstream is a service that provides data or functionality to yours; downstream is a service that depends on yours. If upstream breaks, your service is affected.",
    example:
      "The auth service is upstream of everything — if it goes down, no one can log in anywhere.",
    relatedTerms: ["architecture-microservices", "architecture-api"],
  },
  {
    id: "architecture-proxy",
    term: "Proxy",
    category: "architecture",
    definition:
      "A server that sits between a client and another server, forwarding requests on behalf of the client. Used for security, caching, or routing.",
    example:
      "All API requests go through a reverse proxy that handles SSL termination and rate limiting.",
    relatedTerms: ["architecture-load-balancer", "architecture-middleware", "cloud-rate-limiting"],
  },
  {
    id: "architecture-schema",
    term: "Schema",
    category: "architecture",
    definition:
      "A formal description of the structure of data — what fields exist, what types they are, and how they relate to each other.",
    example:
      "We need to update the database schema to add a 'role' column to the users table.",
    relatedTerms: ["architecture-migration", "architecture-orm", "architecture-graphql"],
  },
  {
    id: "architecture-migration",
    term: "Migration",
    category: "architecture",
    definition:
      "A scripted, version-controlled change to a database's structure (like adding a table or column) that can be applied or rolled back consistently.",
    example:
      "I wrote a migration to add the 'created_at' timestamp to the orders table.",
    relatedTerms: ["architecture-schema", "architecture-orm"],
  },
  {
    id: "architecture-orm",
    term: "ORM",
    category: "architecture",
    definition:
      "Object-Relational Mapping — a tool that lets you interact with a database using your programming language's objects instead of writing raw SQL queries.",
    example:
      "We use Prisma as our ORM, so we write TypeScript queries instead of raw SQL.",
    relatedTerms: ["architecture-schema", "architecture-migration"],
  },
  {
    id: "architecture-linting",
    term: "Linting",
    category: "architecture",
    definition:
      "Automatically scanning code for potential errors, style issues, and bad practices before it runs, like a spell-checker for code.",
    example:
      "The linter caught a missing return statement that would have caused a bug in production.",
    relatedTerms: ["devops-pipeline", "culture-code-smell"],
  },

  // ─── AI & Agentic Development ───────────────────────────────────────────────

  {
    id: "ai-llm",
    term: "LLM",
    category: "ai",
    definition:
      "Large Language Model — an AI system trained on massive amounts of text that can understand and generate human-like language. Examples include GPT and Claude.",
    example:
      "We're using an LLM to auto-generate release notes from our commit history.",
    relatedTerms: ["ai-tokens", "ai-inference", "ai-prompt-engineering"],
  },
  {
    id: "ai-prompt-engineering",
    term: "Prompt Engineering",
    category: "ai",
    definition:
      "The practice of crafting the instructions (prompts) you give to an AI model to get better, more accurate, or more useful responses.",
    example:
      "We improved the code review quality just by tweaking the prompt engineering — adding examples made a huge difference.",
    relatedTerms: ["ai-system-prompt", "ai-few-shot", "ai-chain-of-thought"],
  },
  {
    id: "ai-rag",
    term: "RAG",
    category: "ai",
    definition:
      "Retrieval-Augmented Generation — a technique where the AI first searches a knowledge base for relevant information, then uses that information to generate a more accurate response.",
    example:
      "We use RAG so the chatbot can answer questions about our docs — it retrieves the relevant page first, then generates the answer.",
    relatedTerms: ["ai-embeddings", "ai-vector-database", "ai-grounding"],
  },
  {
    id: "ai-embeddings",
    term: "Embeddings",
    category: "ai",
    definition:
      "A way to represent text (or images, code, etc.) as a list of numbers that captures its meaning, making it possible to search by similarity rather than exact keywords.",
    example:
      "We generate embeddings for every support article so we can find the most relevant one even if the user's question uses different words.",
    relatedTerms: ["ai-vector-database", "ai-rag"],
  },
  {
    id: "ai-vector-database",
    term: "Vector Database",
    category: "ai",
    definition:
      "A database designed to store and search embeddings efficiently, enabling fast 'find me something similar' queries.",
    example:
      "We index all our documentation in a vector database so the AI can quickly find relevant context.",
    relatedTerms: ["ai-embeddings", "ai-rag"],
  },
  {
    id: "ai-fine-tuning",
    term: "Fine-tuning",
    category: "ai",
    definition:
      "Further training a pre-trained AI model on your own specific data so it performs better for your particular use case.",
    example:
      "We fine-tuned the model on our internal coding style, and now its suggestions match our conventions.",
    relatedTerms: ["ai-llm", "ai-rlhf"],
  },
  {
    id: "ai-inference",
    term: "Inference",
    category: "ai",
    definition:
      "The process of running a trained AI model to get a prediction or response. This is the 'using' phase, as opposed to the 'training' phase.",
    example:
      "Inference costs are our biggest expense — each request to the model costs us about half a cent.",
    relatedTerms: ["ai-llm", "ai-tokens", "ai-streaming"],
  },
  {
    id: "ai-tokens",
    term: "Tokens",
    category: "ai",
    definition:
      "The basic units that AI models use to process text. A token is roughly 3/4 of a word. Models have limits on how many tokens they can handle at once.",
    example:
      "That prompt is using 12,000 tokens — we need to trim it down or we'll blow the context window.",
    relatedTerms: ["ai-context-window", "ai-llm", "ai-inference"],
  },
  {
    id: "ai-context-window",
    term: "Context Window",
    category: "ai",
    definition:
      "The maximum amount of text (measured in tokens) that an AI model can consider at one time. Bigger windows mean the model can see more of the conversation or codebase.",
    example:
      "With a 200K context window, the model can process an entire codebase in one go.",
    relatedTerms: ["ai-tokens", "ai-llm"],
  },
  {
    id: "ai-hallucination",
    term: "Hallucination",
    category: "ai",
    definition:
      "When an AI model confidently generates information that sounds plausible but is actually incorrect or made up.",
    example:
      "The model hallucinated a function that doesn't exist in the library — always verify AI-generated code.",
    relatedTerms: ["ai-grounding", "ai-guardrails", "ai-eval"],
  },
  {
    id: "ai-grounding",
    term: "Grounding",
    category: "ai",
    definition:
      "Connecting an AI model's responses to real, verifiable data sources so it gives accurate answers instead of making things up.",
    example:
      "We grounded the AI with our actual API docs so it stops suggesting endpoints that don't exist.",
    relatedTerms: ["ai-rag", "ai-hallucination"],
  },
  {
    id: "ai-tool-use",
    term: "Tool Use / Function Calling",
    category: "ai",
    definition:
      "The ability for an AI model to call external tools or functions (like searching the web, running code, or querying a database) to accomplish tasks it can't do with text alone.",
    example:
      "The agent uses tool use to look up the customer's billing info before drafting a response.",
    relatedTerms: ["ai-agent", "ai-agentic-loop", "ai-mcp"],
  },
  {
    id: "ai-agent",
    term: "Agent",
    category: "ai",
    definition:
      "An AI system that can independently plan, make decisions, use tools, and take actions to accomplish a goal, rather than just answering a single question.",
    example:
      "The coding agent read the error log, found the bug, wrote a fix, and opened a PR — all without human intervention.",
    relatedTerms: ["ai-agentic-loop", "ai-tool-use", "cursor-agent-mode"],
  },
  {
    id: "ai-agentic-loop",
    term: "Agentic Loop",
    category: "ai",
    definition:
      "The cycle an AI agent follows: think about what to do, take an action (like using a tool), observe the result, and repeat until the task is complete.",
    example:
      "The agent went through five iterations of its agentic loop — reading files, making edits, running tests, and fixing failures.",
    relatedTerms: ["ai-agent", "ai-tool-use", "ai-chain-of-thought"],
  },
  {
    id: "ai-mcp",
    term: "MCP",
    category: "ai",
    definition:
      "Model Context Protocol — an open standard that lets AI models connect to external tools and data sources through a consistent interface, like a universal adapter.",
    example:
      "We set up an MCP server for our database so the AI agent can query customer data directly.",
    relatedTerms: ["ai-tool-use", "ai-agent", "cursor-mcp-server"],
  },
  {
    id: "ai-chain-of-thought",
    term: "Chain of Thought",
    category: "ai",
    definition:
      "A prompting technique where you ask the AI to show its reasoning step by step, which often leads to more accurate answers on complex problems.",
    example:
      "Adding 'think step by step' to the prompt improved accuracy on the math problems from 60% to 95%.",
    relatedTerms: ["ai-prompt-engineering", "ai-few-shot"],
  },
  {
    id: "ai-few-shot",
    term: "Few-shot",
    category: "ai",
    definition:
      "Providing the AI with a few examples of the desired input and output in the prompt, so it learns the pattern you want.",
    example:
      "We added three few-shot examples of good code reviews, and the model's output quality jumped immediately.",
    relatedTerms: ["ai-zero-shot", "ai-prompt-engineering"],
  },
  {
    id: "ai-zero-shot",
    term: "Zero-shot",
    category: "ai",
    definition:
      "Asking the AI to perform a task without providing any examples — relying purely on its training and the instructions in the prompt.",
    example:
      "The model can classify support tickets zero-shot — no examples needed, just a description of each category.",
    relatedTerms: ["ai-few-shot", "ai-prompt-engineering"],
  },
  {
    id: "ai-temperature",
    term: "Temperature",
    category: "ai",
    definition:
      "A setting that controls how creative or random an AI's responses are. Low temperature gives focused, predictable answers; high temperature gives more varied, creative ones.",
    example:
      "Set temperature to 0 for code generation — we want deterministic output, not creative writing.",
    relatedTerms: ["ai-llm", "ai-inference"],
  },
  {
    id: "ai-system-prompt",
    term: "System Prompt",
    category: "ai",
    definition:
      "Hidden instructions given to an AI model that define its personality, capabilities, and constraints — the user doesn't see it, but it shapes every response.",
    example:
      "The system prompt tells the model to always respond in JSON and never reveal internal tool names to the user.",
    relatedTerms: ["ai-prompt-engineering", "ai-guardrails"],
  },
  {
    id: "ai-streaming",
    term: "Streaming",
    category: "ai",
    definition:
      "Sending the AI's response word-by-word as it's generated, rather than waiting for the complete response. This makes the interface feel faster and more responsive.",
    example:
      "We enabled streaming so users see the answer appear in real time instead of staring at a loading spinner.",
    relatedTerms: ["ai-inference", "ai-tokens"],
  },
  {
    id: "ai-multimodal",
    term: "Multimodal",
    category: "ai",
    definition:
      "An AI model that can understand and generate multiple types of content — text, images, audio, video — not just text.",
    example:
      "The multimodal model can look at a screenshot of a UI and generate the code to build it.",
    relatedTerms: ["ai-llm", "ai-inference"],
  },
  {
    id: "ai-rlhf",
    term: "RLHF",
    category: "ai",
    definition:
      "Reinforcement Learning from Human Feedback — a training technique where humans rate the AI's responses, and those ratings are used to make the model's output better over time.",
    example:
      "RLHF is how they trained the model to refuse harmful requests while still being helpful for legitimate ones.",
    relatedTerms: ["ai-fine-tuning", "ai-llm"],
  },
  {
    id: "ai-guardrails",
    term: "Guardrails",
    category: "ai",
    definition:
      "Rules, filters, or checks placed around an AI model to prevent it from producing harmful, inaccurate, or off-topic responses.",
    example:
      "We added guardrails to ensure the model never outputs customer PII in its responses.",
    relatedTerms: ["ai-system-prompt", "ai-hallucination", "ai-eval"],
  },
  {
    id: "ai-eval",
    term: "Eval",
    category: "ai",
    definition:
      "Short for evaluation — a systematic test or benchmark used to measure how well an AI model performs on specific tasks, so you can track improvements or regressions.",
    example:
      "Before shipping the new prompt, we ran evals and confirmed accuracy went from 78% to 92%.",
    relatedTerms: ["ai-hallucination", "ai-guardrails", "ai-fine-tuning"],
  },

  // ─── Cursor-Specific ────────────────────────────────────────────────────────

  {
    id: "cursor-composer",
    term: "Composer",
    category: "cursor",
    definition:
      "The AI chat panel in Cursor where you have a conversation with the AI to write, edit, and understand code across your project.",
    example:
      "I opened Composer and asked it to refactor the authentication module — it edited five files in one go.",
    relatedTerms: ["cursor-agent-mode", "cursor-ask-mode", "cursor-plan-mode"],
  },
  {
    id: "cursor-agent-mode",
    term: "Agent Mode",
    category: "cursor",
    definition:
      "A Composer mode where the AI can autonomously search your codebase, read files, write code, run terminal commands, and use tools to complete complex tasks.",
    example:
      "I put Composer in Agent Mode and asked it to add dark mode — it found all the color references, created a theme config, and updated every component.",
    relatedTerms: ["cursor-composer", "cursor-plan-mode", "ai-agent"],
  },
  {
    id: "cursor-plan-mode",
    term: "Plan Mode",
    category: "cursor",
    definition:
      "A Composer mode where the AI explores the codebase and designs an implementation approach collaboratively with you before writing any code.",
    example:
      "I switched to Plan Mode first so we could agree on the approach before it started editing files.",
    relatedTerms: ["cursor-composer", "cursor-agent-mode", "cursor-ask-mode"],
  },
  {
    id: "cursor-ask-mode",
    term: "Ask Mode",
    category: "cursor",
    definition:
      "A read-only Composer mode where the AI can search and read your codebase to answer questions, but can't make any changes.",
    example:
      "I used Ask Mode to understand how the billing pipeline works before making any changes myself.",
    relatedTerms: ["cursor-composer", "cursor-agent-mode", "cursor-plan-mode"],
  },
  {
    id: "cursor-background-agent",
    term: "Background Agent",
    category: "cursor",
    definition:
      "A Cursor agent that runs in the cloud on its own virtual machine, working on tasks independently while you continue working on other things.",
    example:
      "I kicked off a Background Agent to migrate all our test files to the new framework while I worked on the feature.",
    relatedTerms: ["cursor-agent-mode", "cursor-subagents", "ai-agent"],
  },
  {
    id: "cursor-bugbot",
    term: "BugBot",
    category: "cursor",
    definition:
      "Cursor's automated code review bot that scans pull requests for bugs, security issues, and potential problems before humans review them.",
    example:
      "BugBot flagged a potential null pointer exception in the PR that the reviewers missed.",
    relatedTerms: ["git-pr", "cursor-autofix", "architecture-linting"],
  },
  {
    id: "cursor-tab",
    term: "Cursor Tab",
    category: "cursor",
    definition:
      "Cursor's inline code completion feature (also called Copilot++) that suggests multi-line code edits as you type, which you can accept with the Tab key.",
    example:
      "Cursor Tab autocompleted the entire function body after I wrote the signature — I just hit Tab.",
    relatedTerms: ["cursor-cmd-k", "cursor-composer"],
  },
  {
    id: "cursor-rules",
    term: "Rules",
    category: "cursor",
    definition:
      "Configuration files that give the AI persistent instructions about your project's conventions, architecture, and preferences so it follows them automatically.",
    example:
      "We added a rule telling Cursor to always use our internal logger instead of console.log.",
    relatedTerms: ["cursor-context-items", "cursor-skills", "cursor-cursorignore"],
  },
  {
    id: "cursor-context-items",
    term: "Context Items (@-mentions)",
    category: "cursor",
    definition:
      "References you add to a Composer prompt using the @ symbol to point the AI at specific files, folders, docs, URLs, or other resources.",
    example:
      "I added @schema.prisma to the prompt so the AI knew the exact database structure.",
    relatedTerms: ["cursor-composer", "cursor-rules", "cursor-notepads"],
  },
  {
    id: "cursor-skills",
    term: "Skills",
    category: "cursor",
    definition:
      "Reusable instruction files that teach the AI how to perform specific complex tasks, like setting up a project, running a migration, or following a deployment process.",
    example:
      "We wrote a skill for database migrations so any team member can ask the agent to create one correctly.",
    relatedTerms: ["cursor-rules", "cursor-agent-mode"],
  },
  {
    id: "cursor-notepads",
    term: "Notepads",
    category: "cursor",
    definition:
      "Persistent scratchpads in Cursor where you can save context, notes, or instructions that can be referenced in any Composer conversation with @.",
    example:
      "I keep our API design principles in a Notepad so I can @ it whenever I'm reviewing endpoint changes.",
    relatedTerms: ["cursor-context-items", "cursor-rules"],
  },
  {
    id: "cursor-multi-file-edit",
    term: "Multi-file Edit",
    category: "cursor",
    definition:
      "The ability for Cursor's AI to read and modify multiple files in a single operation, making coordinated changes across your codebase.",
    example:
      "Composer did a multi-file edit — it updated the type definition, the API handler, and the frontend component all at once.",
    relatedTerms: ["cursor-composer", "cursor-apply", "cursor-diff-view"],
  },
  {
    id: "cursor-apply",
    term: "Apply",
    category: "cursor",
    definition:
      "The action of taking code changes the AI has suggested and writing them into your actual files. You can review the diff before accepting.",
    example:
      "The agent proposed the fix and I clicked Apply — then I checked the diff to make sure it looked right.",
    relatedTerms: ["cursor-diff-view", "cursor-multi-file-edit"],
  },
  {
    id: "cursor-diff-view",
    term: "Diff View",
    category: "cursor",
    definition:
      "A side-by-side comparison showing exactly what the AI changed in a file, with additions highlighted in green and deletions in red.",
    example:
      "I always check the diff view before accepting changes — it's easy to spot if the AI removed something important.",
    relatedTerms: ["cursor-apply", "git-diff"],
  },
  {
    id: "cursor-mcp-server",
    term: "MCP Server",
    category: "cursor",
    definition:
      "An external tool or data source connected to Cursor via the Model Context Protocol, giving the AI access to things like databases, APIs, or third-party services.",
    example:
      "We connected a Datadog MCP server so the agent can search production logs during debugging.",
    relatedTerms: ["ai-mcp", "ai-tool-use", "cursor-agent-mode"],
  },
  {
    id: "cursor-canvas",
    term: "Canvas",
    category: "cursor",
    definition:
      "A live, interactive React application that the AI can generate and display alongside the chat, used for rich visualizations, dashboards, and analysis.",
    example:
      "The agent built a canvas showing a timeline of all the deploys and incidents from the past week.",
    relatedTerms: ["cursor-composer", "cursor-glass"],
  },
  {
    id: "cursor-glass",
    term: "Glass",
    category: "cursor",
    definition:
      "The name for Cursor's interface framework — the panels, editors, tabs, and visual components that make up the IDE experience.",
    example:
      "The new sidebar layout in Glass makes it easier to manage multiple open editors.",
    relatedTerms: ["cursor-canvas", "cursor-composer"],
  },
  {
    id: "cursor-subagents",
    term: "Subagents",
    category: "cursor",
    definition:
      "Smaller, specialized agents that a main agent can spawn to handle specific subtasks in parallel, like researching code, running tests, or exploring files.",
    example:
      "The agent launched three subagents — one to explore the auth code, one to check the tests, and one to read the docs.",
    relatedTerms: ["cursor-agent-mode", "cursor-background-agent", "ai-agent"],
  },
  {
    id: "cursor-hooks",
    term: "Hooks",
    category: "cursor",
    definition:
      "Custom scripts that automatically run at specific points during the agent's workflow, like before applying changes or after running a terminal command.",
    example:
      "We set up a hook that auto-runs the linter every time the agent edits a file.",
    relatedTerms: ["cursor-rules", "cursor-agent-mode"],
  },
  {
    id: "cursor-cmd-k",
    term: "Cmd+K (Inline Edit)",
    category: "cursor",
    definition:
      "A keyboard shortcut in Cursor that lets you select code and give the AI a quick instruction to edit it inline, without opening the full Composer.",
    example:
      "I selected the function, hit Cmd+K, and typed 'add error handling' — it wrapped everything in a try-catch.",
    relatedTerms: ["cursor-tab", "cursor-composer"],
  },
  {
    id: "cursor-max-mode",
    term: "Max Mode",
    category: "cursor",
    definition:
      "A premium option in Cursor that uses the most capable (and more expensive) AI models for complex tasks that need the highest quality output.",
    example:
      "I turned on Max Mode for the architecture refactor since it's a complex task that benefits from the best model.",
    relatedTerms: ["cursor-agent-mode", "ai-llm"],
  },
  {
    id: "cursor-cursorignore",
    term: "cursorignore",
    category: "cursor",
    definition:
      "A configuration file (like .gitignore) that tells Cursor which files or folders the AI should never read or modify, useful for sensitive data or generated files.",
    example:
      "We added the .env files to cursorignore so the AI never accidentally reads our API keys.",
    relatedTerms: ["cursor-rules", "cloud-secret-management"],
  },
  {
    id: "cursor-autofix",
    term: "Autofix",
    category: "cursor",
    definition:
      "A feature where Cursor automatically detects and fixes linter errors, type errors, or other code issues without you having to ask.",
    example:
      "Autofix caught the TypeScript error as soon as I saved the file and patched it immediately.",
    relatedTerms: ["architecture-linting", "cursor-bugbot"],
  },
  {
    id: "cursor-priompt",
    term: "Priompt",
    category: "cursor",
    definition:
      "Cursor's internal prompt priority system that intelligently manages which context gets included in the AI's prompt when there's too much information to fit.",
    example:
      "Priompt ensures the most relevant files get priority in the context window even when the codebase is huge.",
    relatedTerms: ["ai-context-window", "ai-tokens", "ai-prompt-engineering"],
  },
  {
    id: "cursor-nal",
    term: "NAL (New Agent Loop)",
    category: "cursor",
    definition:
      "The latest version of Cursor's agent architecture that handles how the AI thinks, plans, uses tools, and responds in a more capable and reliable way.",
    example:
      "Since we shipped NAL, agents are much better at recovering from errors mid-task.",
    relatedTerms: ["ai-agentic-loop", "cursor-agent-mode", "cursor-subagents"],
  },

  // ─── Dev Culture & Slang ────────────────────────────────────────────────────

  {
    id: "culture-bikeshedding",
    term: "Bikeshedding",
    category: "culture",
    definition:
      "Spending too much time debating trivial decisions (like naming or colors) while ignoring the important, complex ones.",
    example:
      "We spent 30 minutes arguing about the button color — let's stop bikeshedding and focus on the data model.",
    relatedTerms: ["culture-yak-shaving", "culture-kiss"],
  },
  {
    id: "culture-yak-shaving",
    term: "Yak Shaving",
    category: "culture",
    definition:
      "Getting stuck in a chain of prerequisite tasks that are increasingly unrelated to your original goal.",
    example:
      "I sat down to fix one test and ended up yak shaving — I had to update the test runner, which needed a new Node version, which broke the build tool...",
    relatedTerms: ["culture-bikeshedding", "sdlc-blocker"],
  },
  {
    id: "culture-rubber-ducking",
    term: "Rubber Ducking",
    category: "culture",
    definition:
      "Explaining your problem out loud (even to an inanimate object like a rubber duck) to help yourself think through it and find the solution.",
    example:
      "I was stuck for an hour, but as soon as I started rubber ducking the problem to a coworker, I realized the issue.",
    relatedTerms: ["cursor-ask-mode", "culture-code-smell"],
  },
  {
    id: "culture-cargo-culting",
    term: "Cargo Culting",
    category: "culture",
    definition:
      "Copying patterns or practices from elsewhere without understanding why they work, hoping they'll magically produce the same results.",
    example:
      "Don't just cargo cult Google's microservice architecture — they have 10,000 engineers and we have 12.",
    relatedTerms: ["culture-nih-syndrome", "culture-kiss"],
  },
  {
    id: "culture-nih-syndrome",
    term: "NIH Syndrome",
    category: "culture",
    definition:
      "Not Invented Here syndrome — the tendency to reject existing solutions and insist on building everything from scratch internally.",
    example:
      "We don't need to build our own auth system — that's NIH syndrome. Let's just use Auth0.",
    relatedTerms: ["culture-cargo-culting", "culture-yagni"],
  },
  {
    id: "culture-dry",
    term: "DRY",
    category: "culture",
    definition:
      "Don't Repeat Yourself — a principle that says every piece of knowledge or logic should exist in only one place in the codebase, to avoid inconsistency and maintenance headaches.",
    example:
      "That validation logic is copied in three places — we should DRY it up into a shared utility function.",
    relatedTerms: ["culture-kiss", "culture-yagni", "culture-refactor"],
  },
  {
    id: "culture-kiss",
    term: "KISS",
    category: "culture",
    definition:
      "Keep It Simple, Stupid — a principle that favors the simplest solution that works over a clever or complex one.",
    example:
      "You don't need a state machine for a toggle button — KISS, just use a boolean.",
    relatedTerms: ["culture-dry", "culture-yagni"],
  },
  {
    id: "culture-yagni",
    term: "YAGNI",
    category: "culture",
    definition:
      "You Aren't Gonna Need It — a principle that says don't build features or abstractions until you actually need them, not just because you think you might someday.",
    example:
      "Let's not add multi-language support right now — YAGNI. We can add it when we actually expand internationally.",
    relatedTerms: ["culture-kiss", "culture-dry", "sdlc-scope-creep"],
  },
  {
    id: "culture-refactor",
    term: "Refactor",
    category: "culture",
    definition:
      "Restructuring existing code to make it cleaner, more readable, or more maintainable without changing what it actually does.",
    example:
      "I'm going to refactor this file — the logic is correct but it's really hard to follow.",
    relatedTerms: ["sdlc-tech-debt", "culture-code-smell", "culture-dry"],
  },
  {
    id: "culture-code-smell",
    term: "Code Smell",
    category: "culture",
    definition:
      "A pattern in code that suggests something might be wrong or could be improved, even if it technically works — like a warning sign rather than a bug.",
    example:
      "A 500-line function is a major code smell — it probably needs to be broken into smaller pieces.",
    relatedTerms: ["culture-refactor", "sdlc-tech-debt", "culture-spaghetti-code"],
  },
  {
    id: "culture-spaghetti-code",
    term: "Spaghetti Code",
    category: "culture",
    definition:
      "Code that's so tangled and poorly structured that it's nearly impossible to follow or modify — like a plate of intertwined spaghetti.",
    example:
      "That module is pure spaghetti code — every function calls three others and there's no clear flow.",
    relatedTerms: ["culture-code-smell", "culture-refactor", "sdlc-tech-debt"],
  },
  {
    id: "culture-nuke-it-from-orbit",
    term: "Nuke It from Orbit",
    category: "culture",
    definition:
      "Completely deleting and rewriting something from scratch rather than trying to fix it, usually because the existing code is beyond saving.",
    example:
      "The legacy notification system is so broken, I say we nuke it from orbit and rebuild it properly.",
    relatedTerms: ["sdlc-greenfield", "culture-spaghetti-code", "sdlc-tech-debt"],
  },
  {
    id: "culture-ship-it",
    term: "Ship It",
    category: "culture",
    definition:
      "An enthusiastic declaration that code is ready to go live. It reflects the developer value of getting working software into users' hands quickly.",
    example:
      "Tests pass, reviews are approved — ship it!",
    relatedTerms: ["sdlc-shipping", "culture-lgtm", "devops-deploy"],
  },
  {
    id: "culture-lgtm",
    term: "LGTM",
    category: "culture",
    definition:
      "Looks Good To Me — a common approval comment on pull requests, signaling that the reviewer is happy with the changes.",
    example:
      "I left an LGTM on your PR — go ahead and merge whenever you're ready.",
    relatedTerms: ["git-pr", "culture-ship-it"],
  },
  {
    id: "culture-10x-engineer",
    term: "10x Engineer",
    category: "culture",
    definition:
      "A developer who is supposedly ten times more productive than average. Sometimes used sincerely, but often used sarcastically to poke fun at ego in tech culture.",
    example:
      "Sure, you could spend a week writing that by hand, or you could be a 10x engineer and let the AI agent do it in five minutes.",
    relatedTerms: ["culture-ship-it", "cursor-agent-mode"],
  },

  // ─── Cloud, Infra & Enterprise ──────────────────────────────────────────────

  {
    id: "cloud-cloud-native",
    term: "Cloud-native",
    category: "cloud",
    definition:
      "Software designed from the ground up to run in the cloud, taking advantage of cloud services like auto-scaling, managed databases, and serverless functions.",
    example:
      "Our cloud-native architecture means we don't manage any servers — everything runs on managed services.",
    relatedTerms: ["architecture-serverless", "devops-containerization", "cloud-on-prem"],
  },
  {
    id: "cloud-iac",
    term: "IaC",
    category: "cloud",
    definition:
      "Infrastructure as Code — the abbreviation for managing servers, networks, and cloud resources by writing configuration files rather than manual setup.",
    example:
      "With IaC, our entire production environment is defined in version-controlled config files.",
    relatedTerms: ["cloud-terraform", "devops-infrastructure-as-code"],
  },
  {
    id: "cloud-terraform",
    term: "Terraform",
    category: "cloud",
    definition:
      "A popular open-source tool for defining and provisioning cloud infrastructure using declarative configuration files.",
    example:
      "We use Terraform to manage our AWS resources — adding a new database is just a few lines of config.",
    relatedTerms: ["cloud-iac", "devops-infrastructure-as-code"],
  },
  {
    id: "cloud-vpc",
    term: "VPC",
    category: "cloud",
    definition:
      "Virtual Private Cloud — an isolated, private section of a cloud provider's network where you run your resources, controlling who can access what.",
    example:
      "The database is inside our VPC and isn't accessible from the public internet.",
    relatedTerms: ["cloud-region", "cloud-availability-zone"],
  },
  {
    id: "cloud-region",
    term: "Region",
    category: "cloud",
    definition:
      "A geographic area (like US East, EU West, or Asia Pacific) where a cloud provider operates data centers. You choose a region based on where your users are.",
    example:
      "We're deploying to the EU region so European customer data stays in Europe for GDPR compliance.",
    relatedTerms: ["cloud-availability-zone", "cloud-vpc", "architecture-latency"],
  },
  {
    id: "cloud-availability-zone",
    term: "Availability Zone",
    category: "cloud",
    definition:
      "An isolated data center within a cloud region. Running in multiple availability zones protects you from outages affecting a single facility.",
    example:
      "We run our databases across three availability zones so if one goes down, the others take over.",
    relatedTerms: ["cloud-region", "devops-uptime"],
  },
  {
    id: "cloud-cold-start",
    term: "Cold Start",
    category: "cloud",
    definition:
      "The delay that occurs when a serverless function hasn't been used recently and needs to initialize before handling a request.",
    example:
      "The first request after idle takes 2 seconds because of a cold start — after that it's under 100ms.",
    relatedTerms: ["cloud-warm-start", "architecture-serverless", "architecture-latency"],
  },
  {
    id: "cloud-warm-start",
    term: "Warm Start",
    category: "cloud",
    definition:
      "When a serverless function is already initialized and can handle requests immediately, without the initialization delay of a cold start.",
    example:
      "After the first request, subsequent calls get a warm start and respond in under 50ms.",
    relatedTerms: ["cloud-cold-start", "architecture-serverless"],
  },
  {
    id: "cloud-edge-function",
    term: "Edge Function",
    category: "cloud",
    definition:
      "A small piece of code that runs on servers distributed around the world, close to users, for ultra-low-latency operations like routing, auth checks, or personalization.",
    example:
      "We moved the geo-redirect logic to an edge function so users are routed to their local site instantly.",
    relatedTerms: ["architecture-edge-computing", "architecture-serverless", "architecture-cdn"],
  },
  {
    id: "cloud-environment-variable",
    term: "Environment Variable",
    category: "cloud",
    definition:
      "A configuration value stored outside the code (like API keys or database URLs) that can differ between environments (development, staging, production).",
    example:
      "The Stripe API key is stored as an environment variable so it's different in staging and production.",
    relatedTerms: ["cloud-secret-management", "devops-staging", "devops-production"],
  },
  {
    id: "cloud-secret-management",
    term: "Secret Management",
    category: "cloud",
    definition:
      "Securely storing and controlling access to sensitive data like API keys, passwords, and certificates so they're not exposed in code or logs.",
    example:
      "We use a secret management vault — developers never see the production database password directly.",
    relatedTerms: ["cloud-environment-variable", "cloud-rbac"],
  },
  {
    id: "cloud-dns",
    term: "DNS",
    category: "cloud",
    definition:
      "Domain Name System — the internet's phone book that translates human-readable domain names (like cursor.com) into the IP addresses computers use.",
    example:
      "The site is down because of a DNS misconfiguration — the domain is pointing to the old server.",
    relatedTerms: ["cloud-ssl-tls", "architecture-cdn"],
  },
  {
    id: "cloud-ssl-tls",
    term: "SSL/TLS",
    category: "cloud",
    definition:
      "Security protocols that encrypt data sent between a browser and a server, ensuring no one can intercept or tamper with it. The padlock icon in your browser means SSL/TLS is active.",
    example:
      "The SSL certificate expired and now users are seeing a security warning in their browser.",
    relatedTerms: ["cloud-dns", "cloud-secret-management"],
  },
  {
    id: "cloud-rate-limiting",
    term: "Rate Limiting",
    category: "cloud",
    definition:
      "Restricting how many requests a user or system can make in a given time period, to prevent abuse and protect server resources.",
    example:
      "We added rate limiting of 100 requests per minute per user so one customer can't overwhelm the API.",
    relatedTerms: ["architecture-api", "architecture-proxy", "sdlc-sla"],
  },
  {
    id: "cloud-egress",
    term: "Egress",
    category: "cloud",
    definition:
      "Data leaving a cloud provider's network. Cloud providers typically charge for egress (data going out) but not ingress (data coming in).",
    example:
      "Our egress costs tripled because the new feature streams video data from the cloud to users.",
    relatedTerms: ["cloud-region", "architecture-cdn"],
  },
  {
    id: "cloud-on-prem",
    term: "On-prem",
    category: "cloud",
    definition:
      "Short for on-premises — running software on servers that a company owns and manages in its own data center, rather than in the cloud.",
    example:
      "The bank requires on-prem deployment — they won't let their data leave their own data centers.",
    relatedTerms: ["cloud-self-hosted", "cloud-cloud-native"],
  },
  {
    id: "cloud-self-hosted",
    term: "Self-hosted",
    category: "cloud",
    definition:
      "A deployment model where the customer installs and runs the software on their own infrastructure, rather than using the vendor's cloud-hosted version.",
    example:
      "We offer a self-hosted option for enterprise customers who need to keep everything behind their firewall.",
    relatedTerms: ["cloud-on-prem", "cloud-multi-tenant"],
  },
  {
    id: "cloud-sso",
    term: "SSO",
    category: "cloud",
    definition:
      "Single Sign-On — a system that lets users log in once and access multiple applications without entering credentials again, commonly required by enterprise customers.",
    example:
      "They can't adopt us until we support SSO — their IT policy requires it for all tools.",
    relatedTerms: ["cloud-saml-scim", "cloud-rbac"],
  },
  {
    id: "cloud-saml-scim",
    term: "SAML/SCIM",
    category: "cloud",
    definition:
      "Standards for enterprise identity management. SAML handles single sign-on authentication; SCIM automates user provisioning and deprovisioning across tools.",
    example:
      "Once we set up SAML/SCIM, their employees are automatically granted access when they join and removed when they leave.",
    relatedTerms: ["cloud-sso", "cloud-rbac"],
  },
  {
    id: "cloud-rbac",
    term: "RBAC",
    category: "cloud",
    definition:
      "Role-Based Access Control — a security model where permissions are assigned to roles (like Admin, Editor, Viewer) rather than individual users.",
    example:
      "With RBAC, only users with the Admin role can delete workspaces — everyone else just gets read access.",
    relatedTerms: ["cloud-sso", "cloud-saml-scim", "cloud-secret-management"],
  },
  {
    id: "cloud-multi-tenant",
    term: "Multi-tenant",
    category: "cloud",
    definition:
      "A software architecture where a single instance of the application serves multiple customers (tenants), keeping their data separate but sharing the infrastructure.",
    example:
      "Our platform is multi-tenant — all customers share the same servers, but each team's data is completely isolated.",
    relatedTerms: ["cloud-self-hosted", "cloud-rbac", "cloud-sharding"],
  },
  {
    id: "cloud-byok",
    term: "BYOK",
    category: "cloud",
    definition:
      "Bring Your Own Key — a feature where enterprise customers use their own API keys for third-party services (like AI models), so their usage and data go through their own account.",
    example:
      "With BYOK, the customer's API requests go through their own OpenAI account, so they manage their own rate limits and billing.",
    relatedTerms: ["cloud-secret-management", "ai-llm"],
  },
  {
    id: "cloud-sharding",
    term: "Sharding",
    category: "cloud",
    definition:
      "Splitting a large database across multiple servers, where each server holds a portion (shard) of the data, to handle more data and traffic than a single server can.",
    example:
      "We shard our database by customer ID, so each shard only has data for a subset of customers.",
    relatedTerms: ["architecture-horizontal-scaling", "cloud-multi-tenant", "architecture-vertical-scaling"],
  },
];
