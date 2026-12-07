# S10 — Contact

Implemented the Contact introduction, separate Korean and Chinese resume cards, public email area, external profiles and recruitment/collaboration inquiry guidance. Contact-specific CSS uses existing design tokens and shared card styles. No changes to shared shell, global CSS/JS or other pages. No page-specific JS necessary.

No actual PDF, email address, phone number or external profile is published without approval. No nonfunctional buttons or fictitious contact form. GitHub Pages has no built-in form submission backend; future contact via verified mailto link requires a configured local email client. No third-party service added.

Reserved assets/documents/resume/ for approved public PDFs. After approval and upload, use native relative links such as ./assets/documents/resume/danbi-kim-resume-ko.pdf for viewing, and a download attribute for saving. Test existence and HTTP status before publishing links. Use approved public email and verified profile links only; avoid committing private data or sensitive PDF metadata. Content and final styling remain provisional. Source and commit verification do not substitute for browser and Pages QA.
