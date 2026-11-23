const { routes } = require('./v2-routes.js');

module.exports = `<div class="v2-backed-by">
    <div class="v2-backed-by-inner">
      <div class="v2-backed-by-group">
        <p class="v2-backed-by-label"><span class="v2-backed-by-dot" aria-hidden="true"></span> Backed by :</p>
        <a class="v2-backed-by-link" href="https://istart.rajasthan.gov.in/profile/8919/startups" target="_blank" rel="noopener noreferrer"><img src="${routes.backedIstart}" alt="iStart · Govt. of Rajasthan Initiative" height="24" loading="lazy"></a>
        <span class="v2-backed-by-divider" aria-hidden="true"></span>
        <a class="v2-backed-by-link" href="https://www.nvidia.com/en-us/startups/" target="_blank" rel="noopener noreferrer"><img class="v2-backed-by-badge" src="${routes.backedNvidia}" alt="NVIDIA Inception Program" height="24" loading="lazy"></a>
      </div>
      <div class="v2-backed-by-group">
        <p class="v2-backed-by-label"><span class="v2-backed-by-dot" aria-hidden="true"></span> Incubated at :</p>
        <a class="v2-backed-by-link" href="https://nsrcel.org/portfolio/" target="_blank" rel="noopener noreferrer"><img src="${routes.backedNsrcel}" alt="NSRCEL · IIM, Bangalore" height="24" loading="lazy"></a>
        <span class="v2-backed-by-divider" aria-hidden="true"></span>
        <a class="v2-backed-by-link" href="https://miic.mnit.ac.in/incubatees" target="_blank" rel="noopener noreferrer"><img src="${routes.backedMiic}" alt="MIIC · MNIT, Jaipur" height="24" loading="lazy"></a>
      </div>
    </div>
  </div>

  <footer class="v2-footer">
    <div class="v2-footer-grid">
      <div class="v2-footer-brand">
        <img class="v2-footer-logo" src="${routes.footerLogo}"
          alt="Revue" width="95" height="32" loading="lazy">
        <p>Creative workflow software for modern creative<br>teams.</p>
        <nav class="v2-footer-social" aria-label="Revue on social media">
          <a href="https://www.instagram.com/revue.qc/" target="_blank" rel="noopener noreferrer" aria-label="Revue on Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://www.linkedin.com/company/revuesuite/" target="_blank" rel="noopener noreferrer" aria-label="Revue on LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
          </a>
          <a href="https://x.com/Revue010826" target="_blank" rel="noopener noreferrer" aria-label="Revue on X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/></svg>
          </a>
        </nav>
      </div>
      <div class="v2-footer-nav">
        <div class="v2-footer-col">
          <h3>Products</h3>
          <a href="${routes.productQa}">Automate Quality<br>Check</a>
          <a href="${routes.productFeedback}">Client Communication</a>
          <a href="${routes.productPm}">Team and Project<br>Management</a>
        </div>
        <div class="v2-footer-col">
          <h3>Industry use cases</h3>
          <a href="${routes.solutionDesign}">Design Teams</a>
          <a href="${routes.solutionMarketing}">Marketing Teams</a>
          <a href="${routes.solutionInhouse}">Internal Teams</a>
        </div>
        <div class="v2-footer-col">
          <h3>Features</h3>
          <a href="${routes.featureCollab}">Collaboration</a>
          <a href="${routes.featureWorkflow}">Workflow</a>
          <a href="${routes.featureApproval}">Approval</a>
          <a href="${routes.featureReview}">Design Review</a>
        </div>
        <div class="v2-footer-col">
          <h3>Resources</h3>
          <a href="${routes.home}">Homepage</a>
          <a href="${routes.blog}">Blogs</a>
          <a href="${routes.pricing}">Pricing</a>
        </div>
      </div>
    </div>
    <div class="v2-footer-bottom">
      <span>© Revue. All rights reserved.</span>
      <nav class="v2-footer-legal" aria-label="Legal">
        <a href="${routes.privacy}">Privacy Policy</a>
        <a href="${routes.terms}">Terms of Service</a>
        <a href="mailto:hello@revuesuite.com">Contact</a>
      </nav>
    </div>
  </footer>`;
