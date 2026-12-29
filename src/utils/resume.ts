import { certifications, education, timeline, tools } from '@/data/career';
import type { Profile } from '@/data/profile';
import type { Project } from '@/data/projects';
import { faviconURL, xPath } from '@/assets/identity';

// A self-contained document for printing offline, without any scripts or external resources.
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderResume(profile: Profile, selected: Project[]) {
  const name = escape(profile.name);
  const accent = /^#[\da-f]{6}$/i.test(profile.accent) ? profile.accent : '#465bff';
  const history = timeline
    .map(
      (entry) => `
    <section>
      <small>${escape(entry.years)} / ${escape(entry.place)}</small>
      <h3>${escape(entry.role)}</h3>
      <p>${escape(entry.company)}. ${escape(entry.detail)}</p>
    </section>`,
    )
    .join('');
  const studies = [...education, ...certifications]
    .map(
      ([dates, subject, institution]) => `
    <section>
      <small>${escape(dates)}</small>
      <h3>${escape(subject)}</h3>
      <p>${escape(institution)}</p>
    </section>`,
    )
    .join('');
  const work = selected
    .map(
      (project) => `
    <li><b>${escape(project.title)}</b><br>${escape(project.category)} / ${project.year}</li>`,
    )
    .join('');

  return `<!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${name} | FolioX Demo CV</title>
    <link rel="icon" type="image/svg+xml" href="${faviconURL(accent)}">
    <style>
      * { box-sizing:border-box; margin:0; }
      body { padding:4% 6%; max-width:1160px; margin:auto; color:#171717; background:#f7f6f2;
        font:16px/1.5 Arial,Helvetica,sans-serif; letter-spacing:-.015em; overflow-wrap:anywhere; }
      header,footer,.identity { display:flex; align-items:center; justify-content:space-between; gap:1.5em; }
      header { padding-bottom:1.25em; border-bottom:1px solid #171717; }
      header b { font-size:1.65em; line-height:1; letter-spacing:-.07em; }
      header b svg { width:.71em; height:.72em; margin-left:.05em; }
      .identity { padding:3.6em 0 2.3em; align-items:end; }
      .identity svg { color:${accent}; width:12%; min-width:3em; flex-shrink:0; align-self:start; }
      h1 { font-size:clamp(3rem,8vw,6rem); line-height:.98; letter-spacing:-.075em; }
      h1 span { color:${accent}; }
      .role { margin-top:.4em; font-size:clamp(1.25rem,2.6vw,1.8rem); letter-spacing:-.035em; }
      .summary { max-width:52ch; font-size:1.24em; line-height:1.4; }
      main { display:grid; grid-template-columns:1.9fr 1fr; gap:8%; padding:3em 0; }
      h2 { margin-bottom:1.5em; padding-top:.7em; border-top:1px solid #171717; break-after:avoid; }
      small,h2 { font-size:.8em; font-weight:600; letter-spacing:.05em; text-transform:uppercase; }
      small,section p,aside p,li { color:#505050; }
      section { break-inside:avoid; }
      section + section { margin-top:1.45em; }
      h3 { font-size:1.25em; margin:.15em 0 .24em; line-height:1.12; letter-spacing:-.03em; }
      aside h2:not(:first-child) { margin-top:2.1em; }
      aside h3 { font-size:1.02em; }
      ul { list-style:none; padding:0; }
      li { margin-bottom:.8em; break-inside:avoid; }
      li b { color:#171717; }
      footer { border-top:1px solid #aaa; padding-top:1.2em; }
      @media screen and (max-width:680px) {
        body { padding:24px; }
        main { display:block; }
        aside { margin-top:2.6em; }
        footer { flex-wrap:wrap; gap:1em; }
      }
      @page { size:A4; margin:14mm; }
      @media print {
        body { background:white; padding:0; font-size:9pt; line-height:1.36; }
        header { padding-bottom:.8em; }
        .identity { padding:1.8em 0 1em; }
        h1 { font-size:44pt; }
        .role { font-size:15pt; }
        main { gap:6%; padding:1.9em 0; }
        h2 { margin-bottom:1em; }
        section + section { margin-top:.92em; }
        aside h2:not(:first-child) { margin-top:1.45em; }
        li { margin-bottom:.57em; }
      }
    </style>
  </head>
  <body>
    <header><b aria-label="FolioX">Folio<svg aria-hidden="true" viewBox="0 0 100 100"><path fill="${accent}" d="${xPath}"/></svg></b><small>Demo CV / Sample content</small></header>
    <div class="identity">
      <div><h1>${name}<span>.</span></h1><p class="role">${escape(profile.title)}</p></div>
      <svg viewBox="0 0 100 100" stroke="currentColor" stroke-width="11" aria-hidden="true">
        ${[0, 30, 60, 90, 120, 150].map((angle) => `<path d="M50 0v100" transform="rotate(${angle} 50 50)"/>`).join('')}
      </svg>
    </div>
    <p class="summary">${escape(profile.bio)}</p>
    <main>
      <div><h2>Experience</h2>${history}</div>
      <aside>
        <h2>Get in touch</h2>
        <p>${escape(profile.email)}<br>${escape(profile.location)}</p>
        <h2>Education &amp; training</h2>${studies}
        <h2>Tools</h2><p>${escape(tools.join(', '))}</p>
        <h2>Selected work</h2><ul>${work}</ul>
      </aside>
    </main>
    <footer><small>${name}</small><small>Fictional work history, projects and qualifications</small></footer>
  </body></html>`;
}
