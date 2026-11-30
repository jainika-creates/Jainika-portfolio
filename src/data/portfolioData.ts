export interface ProfileInfo {
  name: string;
  headline: string;
  degree: string;
  college: string;
  academicYear: string;
  expectedGraduation: number;
  careerGoal: string;
  technicalInterests: string[];
  githubUrl: string;
  githubHandle: string;
  email: string;
  linkedinUrl: string;
  aboutParagraph: string;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Web Development'
  | 'AI and Machine Learning'
  | 'Developer Tools'
  | 'Software Engineering';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  evidenceLabel: string;
  evidenceUrl: string;
  note: string;
}

export type PrStatus = 'open' | 'merged' | 'closed' | 'unverified';

export interface SaiContribution {
  taskId: string;
  prNumber: number;
  title: string;
  prUrl: string;
  status: PrStatus;
  submitted: boolean;
  submittedAt: string;
  branch: string;
  issueRef?: string;
  modifications: string;
  filesChanged: string[];
  rationale: string;
  gitConcepts: string[];
  verificationSummary: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  displayName: string;
  repoOwner: string;
  category: 'Case Study' | 'Open-Source Fork' | 'Git & Sandbox Repo';
  isFork?: boolean;
  isCollaborator?: boolean;
  problemStatement: string;
  summary: string;
  technologies: string[];
  contribution: string;
  repoUrl: string;
  docsUrl: string;
  liveDemoUrl?: string;
  highlights: string[];
}

export interface CaseStudyDetail {
  projectId: string;
  title: string;
  subtitle: string;
  badge: string;
  repoUrl: string;
  readmeUrl: string;
  liveDemoUrl?: string;
  problemDefinition: string;
  solutionArchitecture: string;
  implementation: string[];
  techStack: string[];
  individualContribution: string;
  importantFeatures: string[];
}

export interface CertificateAchievement {
  id: string;
  title: string;
  issuer: string;
  level: 'Gold Level' | 'Silver Level';
  fileName: string;
  pdfPath: string;
  description: string;
}

export const PROFILE: ProfileInfo = {
  name: 'Jainika',
  headline: 'Software Engineering Student | Aspiring Software Engineer',
  degree: 'B.Tech',
  college: 'Newton School of Technology, Pune',
  academicYear: 'First Year',
  expectedGraduation: 2030,
  careerGoal: 'Software Engineer',
  technicalInterests: [
    'Web Development',
    'AI/ML',
    'Software Engineering',
  ],
  githubUrl: 'https://github.com/jainika-creates',
  githubHandle: 'jainika-creates',
  email: 'e26b07f0654@adypu.edu.in',
  linkedinUrl: 'https://www.linkedin.com/in/jainika-92b115429',
  aboutParagraph:
    'I am Jainika, a first-year B.Tech student at Newton School of Technology, Pune (Class of 2030), focused on building a strong engineering foundation toward a career as a Software Engineer. My technical interests include Web Development, Artificial Intelligence and Machine Learning (AI/ML), and disciplined Software Engineering practices such as reproducible testing and version control. Through my open-source contributions to S-AI-Projects/tips and collaborative full-stack exposure on GitHub, I prioritize clear documentation, verifiable checks, and dependable execution. I am eager to apply these fundamentals to real-world engineering challenges and internship opportunities.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Web Development',
  'AI and Machine Learning',
  'Developer Tools',
  'Software Engineering',
];

