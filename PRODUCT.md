# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Purpose

A durable professional home for Hardik Sethi, Senior Software Engineer targeting Senior/Staff Backend, Distributed Systems and Platform roles. Clear, restrained hiring actions make it effortless for recruiters and hiring managers to review the 1-page résumé and make contact, without desperate job-search banners. It should still read as credible years from now, and let each visitor stop at the depth they need.

## Audiences and what each must learn

| Audience | Time | Must understand |
| --- | --- | --- |
| Recruiters | 15 seconds | Who, seniority, years of experience, specialisation, strongest achievements, where the résumé is, how to make contact. |
| Engineering managers and CTOs | 60 seconds | What systems were built, at what scale, with what reliability and security thinking, and how independent delivery and open source back it up. |
| Engineers and open-source collaborators | as long as they like | Case studies, architecture, trade-offs, repositories, demos, merged pull requests, packages and articles. |

Progressive disclosure: the home page is a summary; case studies, the open-source ledger and the lab hold the depth.

## Positioning

**Senior Software Engineer: Backend, Distributed Systems & Infrastructure.**

Lead with the transferable discipline: durable workflows, event-driven services, distributed systems and production reliability. Enterprise identity, cybersecurity and real-time payments are the proof, not the label, so the site must not read as limited to those domains. Core: Java, Spring Boot, Kafka, Temporal. Breadth: TypeScript, React, Swift, self-hosted infrastructure, MCP and AI tool security, open source.

Avoid generic labels (passionate, enthusiast, ninja, wizard, aspiring) and avoid presenting the work as primarily frontend.

## Content rules

- **Evidence first.** Employment dates and metrics come from the résumé and are labelled self-reported. Open-source work links to merged pull requests. Project claims are checked against the repository before they are written.
- **No fabrication.** No invented metrics, downloads, users, testimonials, awards, maintainer status or security guarantees. Unverified items are omitted or clearly marked.
- **Scope honesty.** Team-delivered work is described as such. A metric applies only to the context it was measured in (for example the Bank of Montreal uptime figure is not generalised).
- **Confidentiality.** No employer-internal service names, architecture, access patterns or security controls. No homelab hostnames, addresses, ports, domains or access rules. Diagrams are labelled illustrative or synthetic.
- **Privacy.** No phone number, address or birth date. No trackers, analytics or third-party requests.
- **Titles.** Open-Source Contributor unless maintainer status is verified. Certifications that have expired are not shown as active. Internal recognition is not presented as an industry award.
- **No loud job-search banners** such as an "open to work" badge; use a clear, restrained Senior/Staff Backend & Platform hiring CTA paired with the 1-page résumé PDF.

## Information architecture

Home, Experience, Work (with Porchlight and MCP Label case studies), Open Source, Writing, About, Engineering Lab, Résumé, Contact. Primary navigation shows Experience, Work, Open Source, Writing, About; Lab, Résumé and Contact sit in the footer and the command palette. Every page is a static file with a stable URL, so it works on GitHub Pages without routing.

## Voice

Direct, precise and calm. Concrete nouns over adjectives. State limitations plainly (for example, static analysis does not prove an MCP server is safe).

## Quality bar

- WCAG 2.2 AA in both themes, full keyboard operation, visible focus, reduced-motion and forced-colours support, working without JavaScript.
- Lighthouse 100 in all four categories on mobile and desktop.
- No horizontal overflow from 320px to 1920px or at 150% text size.
- Print-ready 1-page US Letter résumé PDF.
- Every change passes `npm test` and CI.
