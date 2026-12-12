import type { CaseStudy } from '../types/project'

/*
 * Sources:
 * - "contributions" come from Jester's resume (his own claims about his work).
 * - Features, technologies, and implementation notes were verified by inspecting
 *   the source code on 2026-10-16:
 *     Kapital: C:\xampp\htdocs\KAPITALCapstone (local version; the public CAPSTONE_Kapital repo is outdated)
 *     TARAKI:  C:\xampp\htdocs\Taraki(2025)\KapitalxTaraki (commit bef6faf + local changes)
 * - TARAKI is limited to general, publicly appropriate details (no internal
 *   documents, API details, credentials, or stakeholder information).
 * - Katha (E:\Projects\Project-Organizer, version 1.0.1, re-inspected 2026-12-12) and
 *   Galaw (E:\Projects\Fitness, inspected 2026-12-05) are solo projects, so their
 *   contributions describe the whole app. Their test counts come from running the suites.
 * - Katha's release status also comes from its GitHub releases (v1.0.0 on 2026-12-05, v1.0.1 on
 *   2026-12-12), and the installer's signature was checked (not signed). Its screenshots show 0.9.0.
 * - Kapital and TARAKI repository links are intentionally omitted at Jester's request;
 *   Katha and Galaw link to their public repositories (ProjectSummary.repoUrl).
 */