export const SKILLS: SkillItem[] = [
  // Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    evidenceLabel: 'S&AI PR #75 (work/R11-T040/check.py)',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/75',
    note: 'Authored automated subprocess and tempfile verification suites across R11-T031–R11-T040.',
  },
  {
    name: 'HTML5',
    category: 'Programming Languages',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    note: 'Built semantic multi-section layouts, SVG defs, and accessible markup.',
  },
  {
    name: 'CSS3',
    category: 'Programming Languages',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    note: 'Engineered responsive layouts, CSS variables, Grid/Flexbox cards, and dark-mode styling.',
  },
  {
    name: 'JavaScript',
    category: 'Programming Languages',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    note: 'Implemented DOM interactivity, validation, clipboard feedback, and UI filtering.',
  },
  {
    name: 'TypeScript (Codebase Exposure)',
    category: 'Programming Languages',
    evidenceLabel: 'shreyasahi1308-sudo/CodeX',
    evidenceUrl: 'https://github.com/shreyasahi1308-sudo/CodeX',
    note: 'Collaborator on a TypeScript monorepo spanning React frontend and Express API.',
  },

  // Web Development
  {
    name: 'React + TypeScript + Vite',
    category: 'Web Development',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    note: 'Component-based responsive portfolio architecture built and bundled with Vite.',
  },
  {
    name: 'Responsive UI & Accessibility',
    category: 'Web Development',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    note: 'Mobile-first breakpoints, semantic landmarks, ARIA labels, and high-contrast dark theme.',
  },
  {
    name: 'GitHub Pages Static Deployment',
    category: 'Web Development',
    evidenceLabel: 'jainika-creates/Jainika-portfolio',
    evidenceUrl: 'https://jainika-creates.github.io/Jainika-portfolio/',
    note: 'Automated CI/CD static site build and deployment via GitHub Actions.',
  },

  // AI and Machine Learning
  {
    name: 'Quantitative Alpha Research Foundations',
    category: 'AI and Machine Learning',
    evidenceLabel: 'WorldQuant BRAIN Challenge (Gold & Silver)',
    evidenceUrl: '#achievements',
    note: 'Earned Gold and Silver Level recognition in the WorldQuant BRAIN Challenge.',
  },
  {
    name: 'LLM Integration Exposure (FIGUROUT / CodeX)',
    category: 'AI and Machine Learning',
    evidenceLabel: 'shreyasahi1308-sudo/CodeX',
    evidenceUrl: 'https://github.com/shreyasahi1308-sudo/CodeX',
    note: 'Collaborated on a team repository integrating Google Gemma 4 with deterministic fallback.',
  },

  // Developer Tools
  {
    name: 'Git CLI & Internals',
    category: 'Developer Tools',
    evidenceLabel: 'S-AI-Projects/tips PRs #66–#75',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pulls?q=is%3Apr+author%3Ajainika-creates',
    note: 'Verified Git porcelain and plumbing behavior with isolated bare remotes and temp fixtures.',
  },
  {
    name: 'Automated Python Test Harnesses',
    category: 'Developer Tools',
    evidenceLabel: 'S&AI PR #72 (add_custom_editors.py)',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/72',
    note: 'Used py_compile, subprocess assertions, and negative-case flags to validate guides.',
  },
  {
    name: 'GitHub Pull Requests & Fork Workflows',
    category: 'Developer Tools',
    evidenceLabel: 'jainika-creates/tips',
    evidenceUrl: 'https://github.com/jainika-creates/tips',
    note: 'Managed 10+ task branches, issue references, and structured verification PR summaries.',
  },
  {
    name: 'Node.js & npm Scripts',
    category: 'Developer Tools',
    evidenceLabel: 'S&AI PR #66 (build-readme.js)',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/66',
    note: 'Regenerated documentation from JSON definitions via build-readme.js and Vite scripts.',
  },

  // Software Engineering
  {
    name: 'Branch Containment & History Recovery',
    category: 'Software Engineering',
    evidenceLabel: 'S&AI PR #66 (R11-T033)',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/66',
    note: 'git branch --contains, git reflog, git reset --hard HEAD@{1}, and git rev-parse.',
  },
  {
    name: 'Safe History Rewriting & Rebase on Pull',
    category: 'Software Engineering',
    evidenceLabel: 'S&AI PR #71 & PR #75',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/75',
    note: 'git push --force-with-lease vs --force, pull.rebase true, and branch.autosetuprebase.',
  },
  {
    name: 'Technical Documentation & JSON Schemas',
    category: 'Software Engineering',
    evidenceLabel: 'CodeX commit ff5b405 & S&AI PRs',
    evidenceUrl: 'https://github.com/shreyasahi1308-sudo/CodeX/commit/ff5b4057ff44c203894b379526262e31d03b30d4',
    note: 'Authored reproducible CLI guides, troubleshooting notes, and structured JSON evidence.',
  },
  {
    name: 'POSIX Path Quoting & Permissions Debugging',
    category: 'Software Engineering',
    evidenceLabel: 'S&AI PR #70 & PR #73',
    evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/73',
    note: 'Handled whitespace pathspecs with -- and reproduced unwritable HOME config errors.',
  },
];

