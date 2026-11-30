# Official S&AI Portfolio Rubric Verification Checklist

| Rubric Section | Weight | Status | Verified Implementation |
| --- | --- | --- | --- |
| **1. About Me** | 1.0 Mark | Complete | Original 4-sentence introduction in `src/components/AboutSection.tsx` covering B.Tech, Newton School of Technology Pune, First Year (Expected 2030), Web Dev / AI & ML / Software Engineering interests, and Software Engineer career goal. |
| **2. Technical Skills** | 1.5 Marks | Complete | Categorized into all 5 required groups (*Programming Languages*, *Developer Tools*, *Version Control*, *Frameworks*, *Other Technologies*) in `src/components/SkillsSection.tsx`; every skill links to a verified repo or PR. |
| **3. S&AI Open-Source Contributions** | 3.0 Marks | Complete | All 10 tasks (`R11-T031`–`R11-T040`) verified against `S-AI-Projects/tips` PRs `#66`–`#75` in `src/components/ContributionsSection.tsx` with Task ID, Title, clickable PR URL, modifications, technical rationale, Git concepts, and Open/Merged/Closed/Pending status filters. |
| **4. 10 GitHub Projects** | 2.5 Marks | Complete | All 10 verified public/collaborator repositories listed in `src/components/ProjectsSection.tsx` with all required fields, plus 2 deep-dive Case Studies (`Jainika-portfolio` and `CodeX` / FIGUROUT) with honest individual contribution attribution. |
| **5. Education & Achievements** | 1.0 Mark | Needs 2 PDFs | Education (`B.Tech`, `Newton School of Technology, Pune`, `Expected 2030`) and WorldQuant Challenge Gold & Silver gallery with PDF preview/download in `src/components/AchievementsSection.tsx`. Place the 2 PDFs in `public/certificates/` before deployment. |
| **6. Contact** | 1.0 Mark | Complete | Working email (`e26b07f0654@adypu.edu.in`), GitHub (`jainika-creates`), LinkedIn (`jainika-92b115429`), clipboard copy, and functional `mailto:` message composer in `src/components/ContactSection.tsx`. |