export const caseStudies: CaseStudy[] = [
  {
    slug: 'kapital',
    overview:
      'A startup ecosystem platform for the Cordillera region, built in partnership with TARAKI-CAR. It gives entrepreneurs, investors, and job seekers separate workflows for finding and working with each other. It began as my team’s capstone project at the University of the Cordilleras, and I continued developing it during my internship.',
    purpose: [
      'Kapital aims to give the region’s entrepreneurs, investors, and job seekers one place to find each other.',
      'Entrepreneurs publish startup profiles and recruit team members. Investors browse startups and get matched with ones that fit their preferences. Job seekers find roles at startups and apply directly.',
    ],
    roleContext:
      'Team project. I was team lead and worked across the frontend, the backend, and the database.',
    contributions: [
      'Designed the relational MySQL database behind user profiles, startups, investor preferences, messaging, and notifications.',
      'Implemented role-based authentication and authorization, and create, read, update, and delete (CRUD) functionality for startup and user management.',
      'Built startup discovery, investor preference matching, messaging, and notification features.',
      'Coordinated development tasks with team members and debugged issues through repeated testing.',
    ],
    technologyGroups: [
      { label: 'Backend', items: ['PHP', 'MySQL'] },
      { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS (some pages)'] },
      { label: 'Integrations', items: ['OpenAI Chat Completions API'] },
      { label: 'Environment', items: ['XAMPP (Apache, PHP, MySQL)', 'Git'] },
    ],
    implementation: [
      {
        title: 'Role checks on the server',
        body: 'Every account is an entrepreneur, investor, or job seeker, and there is a separate administrator role. Role-specific pages check the signed-in user’s role on the server and redirect anyone without access, so access rules don’t rely on hiding links in the interface.',
      },
      {
        title: 'Weighted investor matchmaking',
        body: 'Investors set preferred industries, locations, and funding stages. The matchmaking code scores each startup against those preferences and combines them into one match score, weighting funding stage at 40%, industry at 35%, and location at 25%. Separate matchmaking modules pair founders with potential co-founders and job seekers with startups.',
      },
      {
        title: 'Guarding against injection and unsafe output',
        body: 'Most database queries that include user input use prepared statements with bound parameters; the startup filter queries escape their input instead. User-supplied text is escaped with htmlspecialchars before it is rendered, to prevent cross-site scripting.',
      },
      {
        title: 'Review before content goes live',
        body: 'New startups appear in discovery only after an administrator approves them. Users can also verify their accounts by uploading documents, which administrators review from the admin panel.',
      },
      {
        title: 'Tracking AI usage',
        body: 'The AI startup advisor sends requests to the OpenAI Chat Completions API. Because each request has a cost, the app records how many tokens each user consumes, and a per-user daily limit is configured.',
      },
    ],
    features: [
      {
        name: 'Role-based accounts',
        description:
          'Sign-up as an entrepreneur, investor, or job seeker, with role-specific pages.',
        status: 'implemented',
      },
      {
        name: 'Startup profiles',
        description: 'Create, edit, and delete startup profiles, published after admin approval.',
        status: 'implemented',
      },
      {
        name: 'Startup discovery',
        description:
          'Browse approved startups and filter by industry, location, and funding stage.',
        status: 'implemented',
      },
      {
        name: 'Matchmaking',
        description:
          'Investor–startup, co-founder, and job seeker–startup matching from saved preferences.',
        status: 'implemented',
      },
      {
        name: 'Jobs and applications',
        description: 'Post jobs, apply, review applicants, and track application status.',
        status: 'implemented',
      },
      {
        name: 'Messaging',
        description:
          'Direct messages between users, with options to mute or archive conversations.',
        status: 'implemented',
      },
      {
        name: 'Notifications',
        description: 'Alerts for messages, matches, application updates, and verification results.',
        status: 'implemented',
      },
      {
        name: 'Account verification',
        description: 'Document upload with administrator review.',
        status: 'implemented',
      },
      {
        name: 'Admin panel',
        description:
          'Manage users, approve startups, review verification requests, and handle support tickets.',
        status: 'implemented',
      },
      {
        name: 'AI startup advisor',
        description:
          'Business guidance for entrepreneurs, powered by the OpenAI API. Needs an API key to run.',
        status: 'implemented',
      },
      {
        name: 'Resume builder with AI helper',
        description: 'The pages exist but are not yet linked from the main interface.',
        status: 'partial',
      },
    ],
    screenshots: [
      {
        basePath: 'assets/projects/kapital/kapital-landing',
        width: 1600,
        height: 819,
        alt: 'Kapital landing page with the headline “Connecting Innovation in the Cordillera Region” over a photo of rice terraces, and Login and Sign Up buttons.',
        caption: 'Landing page. Kapital is co-branded with TARAKI, its partner consortium.',
      },
      {
        basePath: 'assets/projects/kapital/kapital-startup-showcase',
        width: 1600,
        height: 821,
        alt: 'Startup Showcase page for a signed-in user, with a sidebar for Startups, Co-Founders, Investors, and Job Seekers, filters for industry, location, and startup stage, and a row of startup cards.',
        caption: 'Startup discovery, with filters and role-based navigation in the sidebar.',
      },
      {
        basePath: 'assets/projects/kapital/kapital-about',
        width: 1600,
        height: 815,
        alt: 'Kapital About page showing the Kapital and TARAKI logos and a “What is Kapital?” description.',
        caption: 'About page describing the platform’s purpose.',
      },
    ],
    challenges: [
      {
        title: 'Matching with incomplete preferences',
        body: 'Not every investor fills in every preference. The scoring code checks for missing preferences instead of assuming every field is set, so a partly completed profile doesn’t break matching.',
      },
      {
        title: 'Keeping AI costs visible',
        body: 'Every AI request costs money, so the app stores each user’s token usage in the database. That record is the basis for a per-user daily limit, which is configured but not yet enforced.',
      },
    ],
    statusDetail:
      'Kapital runs locally on XAMPP (Apache, PHP, and MySQL). It is not publicly deployed, so there is no live demo.',
    limitations: [
      'The messages page doesn’t update live; new messages appear when the page reloads.',
      'Forms do not use CSRF tokens yet. These should be added before any public deployment.',
      'AI features need an OpenAI API key. Token usage is recorded, but the daily per-user limit is not enforced yet.',
      'The resume builder is not yet linked from the main interface.',
      'Test and debugging scripts sit alongside the application code and should be separated before deployment.',
    ],
  },
  {
    slug: 'taraki',
    overview:
      'A web platform for TARAKI-CAR, a technology and innovation consortium, built under the University of the Cordilleras Innovation and Technology Transfer Office (UC InTTO). I led the development team during my internship, then returned in a project-based role to test and refine the website before turnover.',
    purpose: [
      'TARAKI-CAR (the Technological Consortium for Awareness, Readiness, and Advancement of Knowledge in Innovation) supports the startup ecosystem in the Cordillera region.',
      'The website gives the consortium a public home for its programs, events, and ecosystem, and gives entrepreneurs and investors accounts for creating startup profiles, finding each other, and communicating.',
    ],
    roleContext:
      'Team project under UC InTTO. I was team lead and full-stack developer during my internship (May to August 2025), then returned in a project-based role (October to December 2025).',
    contributions: [
      'Built the full-stack platform with React, Node.js, and MySQL, and integrated the frontend with the backend.',
      'Deployed backend services on Railway and migrated project resources to the hosting environment.',
      'Took part in technical meetings and planning with the project team.',
      'Tested the website for usability, navigation, responsiveness, and user experience.',
      'Created feedback forms with Google Forms, consolidated stakeholder feedback, and refined functionality and content based on validated feedback.',
      'Prepared feedback reports and coordinated with project staff on technical requirements and the final website turnover.',
    ],
    technologyGroups: [
      { label: 'Frontend', items: ['React', 'React Router', 'Tailwind CSS'] },
      { label: 'Backend', items: ['Node.js', 'Express'] },
      { label: 'Database', items: ['MySQL'] },
      { label: 'Deployment and feedback', items: ['Railway (backend)', 'Google Forms'] },
    ],
    implementation: [
      {
        title: 'Separate frontend and API',
        body: 'The React frontend communicates with a Node.js and Express API, which reads and writes a MySQL database. Keeping the two apart allowed the backend to be deployed on its own, on Railway.',
      },
      {
        title: 'Interfaces by role',
        body: 'Entrepreneurs, investors, and administrators each have their own dashboard. Pages that need an account are wrapped in a protected route that checks for a signed-in user.',
      },
      {
        title: 'A feedback loop before turnover',
        body: 'In the project-based phase, I tested the site, collected stakeholder feedback through Google Forms, consolidated it into recommended improvements, and refined the site based on the feedback that was validated.',
      },
    ],
    features: [
      {
        name: 'Public information pages',
        description:
          'Programs, events, the startup ecosystem, and partner technology business incubators.',
        status: 'implemented',
      },
      {
        name: 'Accounts by role',
        description: 'Separate dashboards for entrepreneurs, investors, and administrators.',
        status: 'implemented',
      },
      {
        name: 'Startup profiles',
        description: 'Create and edit startup profiles and view other startups.',
        status: 'implemented',
      },
      {
        name: 'Search and matches',
        description: 'Search for users and startups, and view suggested matches.',
        status: 'implemented',
      },
      {
        name: 'Messaging and notifications',
        description: 'Direct messages between users and in-app notifications.',
        status: 'implemented',
      },
    ],
    screenshots: [
      {
        basePath: 'assets/projects/taraki/taraki-homepage',
        width: 1600,
        height: 768,
        alt: 'TARAKI website homepage with the TARAKI logo over a photo of an event, a search bar for users and startups, and Home, Ecosystem, and About menus.',
        caption: 'Homepage, with search for users and startups in the navigation bar.',
      },
    ],
    challenges: [
      {
        title: 'Moving the backend to hosting',
        body: 'Taking the backend from local development to Railway meant migrating project resources and configuring the hosting environment so the frontend and API could work together outside a local machine.',
      },
      {
        title: 'Turning feedback into changes',
        body: 'Feedback came from several stakeholders. I consolidated it first, then refined the site only on feedback that had been validated, so changes stayed focused on real issues.',
      },
    ],
    statusDetail:
      'The website is not deployed as a live site, so there is no public demo. Backend services were deployed to Railway during development, and my project-based role ended with the final website turnover in December 2025.',
    limitations: [
      'No public demo is available.',
      'Source code and internal project documents are not shared, in line with the project’s publication restrictions.',
    ],
  },
  {
    slug: 'katha',
    overview:
      'A free, local-first Windows desktop app for organizing projects, tasks, notes, and deadlines. All data stays on the computer: there is no account, subscription, or internet connection, and the app never goes online. I designed and built it on my own.',
    purpose: [
      'Most project tools keep your work on someone else’s server and need an account and a connection. Katha keeps everything in local files on your own computer and still gives you projects, tasks, notes, a board, a calendar, and reminders in one place.',
      'Because there is no server to fall back on, the app itself has to protect the data: against crashes, bad imports, failed upgrades, and accidental deletion.',
    ],
    roleContext:
      'Solo project, started in October 2026 and first released in December 2026. I wrote the requirements, 31 architecture decision records, the code, and the tests.',
    contributions: [
      'Designed a three-layer Electron architecture in which the interface has no access to Node.js or the file system and talks to the main process only through a typed, validated bridge.',
      'Built the data layer on SQLite, with one database file per profile, forward-only migrations, verified snapshots, and password-encrypted backups.',
      'Built the React interface: Today dashboard, task list and table, Kanban board, calendar, a visual Markdown note editor, command palette, and light and dark themes.',
      'Added recurring tasks, and reminders that arrive as Windows notifications even with the window closed, through a tray icon.',
      'Wrote unit, persistence, component, end-to-end, and accessibility tests, and documented each major design choice in an architecture decision record.',
      'Packaged the app as a per-user Windows installer that needs no administrator rights, and published it with release notes on GitHub and its own website.',
    ],
    technologyGroups: [
      { label: 'Desktop', items: ['Electron', 'electron-vite', 'electron-builder'] },
      { label: 'Interface', items: ['React', 'TypeScript', 'TipTap (note editor)'] },
      { label: 'Data', items: ['SQLite', 'SQLite3 Multiple Ciphers', 'Zod'] },
      { label: 'Testing', items: ['Vitest', 'React Testing Library', 'Playwright', 'axe-core'] },
    ],
    implementation: [
      {
        title: 'An untrusted interface',
        body: 'The React interface runs in a sandboxed window with context isolation and no Node.js. It can only call a fixed list of named, frozen functions. In the main process, every message has its sender checked and its payload validated against a Zod schema, which rejects unknown fields, before any service runs. The interface never receives or sends a file path.',
      },
      {
        title: 'One database per profile',
        body: 'Each profile is its own SQLite file, so profiles can’t leak into each other and a damaged file affects only one profile. Business rules such as progress, dates, and sorting are pure functions, and services take their database and clock as parameters, so they run in plain unit tests without Electron.',
      },
      {
        title: 'Upgrades that can’t lose data',
        body: 'Schema changes are forward-only migrations, each run in a transaction. Before any migration, the app copies the database with SQLite’s backup API and verifies the copy with an integrity check. If a migration fails, nothing changes and the copy remains. A database from a newer version is refused, not rewritten.',
      },
      {
        title: 'Encrypted backups',
        body: 'Backups can be encrypted with a password the user chooses, using the SQLCipher scheme; a backup without one needs a confirmation. A backup can be test-restored, or restored as a new profile, without touching existing data. The app also keeps verified daily copies for the last 7 days.',
      },
      {
        title: 'Nothing goes online',
        body: 'There is no telemetry, analytics, remote content, or update check. A strict Content Security Policy blocks remote sources, fonts and icons are bundled, and links in notes open in the system browser only if they use http, https, or mailto.',
      },
      {
        title: 'Recurring tasks that never repeat a date',
        body: 'Each occurrence of a recurring task is a real task with its own status and history. Every date a series has made or skipped is recorded, and a unique index on the series and date means the same occurrence can’t be created twice, even after a restart or after an occurrence is deleted for good.',
      },
      {
        title: 'Reminders that fire once',
        body: 'Each reminder stores the time zone it was set in and its next firing time, recomputed when the task’s dates change. A scheduler in the main process checks every 30 seconds and when the computer wakes. A reminder counts as fired only once Windows shows it, and reminders missed while the app was closed arrive as one summary instead of a burst.',
      },
    ],
    features: [
      {
        name: 'Local profiles',
        description: 'Separate profiles, each in its own file, with a 30-day profile trash.',
        status: 'implemented',
      },
      {
        name: 'Projects and tasks',
        description:
          'Folders, tags, custom workflows, and calculated progress; tasks with subtasks, priorities, dates, and dependencies.',
        status: 'implemented',
      },
      {
        name: 'Views',
        description:
          'Today dashboard, filtered task lists, an editable task table, a Kanban board, and a month, week, and day calendar.',
        status: 'implemented',
      },
      {
        name: 'Notes',
        description:
          'Markdown notes edited visually or as Markdown, with slash commands, links, mentions, images, files, and folders.',
        status: 'implemented',
      },
      {
        name: 'Milestones and custom fields',
        description:
          'Milestones with progress and target dates, and per-project fields such as numbers, dates, and choices.',
        status: 'implemented',
      },
      {
        name: 'Activity log',
        description: 'A plain-language history of changes on every task and project.',
        status: 'implemented',
      },
      {
        name: 'Recurring tasks',
        description:
          'Daily, weekly, monthly, or yearly repeats, on a schedule or after completion. Each occurrence can be skipped or moved.',
        status: 'implemented',
      },
      {
        name: 'Reminders and notifications',
        description:
          'Up to five reminders per task, Windows notifications, a notification center, and a tray icon so reminders still arrive when the window is closed.',
        status: 'implemented',
      },
      {
        name: 'Project templates',
        description:
          'Three built-in templates, and your own templates to save, import, and export.',
        status: 'implemented',
      },
      {
        name: 'Command palette and quick switcher',
        description: 'Jump to any project, task, or note, or run a command, from the keyboard.',
        status: 'implemented',
      },
      {
        name: 'Trash and recovery',
        description: 'Deleted tasks, notes, projects, and profiles can be restored for 30 days.',
        status: 'implemented',
      },
      {
        name: 'Backups and export',
        description:
          'Backups with optional password encryption and a test restore, automatic daily copies kept for 7 days, and JSON export.',
        status: 'implemented',
      },
      {
        name: 'Themes',
        description:
          'Light, dark, or match Windows, with six primary colors, all checked for readable contrast.',
        status: 'implemented',
      },
      {
        name: 'Personalization',
        description:
          'Switch features on or off per profile, reorder the Today screen, change text size and density, and rebind keyboard shortcuts.',
        status: 'implemented',
      },
    ],
    // Screenshots are 1440×900, so the "-1600" files are the full-size originals (not upscaled).
    screenshots: [
      {
        basePath: 'assets/projects/katha/katha-today',
        width: 1440,
        height: 900,
        alt: 'Katha’s Today screen in the light theme, listing overdue tasks, tasks due today, and tasks for the next 7 days, with milestones, active projects with progress bars, and recently completed tasks on the right.',
        caption:
          'Today: overdue and upcoming tasks, milestones, and project progress in one place. Screenshots show version 0.9.0; version 1.0 refreshed the visual style.',
      },
      {
        basePath: 'assets/projects/katha/katha-project',
        width: 1440,
        height: 900,
        alt: 'A project page for “Website redesign” with a cover banner, dates, a progress bar showing 3 of 11 tasks done, two milestones with their own progress, and task filters.',
        caption: 'A project page with calculated progress and milestones.',
      },
      {
        basePath: 'assets/projects/katha/katha-board',
        width: 1440,
        height: 900,
        alt: 'Kanban board in the dark theme with To do, In progress, Done, and Cancelled columns. Each card shows its priority, due date, milestone, and a Move button.',
        caption: 'Kanban board in the dark theme. The Move button moves a card from the keyboard.',
      },
      {
        basePath: 'assets/projects/katha/katha-table',
        width: 1440,
        height: 900,
        alt: 'Task table with Title, Status, Priority, Due date, Milestone, Tags, and Effort columns, with Group by, Field filter, and Columns controls above it.',
        caption: 'Task table with grouping, a custom-field filter, and keyboard editing.',
      },
      {
        basePath: 'assets/projects/katha/katha-note',
        width: 1440,
        height: 900,
        alt: 'The “Redesign brief” note in the visual editor, with a formatting toolbar, a Goals list, a green tip callout, and a checklist.',
        caption: 'A note in the visual editor. The same note can be edited as Markdown.',
      },
      {
        basePath: 'assets/projects/katha/katha-calendar',
        width: 1440,
        height: 900,
        alt: 'Month calendar for November 2026 in the dark theme, showing tasks on their due dates and milestones with flag icons, and a banner saying one open task is overdue.',
        caption: 'Calendar of due dates and milestones, by month, week, or day.',
      },
    ],
    challenges: [
      {
        title: 'Recovering without a server',
        body: 'With no cloud copy, every failure has to be recoverable on the machine itself. The app keeps verified snapshots before upgrades and restores, keeps a damaged profile file next to its replacement instead of deleting it, and offers a trash for every kind of item.',
      },
      {
        title: 'Testing a desktop app end to end',
        body: 'Playwright can’t drive the packaged app, because its security fuses disable the debugging flags it needs. Critical rules are covered by unit and persistence tests against real SQLite files, a thin set of end-to-end tests runs against the built app, and the packaged installer is smoke-tested from its log file.',
      },
    ],
    statusDetail:
      'Katha is publicly released as a free Windows installer, from its website and GitHub Releases. Version 1.0.0 was the first public release, on 5 December 2026, and 1.0.1 followed with reminder fixes. At version 1.0.1, all 842 unit and component tests and 43 end-to-end tests pass.',
    limitations: [
      'The installer is not code-signed, so Windows SmartScreen shows a warning.',
      'Live data is not encrypted on disk. Backups are encrypted only when you give them a password.',
      'Task comments and time tracking are planned for later releases. Files can be attached to notes but not yet to tasks.',
      'Windows only (Windows 10 or 11, 64-bit), and English only.',
    ],
  },
  {
    slug: 'galaw',
    overview:
      'An offline-first fitness app for Android and iOS. It lets people plan workouts, log them quickly, and see how they are progressing, across strength training, bodyweight, cardio, HIIT, mobility, and sports. There is no account or backend: everything is stored on the phone. I designed and built it on my own. Its name is the Filipino word for “movement”.',
    purpose: [
      'Galaw follows one loop: plan, perform, track, analyze, improve. Most trackers focus on gym training alone. Galaw covers several kinds of training in one app, and aims for fast logging and analytics that mean something without burying the user in numbers.',
      'Because the data lives only on the phone, accurate tracking and reliable storage come first. A workout interrupted by a closed app has to come back exactly as it was.',
    ],
    roleContext:
      'Solo project, started in November 2026. I wrote the requirements, the architecture and database design, the code, and the tests, and I test it on my own Android phone.',
    contributions: [
      'Designed a layered architecture: routes, then feature screens and hooks, then repositories (the only code that runs SQL), then pure domain logic with no React or database imports.',
      'Designed the SQLite schema and 11 forward-only migrations, including the seeded exercise catalogue and ten built-in programs.',
      'Built trackers for five kinds of activity, a routine builder, scheduling, history, personal records, analytics, goals, progress photos, and backup and restore.',
      'Wrote over 1,100 automated tests, including whole-journey workflows, an accessibility audit, and a performance check on five years of generated data.',
      'Built and signed a release APK and installed it on my phone, with updates that keep existing data.',
    ],
    technologyGroups: [
      { label: 'Mobile', items: ['React Native', 'Expo', 'Expo Router', 'TypeScript'] },
      { label: 'Data and state', items: ['Expo SQLite', 'Zustand'] },
      {
        label: 'Interface',
        items: ['react-native-gifted-charts', 'Lucide icons', 'Expo Notifications'],
      },
      { label: 'Testing', items: ['Jest', 'React Native Testing Library'] },
    ],
    implementation: [
      {
        title: 'One session model for every activity',
        body: 'Every workout is a session with an activity type, and each category declares a tracking mode: strength, cardio, interval, mobility, or general. Shared fields stay in one sessions table, and each mode keeps its own typed detail table. Common queries stay simple, each activity keeps validated columns, and a new category needs little new code.',
      },
      {
        title: 'Hand-written SQL that runs in tests',
        body: 'Repositories run hand-written SQL through a small driver interface. In tests, the same interface runs on Node’s built-in SQLite, so repository tests execute the real migrations and queries instead of mocks.',
      },
      {
        title: 'Exact numbers',
        body: 'Weights are stored in grams and distances in meters, then converted to kg or lb and km or mi only for display, so switching units never loses precision. Volume excludes warm-up and unfinished sets, and records are recomputed when a past session is edited or discarded.',
      },
      {
        title: 'Backups that survive upgrades',
        body: 'A backup from an older version is restored by rebuilding the database at that version, loading its rows, and then running the newer migrations, all in one transaction. Without this, every new migration would have made earlier backups unusable.',
      },
      {
        title: 'Fast on years of data',
        body: 'A performance test generates five years of training, about 1,180 sessions and 18,000 sets. Adding one index took the first page of history from 44 ms to 1 ms, and an exercise’s history from 59 ms to 3 ms.',
      },
    ],
    features: [
      {
        name: 'Workout tracking',
        description:
          'Strength and bodyweight, running and cycling, HIIT and circuits, yoga and mobility, and sports with custom metrics.',
        status: 'implemented',
      },
      {
        name: 'Fast set logging',
        description:
          'A set table with last time’s values, warm-up sets, supersets, a plate calculator, and a rest timer with an alert.',
        status: 'implemented',
      },
      {
        name: 'Exercise library',
        description:
          'Searchable exercises with drawings and muscle and equipment filters, plus custom exercises.',
        status: 'implemented',
      },
      {
        name: 'Programs and routines',
        description:
          'Built-in programs to adopt and adapt, a routine builder with target weights, and scheduling.',
        status: 'implemented',
      },
      {
        name: 'History and records',
        description: 'History with a calendar, search, and filters, and personal records.',
        status: 'implemented',
      },
      {
        name: 'Insights',
        description:
          'Strength, cardio, and consistency charts, sets per muscle group, a muscle heatmap, and a monthly report.',
        status: 'implemented',
      },
      {
        name: 'Goals and body tracking',
        description: 'Goals with progress, body measurements, and progress photos to compare.',
        status: 'implemented',
      },
      {
        name: 'Your data',
        description: 'Backup, restore, and CSV export, with a separate backup for photos.',
        status: 'implemented',
      },
      {
        name: 'Themes',
        description: 'Light, dark, or match the system, with both palettes tested for contrast.',
        status: 'implemented',
      },
    ],
    screenshots: [
      {
        basePath: 'assets/projects/galaw/galaw-home',
        width: 960,
        height: 2133,
        alt: 'Galaw home screen in the dark theme: a Monday-to-Sunday week strip with Monday filled, totals for sessions this week and month, active time and day streak, and three goals with progress bars.',
        caption:
          'Home: the week at a glance and live goal progress. Screenshots are from the release build on an Android emulator, with a year of sample training history loaded through the app’s own restore.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-live-workout',
        width: 960,
        height: 2133,
        alt: 'A live weight-training session with a running rest timer, +30 s and Skip buttons, the session volume, and a bench press set table showing the previous values beside the weight and reps for each set.',
        caption: 'Logging sets, with last time’s values and a rest timer.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-plates-warmup',
        width: 960,
        height: 2133,
        alt: 'Plates and warm-up sheet for the bench press: an 82.5 kg working weight drawn as plates on one side of the bar, and three suggested warm-up sets at 40, 60, and 80 percent.',
        caption: 'Plate calculator and suggested warm-up sets.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-exercise-picker',
        width: 960,
        height: 2133,
        alt: 'Add exercise screen filtered to barbell exercises, each row with a drawing and its muscles, three exercises ticked in order, and an Add 3 exercises button.',
        caption: 'Picking several exercises at once, with muscle and equipment filters.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-plans',
        width: 960,
        height: 2133,
        alt: 'Plans screen with an active Beginner Full Body program listing its next scheduled sessions, and filters for level, days a week, and equipment.',
        caption: 'Built-in programs, scheduled once adopted.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-muscle-heatmap',
        width: 960,
        height: 2133,
        alt: 'Sets per muscle group for this week: front and back body figures with trained muscles shaded, and bars for chest, biceps, glutes, quadriceps, and triceps.',
        caption: 'Muscle heatmap with set counts per muscle group.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-monthly-report',
        width: 960,
        height: 2133,
        alt: 'Monthly report for December 2026 with sessions, active time, active days, weight lifted, and distance compared with November, followed by a list of the month’s records.',
        caption: 'Monthly report: totals against last month and the month’s records.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-exercise-detail',
        width: 960,
        height: 2133,
        alt: 'Barbell bench press detail screen with three exercise drawings, personal records for estimated 1-rep max, best set volume, and heaviest weight, and a list of recent sessions.',
        caption: 'Exercise detail: personal records and recent sessions.',
      },
      {
        basePath: 'assets/projects/galaw/galaw-light-theme',
        width: 960,
        height: 2133,
        alt: 'The Galaw home screen in the light theme.',
        caption: 'Light theme. Both palettes are tested for contrast.',
      },
    ],
    challenges: [
      {
        title: 'Not losing a workout',
        body: 'A phone can close the app in the middle of a session. Only one session can be active at a time, every set is saved as it is entered, and tests check that a half-finished session comes back exactly after a simulated restart. Number fields also save when the screen closes before they lose focus, which fixed a real data-loss bug.',
      },
      {
        title: 'Keeping the screen and timers honest',
        body: 'Android pauses JavaScript timers when the screen sleeps. The interval timer keeps the screen on while it runs, and the rest timer schedules a local notification for when rest ends, so the alert still arrives when the phone is locked.',
      },
    ],
    statusDetail:
      'Galaw runs as a signed release build on my Android phone. It is not published to an app store. At the time of writing, all 1,158 automated tests pass.',
    limitations: [
      'Not yet on the Google Play Store or the App Store.',
      'Tested on Android only. The code is cross-platform, but iOS hasn’t been built or checked.',
      'Several recent features are covered by automated tests but haven’t been checked on the phone yet.',
      'Data stays on the phone, with no cloud sync. Backups are files you save yourself.',
    ],
  },
]

export function getCaseStudy(slug: string) {
  const caseStudy = caseStudies.find((c) => c.slug === slug)
  if (!caseStudy) throw new Error(`Unknown case study slug: ${slug}`)
  return caseStudy
}