export const SAI_CONTRIBUTIONS: SaiContribution[] = [
  {
    taskId: 'R11-T031',
    prNumber: 67,
    title:
      'R11-T031: Make the command example reproducible: Dry run. (any command that supports dry-run flag should do.)',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/67',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T031',
    issueRef: 'Fixes #4',
    modifications:
      'Added a complete, self-contained shell walkthrough in README.md demonstrating `git clean -fd --dry-run` with step-by-step setup (`git init -b main`, commits A/B/C, branch `topic`, untracked artifacts), plus an automated Python check and captured evidence under `work/R11-T031/`.',
    filesChanged: [
      'README.md',
      'work/R11-T031/check.py',
      'work/R11-T031/input.txt',
      'work/R11-T031/inputs.txt',
      'work/R11-T031/expected_output.txt',
      'work/R11-T031/expected_outputs.txt',
      'work/R11-T031/actual_output.txt',
      'work/R11-T031/actual_outputs.txt',
      'work/R11-T031/tool_versions.txt',
    ],
    rationale:
      'Standalone command snippets often omit exact preconditions or safety proof. Providing an end-to-end reproducible fixture verifies that `--dry-run` previews deletions without modifying untracked files or directories.',
    gitConcepts: [
      'git clean -fd --dry-run',
      'git init -b main',
      'Untracked file vs tracked tree state',
      'Non-destructive previewing',
    ],
    verificationSummary: 'python3 work/R11-T031/check.py & git diff --check passed',
  },
  {
    taskId: 'R11-T032',
    prNumber: 68,
    title: 'R11-T032: Show the Git state transition: Forcefully remove untracked directory',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/68',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T032',
    issueRef: 'Fixes #34',
    modifications:
      'Documented the before-and-after Git working-tree state transition for `git clean -f -d`, added `git clean -fd` to `tips.json` alternatives and regenerated `README.md`, and created a dynamic Python verification script in `work/R11-T032/`.',
    filesChanged: [
      'README.md',
      'tips.json',
      'work/R11-T032/README.md',
      'work/R11-T032/guide.md',
      'work/R11-T032/check.py',
      'work/R11-T032/input.txt',
      'work/R11-T032/expected_output.txt',
      'work/R11-T032/actual_output.txt',
      'work/R11-T032/tool_versions.txt',
    ],
    rationale:
      'Force-removing untracked directories is irreversible. Capturing object IDs dynamically before and after `git clean -f -d` proves tracked commits and `topic` branch state remain intact while untracked items (`untracked_dir/`, `scratch.txt`) are removed.',
    gitConcepts: [
      'git clean -f -d',
      'git clean -fd',
      'Dynamic object ID inspection',
      'Working tree vs committed index',
    ],
    verificationSummary: 'python3 work/R11-T032/check.py & git diff --check passed',
  },
  {
    taskId: 'R11-T033',
    prNumber: 66,
    title: 'R11-T033: Find out branches containing commit-hash',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/66',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T033',
    modifications:
      'Added recovery documentation for accidental branch deletion and hard resets to `tips.json`, regenerated `README.md` via `build-readme.js`, and added automated containment and recovery checks under `work/R11-T033/`.',
    filesChanged: [
      'README.md',
      'build-readme.js',
      'tips.json',
      'work/R11-T033/README.md',
      'work/R11-T033/guide.md',
      'work/R11-T033/check.py',
      'work/R11-T033/input.txt',
      'work/R11-T033/expected_output.txt',
      'work/R11-T033/actual_output.txt',
      'work/R11-T033/tool_versions.txt',
    ],
    rationale:
      'Developers inspecting branch containment (`git branch --contains`) often need to recover lost branch pointers or diagnose unreachable commits. Documenting `git reflog`, `git rev-parse`, and recovery boundaries prevents permanent work loss.',
    gitConcepts: [
      'git branch --contains / -a --contains',
      'git reflog',
      'git reset --hard HEAD@{1}',
      'git rev-parse <branch>^{tree}',
    ],
    verificationSummary: 'python3 work/R11-T033/check.py & git diff --check passed',
  },
  {
    taskId: 'R11-T034',
    prNumber: 69,
    title: 'R11-T034: Clarify local tag behavior',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/69',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T034',
    issueRef: 'Fixes #36',
    modifications:
      'Updated `tips.json` and `README.md` with explicit examples showing how `git tag` binds to current HEAD vs. a named commit (`git tag main-at-C main`), inspecting tags with `git show-ref --tags`, and pushing tags explicitly (`git push origin topic-at-B`), backed by `work/R11-T034/check.py`.',
    filesChanged: [
      'README.md',
      'tips.json',
      'work/R11-T034/check.py',
      'work/R11-T034/inputs.txt',
      'work/R11-T034/expected.txt',
      'work/R11-T034/actual.txt',
      'work/R11-T034/tool-versions.txt',
    ],
    rationale:
      'New contributors often assume `git tag` automatically syncs to remotes or follows branch moves. Clarifying local-first tag storage and explicit remote pushes prevents missing release tags.',
    gitConcepts: [
      'git tag <name> [commit]',
      'git switch',
      'git show-ref --tags',
      'git push origin <tag>',
    ],
    verificationSummary: 'python3 work/R11-T034/check.py passed with temp repo assertions',
  },
  {
    taskId: 'R11-T035',
    prNumber: 70,
    title: 'R11-T035: Handle Paths and Quoting Accurately — Stash Only Unstaged Changes',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/70',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T035 (stacked on R11-T034)',
    issueRef: 'Closes #37',
    modifications:
      'Added a dedicated guide in `README.md` for `git stash push --keep-index -- "release notes.txt" "sample data"`, explaining double-quoting for spaces, `--` option/pathspec separation, and selective path scoping, plus automated temp-repo checks in `work/R11-T035/`.',
    filesChanged: [
      'README.md',
      'work/R11-T035/check.py',
      'work/R11-T035/inputs.txt',
      'work/R11-T035/expected.txt',
      'work/R11-T035/actual.txt',
      'work/R11-T035/tool-versions.txt',
    ],
    rationale:
      'Unquoted spaces in paths cause shell word-splitting errors, and omitting `--` risks misinterpreting filenames as flags or revisions. The Python test proves staged changes remain in the index while only targeted unstaged edits are stashed.',
    gitConcepts: [
      'git stash push --keep-index',
      'Pathspec separation (--)',
      'Shell quoting for spaces',
      'Staged index vs working tree',
    ],
    verificationSummary: 'python3 work/R11-T035/check.py & git diff --check passed',
  },
  {
    taskId: 'R11-T036',
    prNumber: 71,
    title: 'R11-T036: Compare force push and force-with-lease',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/71',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T036 (stacked on R11-T035)',
    modifications:
      'Created a multi-repo simulation harness in `work/R11-T036/check.py` using a local bare remote (`remote.git`) and seeded working clones to compare `git push --force` against `git push --force-with-lease`, with captured inputs, expected outputs, actual outputs, and tool versions.',
    filesChanged: [
      'work/R11-T036/check.py',
      'work/R11-T036/inputs.txt',
      'work/R11-T036/expected.txt',
      'work/R11-T036/actual.txt',
      'work/R11-T036/versions.txt',
    ],
    rationale:
      '`git push --force` unconditionally overwrites unseen teammate commits on the remote. Demonstrating `--force-with-lease` against a bare remote fixture shows how Git rejects stale pushes when remote-tracking refs differ.',
    gitConcepts: [
      'git push --force-with-lease',
      'git push --force',
      'git init --bare',
      'Remote-tracking ref safety',
    ],
    verificationSummary: 'python3 work/R11-T036/check.py passed across bare remote fixture',
  },
  {
    taskId: 'R11-T037',
    prNumber: 73,
    title: 'R11-T037: Explain a real command failure: Make git case sensitive',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/73',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T037 (stacked on R11-T036)',
    issueRef: 'Fixes #39',
    modifications:
      'Added a troubleshooting example in `README.md` explaining permission-denied failures when running `git config --global core.ignorecase false` with an unwritable `HOME` directory, demonstrating remediation and writing an 8-check JSON-logged suite in `work/R11-T037/`.',
    filesChanged: [
      'README.md',
      'work/R11-T037/check.py',
      'work/R11-T037/inputs.txt',
      'work/R11-T037/expected.txt',
      'work/R11-T037/results.json',
      'work/R11-T037/versions.txt',
    ],
    rationale:
      'Real-world Git errors often stem from environment permissions rather than Git syntax. Reproducing the exact failure under a read-only `HOME` and verifying recovery teaches systematic diagnosis.',
    gitConcepts: [
      'git config --global core.ignorecase false',
      'Global ~/.gitconfig resolution',
      'POSIX directory permissions',
      'Branch topology validation',
    ],
    verificationSummary: 'All 8 automated checks passed (recorded in results.json)',
  },
  {
    taskId: 'R11-T038',
    prNumber: 72,
    title: 'R11-T038: Add executable check for custom editors guide',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/72',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T038 (stacked on R11-T037)',
    modifications:
      'Added an executable guide test at `tests/guides/add_custom_editors.py`, updated `tips.json` and `README.md` with test execution instructions, and built `work/R11-T038/check.py` to assert both normal success and deliberate failure when `--omit-decisive-command` is passed.',
    filesChanged: [
      'README.md',
      'tips.json',
      'tests/guides/add_custom_editors.py',
      'work/R11-T038/check.py',
      'work/R11-T038/inputs.json',
      'work/R11-T038/results.json',
    ],
    rationale:
      'Documentation tests must fail when the core command is missing; otherwise they give false confidence. Adding a negative-test flag verifies both `core.editor` configuration behavior and test sensitivity.',
    gitConcepts: [
      'git config --global core.editor',
      'Isolated temp repo verification',
      'Positive & negative test assertions',
    ],
    verificationSummary: 'py_compile, add_custom_editors.py, and check.py all passed',
  },
  {
    taskId: 'R11-T039',
    prNumber: 74,
    title: 'R11-T039: State the missing setup explicitly: Track upstream branch',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/74',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T039 (stacked on R11-T038)',
    modifications:
      'Updated `tips.json` and `README.md` to list explicit prerequisites for `git branch -u origin/mybranch` (existing repo, local branch, configured `origin`, fetched remote branch, active switch), and added an 8-check bare-remote test suite in `work/R11-T039/`.',
    filesChanged: [
      'README.md',
      'tips.json',
      'work/R11-T039/check.py',
      'work/R11-T039/inputs.json',
      'work/R11-T039/expected.json',
      'work/R11-T039/results.json',
      'work/R11-T039/versions.txt',
    ],
    rationale:
      '`git branch -u origin/mybranch` fails if the remote ref has not been fetched or the local branch does not exist yet. Explicitly stating prerequisites eliminates common onboarding confusion.',
    gitConcepts: [
      'git branch -u origin/mybranch',
      'git switch',
      'git fetch origin',
      'git diff --cached',
    ],
    verificationSummary: 'All 8 automated checks passed with local bare remote',
  },
  {
    taskId: 'R11-T040',
    prNumber: 75,
    title: 'R11-T040: Add a prediction-and-verification exercise: Always rebase instead of merge on pull',
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/75',
    status: 'open',
    submitted: true,
    submittedAt: '2026-11-16',
    branch: 'R11-T040',
    issueRef: 'Fixes #42',
    modifications:
      'Authored a worked prediction-and-verification exercise in `tips.json` and `README.md` explaining `pull.rebase true` and `git config --global branch.autosetuprebase always`, contrasting 3-way merge commits with linear commit replay and new SHA-1 hashes, backed by a 12-assertion suite in `work/R11-T040/`.',
    filesChanged: [
      'README.md',
      'tips.json',
      'work/R11-T040/check.py',
      'work/R11-T040/inputs.json',
      'work/R11-T040/expected.json',
      'work/R11-T040/results.json',
      'work/R11-T040/versions.txt',
    ],
    rationale:
      'Learners often memorize `pull.rebase` without understanding how rebasing rewrites parent pointers and SHA-1 commit IDs. The exercise asks learners to predict ancestry and verifies linear history via `file://` bare remote pulls.',
    gitConcepts: [
      'pull.rebase true',
      'branch.autosetuprebase always',
      '3-way merge vs linear rebase',
      'SHA-1 ancestry rewriting',
    ],
    verificationSummary: '12 out of 12 assertions passed in work/R11-T040/check.py',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jainika-portfolio',
    name: 'Jainika-portfolio',
    displayName: 'Personal Developer Portfolio (Jainika-portfolio)',
    repoOwner: 'jainika-creates',
    category: 'Case Study',
    problemStatement:
      'Present academic background, verified S&AI open-source contributions, GitHub projects, and achievements in a fast, accessible, zero-backend static web application.',
    summary:
      'Evolved from an initial HTML/CSS/JS static implementation (`4d134e6`) into a React 18 + TypeScript + Vite portfolio deployed on GitHub Pages with verified GitHub project and PR records.',
    technologies: ['React 18', 'TypeScript', 'Vite', 'HTML5', 'CSS3', 'JavaScript'],
    contribution:
      'Solo author & maintainer (`jainika-creates/Jainika-portfolio`) — authored initial static HTML/CSS/JS codebase (`4,846` lines) and rebuilt into modular TypeScript components.',
    repoUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    docsUrl: 'https://github.com/jainika-creates/Jainika-portfolio/blob/main/README.md',
    liveDemoUrl: 'https://jainika-creates.github.io/Jainika-portfolio/',
    highlights: [
      'Modular React + TypeScript components',
      'Automated GitHub Pages CI/CD deployment',
      'Verified evidence links across all sections',
    ],
  },
  {
    id: 'codex-figurout',
    name: 'CodeX',
    displayName: 'FIGUROUT — Career Discovery Platform (CodeX)',
    repoOwner: 'shreyasahi1308-sudo',
    category: 'Case Study',
    isCollaborator: true,
    problemStatement:
      'Indian students in Classes 9–12 often choose high-stakes academic streams (PCM, PCB, Commerce, Humanities) without transparent career matching, verified national exam roadmaps, or day-to-day role exposure.',
    summary:
      'A privacy-first, full-stack TypeScript monorepo combining a Holland RIASEC + Academic Stream scoring engine, 15+ Indian career roadmaps, interactive "Try Before You Choose" micro-simulations, SQLite persistence (`node:sqlite`), and Google Gemma 4 AI mentoring with deterministic fallback.',
    technologies: [
      'TypeScript',
      'React 18',
      'Vite',
      'Node.js',
      'Express',
      'SQLite (node:sqlite)',
      'Vitest',
      'Google Gemma 4 API',
    ],
    contribution:
      'Collaborator on the team repository (`shreyasahi1308-sudo/CodeX`); authored commit `ff5b405` updating and standardizing the Commerce career profile documentation (`README.md`) alongside teammates Shreya Sahi, Shatakshi Gupta, and Soham Birari.',
    repoUrl: 'https://github.com/shreyasahi1308-sudo/CodeX',
    docsUrl: 'https://github.com/shreyasahi1308-sudo/CodeX/blob/main/README.md',
    highlights: [
      'Monorepo workspaces (`apps/web` + `apps/api`)',
      'Transparent RIASEC assessment + 14/14 Vitest suite',
      'Server-side Gemma 4 integration with offline deterministic fallback',
    ],
  },
  {
    id: 'tips-fork',
    name: 'tips',
    displayName: 'S&AI Git Tips & Automated Verification Fork',
    repoOwner: 'jainika-creates',
    category: 'Open-Source Fork',
    isFork: true,
    problemStatement:
      'Community-sourced Git cheat sheets frequently lack reproducible setup steps, edge-case warnings, or automated tests proving the documented commands behave as claimed.',
    summary:
      'Fork of `S-AI-Projects/tips` containing 12 dedicated feature branches (`R11-T031`–`R11-T040`) with updated `tips.json`, regenerated `README.md`, Python `subprocess` verification harnesses, and structured JSON/text test evidence.',
    technologies: ['Git', 'Python 3', 'Node.js (build-readme.js)', 'JSON', 'Markdown'],
    contribution:
      'Maintained all task branches (`R11-T031` through `R11-T040`) and submitted 10 verified pull requests (`#66`–`#75`) upstream to `S-AI-Projects/tips`.',
    repoUrl: 'https://github.com/jainika-creates/tips',
    docsUrl: 'https://github.com/jainika-creates/tips/blob/master/README.md',
    highlights: [
      '10 upstream PRs (#66–#75) backed by reproducible temp-repo tests',
      'Automated positive & negative guide test (`tests/guides/add_custom_editors.py`)',
    ],
  },
  {
    id: 'minigit-fork',
    name: 'minigit',
    displayName: 'minigit (Git Internals in Python Fork)',
    repoOwner: 'jainika-creates',
    category: 'Open-Source Fork',
    isFork: true,
    problemStatement:
      'Understanding how Git stores blobs, trees, commits, SHA-1 hashes, and staging areas internally is difficult when only using high-level porcelain commands.',
    summary:
      'Fork of the dependency-free Python `minigit` repository implementing real Git object storage, `init`, `add`, `commit`, `status`, `cat-file`, `rev-parse`, and `archive` commands.',
    technologies: ['Python', 'Git Object Store', 'SHA-1 Content Addressing', 'CLI'],
    contribution:
      'Forked upstream repository for studying Git plumbing internals and Python CLI architecture (no original commits pushed on `main` yet).',
    repoUrl: 'https://github.com/jainika-creates/minigit',
    docsUrl: 'https://github.com/jainika-creates/minigit/blob/main/README.md',
    highlights: [
      'Studies SHA-1 object store, `write-tree`, and `commit-tree` architecture',
      'Includes `docs/ARCHITECTURE.md` and `docs/internals-walkthrough.md`',
    ],
  },
  {
    id: 'elephant',
    name: 'elephant',
    displayName: 'elephant (Collaborative Git Workflow Exercise)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Practice multi-contributor directory structuring, staging, and clean commit authorship in a shared Git repository.',
    summary:
      'A lightweight collaborative Git exercise repository containing contributor-scoped files (`ajay/panipuri`, `jainika/unclechips`) used to practice commits and repository structure.',
    technologies: ['Git', 'GitHub'],
    contribution:
      'Created repository and authored commit `251e5b3` adding contributor paths and initial history.',
    repoUrl: 'https://github.com/jainika-creates/elephant',
    docsUrl: 'https://github.com/jainika-creates/elephant',
    highlights: ['Multi-contributor path layout', 'Verified commit `251e5b3`'],
  },
  {
    id: 'gitlearning',
    name: 'gitlearning',
    displayName: 'gitlearning (Git Fundamentals Sandbox)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Establish a clean remote repository baseline for practicing Git initialization, commits, and Markdown documentation.',
    summary:
      'Foundational Git learning repository initialized with `README.md` (`8a48657`) to practice remote syncing and GitHub workflow basics.',
    technologies: ['Git', 'GitHub', 'Markdown'],
    contribution:
      'Solo author — initialized repository and committed `README.md` (`8a48657`).',
    repoUrl: 'https://github.com/jainika-creates/gitlearning',
    docsUrl: 'https://github.com/jainika-creates/gitlearning/blob/main/README.md',
    highlights: ['Initial `main` branch setup', 'Markdown README initialization'],
  },
  {
    id: 'website',
    name: 'website',
    displayName: 'website (Web Development Starter Repository)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Create a dedicated GitHub repository space for early-stage web development experiments ("this is website").',
    summary:
      'Repository initialized on GitHub as a starter workspace for web development practice (no source files pushed yet).',
    technologies: ['GitHub'],
    contribution:
      'Repository owner — created and configured the public GitHub repository metadata.',
    repoUrl: 'https://github.com/jainika-creates/website',
    docsUrl: 'https://github.com/jainika-creates/website',
    highlights: ['Public repo initialized Oct 29, 2026', 'Starter repository'],
  },
  {
    id: 's-ai-padho',
    name: 's-ai_padho',
    displayName: 's-ai_padho (S&AI Learning Workspace)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Organize a dedicated repository space for S&AI coursework exercises and collaborative study materials.',
    summary:
      'Public S&AI academic repository initialized under `jainika-creates` for coursework tracking (no source files pushed yet).',
    technologies: ['GitHub'],
    contribution:
      'Repository owner — provisioned the public repository for S&AI study tracking.',
    repoUrl: 'https://github.com/jainika-creates/s-ai_padho',
    docsUrl: 'https://github.com/jainika-creates/s-ai_padho',
    highlights: ['Initialized Oct 4, 2026', 'Coursework workspace container'],
  },
  {
    id: 'demo',
    name: 'DEMO',
    displayName: 'DEMO (GitHub Repository Onboarding)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Verify GitHub account setup and repository creation workflows during initial first-year onboarding.',
    summary:
      'First public repository created on the `jainika-creates` account on September 24, 2026 to test GitHub repository provisioning (empty starter repo).',
    technologies: ['GitHub'],
    contribution:
      'Repository owner — created initial public sandbox repository.',
    repoUrl: 'https://github.com/jainika-creates/DEMO',
    docsUrl: 'https://github.com/jainika-creates/DEMO',
    highlights: ['Account milestone: Sep 24, 2026'],
  },
  {
    id: 'hello',
    name: 'hello',
    displayName: 'hello (Hello World Repository Placeholder)',
    repoOwner: 'jainika-creates',
    category: 'Git & Sandbox Repo',
    problemStatement:
      'Provide a minimal public repository target for testing Git CLI remote commands and GitHub repository creation.',
    summary:
      'Minimal public repository created on October 4, 2026 during early Git CLI and GitHub remote workflow practice (empty starter repo).',
    technologies: ['GitHub'],
    contribution:
      'Repository owner — created and maintained public placeholder repository.',
    repoUrl: 'https://github.com/jainika-creates/hello',
    docsUrl: 'https://github.com/jainika-creates/hello',
    highlights: ['Initialized Oct 4, 2026'],
  },
];

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    projectId: 'jainika-portfolio',
    title: 'Case Study 01 — Jainika-portfolio (Developer Portfolio Engineering)',
    subtitle: 'Solo-Built React, TypeScript & Vite Portfolio with GitHub Pages CI/CD',
    badge: '100% Solo Authored',
    repoUrl: 'https://github.com/jainika-creates/Jainika-portfolio',
    readmeUrl: 'https://github.com/jainika-creates/Jainika-portfolio/blob/main/README.md',
    liveDemoUrl: 'https://jainika-creates.github.io/Jainika-portfolio/',
    problemDefinition:
      'Replace an initial placeholder HTML/CSS/JS prototype containing inaccurate details with an authentic, maintainable, dark-themed engineering portfolio strictly grounded in verified GitHub repositories, S&AI PRs, and academic credentials.',
    solutionArchitecture:
      'Built as a modular React 18 + TypeScript + Vite single-page application (`src/components/*` backed by a typed data store in `src/data/portfolioData.ts`), configured with relative asset paths (`base: "./"`) and automated GitHub Actions deployment to GitHub Pages.',
    implementation: [
      'Preserved useful interactive UX patterns from the initial repo (`4d134e6`) — mobile navigation drawer, active scrollspy, category filters, copy-to-clipboard feedback, validated contact form, and modal previews — while removing fabricated widgets.',
      'Structured dedicated sections for About Me, Categorized Skills with evidence links, S&AI Contributions timeline/cards, 10 GitHub Projects + Case Studies, Education, Achievements & Certificates, and Contact.',
      'Verified TypeScript strict compilation (`tsc -b`), Vite production bundling, and HTTP 200 status across all GitHub links.',
    ],
    techStack: ['React 18', 'TypeScript', 'Vite', 'HTML5', 'CSS3', 'GitHub Actions', 'GitHub Pages'],
    individualContribution:
      'Sole creator and maintainer across both the initial static prototype (`4d134e6`) and the production React/TypeScript rebuild.',
    importantFeatures: [
      'Real-time PR status & keyword filtering across all 10 S&AI contributions (`R11-T031`–`R11-T040`)',
      'Skill category filtering where every skill links directly to verified GitHub code or PRs',
      'Safe PDF certificate modal previewer that detects missing local PDFs instead of showing broken 404s',
      'Automated GitHub Pages deployment workflow on every push to `main`',
    ],
  },
  {
    projectId: 'codex-figurout',
    title: 'Case Study 02 — CodeX / FIGUROUT (Career Discovery Platform)',
    subtitle: 'Full-Stack TypeScript Monorepo with React, Express, SQLite & Google Gemma 4',
    badge: 'Team Collaborator Repo',
    repoUrl: 'https://github.com/shreyasahi1308-sudo/CodeX',
    readmeUrl: 'https://github.com/shreyasahi1308-sudo/CodeX/blob/main/README.md',
    problemDefinition:
      'High-school students in India (Classes 9–12) face high-stakes stream choices (Science PCM/PCB, Commerce, Humanities) without structured career exposure, verified national exam roadmaps, or privacy-preserving exploration tools.',
    solutionArchitecture:
      'Organized as an npm workspaces TypeScript monorepo (`apps/web` + `apps/api`). The React 18 + Vite frontend communicates over typed API clients with an Express backend powered by Node.js native `node:sqlite`, a deterministic Holland RIASEC scoring engine (`engine/recommender.ts`), and an optional server-side Hugging Face Router client for Google Gemma 4 (`gemma-4-31B-it:novita`).',
    implementation: [
      'Backend (`apps/api`): Express REST routes (`/api/health`, careers, assessments, activities, saved bookmarks), `node:sqlite` schema & seed scripts, deterministic RIASEC scorer, and 14 Vitest integration/unit tests.',
      'Frontend (`apps/web`): 4-step career assessment wizard, side-by-side career comparison matrix, "Try Before You Choose" micro-simulations, bookmarks drawer, and "Ask Gemma" mentor interface.',
      'Security & Resilience: Server-side `HF_TOKEN` isolation via `.env` and automatic deterministic fallback if AI inference is offline or unconfigured.',
    ],
    techStack: [
      'TypeScript',
      'React 18',
      'Vite',
      'Node.js v22+/v26',
      'Express',
      'SQLite (node:sqlite)',
      'Zod',
      'Vitest',
      'Google Gemma 4',
    ],
    individualContribution:
      'Collaborator on the shared repository (`shreyasahi1308-sudo/CodeX`). Authored commit `ff5b405` ("Update Commerce career profiles formatting" in `README.md`), refining the Commerce stream career documentation. Core application scaffolding, UI redesign, and Gemma 4 integration were built by teammates Shreya Sahi, Shatakshi Gupta, and Soham Birari.',
    importantFeatures: [
      'Holland RIASEC + academic stream transparent matching engine',
      '15+ Indian career profiles covering PCM, PCB, Commerce, Humanities/Law, and Design',
      '5-minute "Try Before You Choose" experiential micro-simulations',
      'Minor-friendly privacy model with zero mandatory login or PII collection',
    ],
  },
];

export const CERTIFICATES: CertificateAchievement[] = [
  {
    id: 'wq-gold',
    title: 'Gold Level — WorldQuant BRAIN Challenge',
    issuer: 'WorldQuant BRAIN',
    level: 'Gold Level',
    fileName: 'WorldQuant Challenge Gold Certificate.pdf',
    pdfPath: './certificates/WorldQuant%20Challenge%20Gold%20Certificate.pdf',
    description:
      'Awarded Gold Level recognition in the WorldQuant BRAIN Challenge for quantitative modeling and alpha research performance.',
  },
  {
    id: 'wq-silver',
    title: 'Silver Level — WorldQuant BRAIN Challenge',
    issuer: 'WorldQuant BRAIN',
    level: 'Silver Level',
    fileName: 'WorldQuant Challenge Silver Certificate.pdf',
    pdfPath: './certificates/WorldQuant%20Challenge%20Silver%20Certificate.pdf',
    description:
      'Awarded Silver Level recognition in the WorldQuant BRAIN Challenge for quantitative strategy formulation and research execution.',
  },
];
