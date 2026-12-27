import Intro from '../components/Intro';
import ScrollBackground from '../components/ScrollBackground';
import Socials from '../components/Socials';
import Effects from '../components/Effects';
import { profile, skills, stats, jobs, education } from './data';

export default function Home() {
  return (
    <>
      <Intro />
      <ScrollBackground />
      <Effects />
      <nav aria-label="Sections">
        <a href="#skills">Skills</a><a href="#experience">Experience</a>
        <a href="#project">Project</a><a href="#contact">Contact</a>
      </nav>

      <main>
        <header className="scene hero">
          <div>
            <p className="role">{profile.role}</p>
            <h1>{profile.name}</h1>
          </div>
          <div className="pitch">
            <p>{profile.intro}</p>
            <a className="btn fill" href="#contact">Contact me</a>
            <a className="btn" href="#experience">See my work</a>
            <Socials />
          </div>
        </header>

        <section id="skills" className="scene left">
          <div className="panel">
            <h2>Skills</h2>
            {skills.map(([name, tools]) => (
              <details key={name}><summary>{name}</summary><p>{tools}</p></details>
            ))}
          </div>
        </section>

        <section className="scene right">
          <div className="stats">
            {stats.map(([n, suffix, label]) => (
              <div key={label}><b data-n={n} data-suffix={suffix}>{n + suffix}</b>{label}</div>
            ))}
          </div>
        </section>

        {jobs.map((job, i) => (
          <section id={i === 0 ? 'experience' : undefined} className={`scene ${i % 2 ? 'right' : 'left'}`} key={job.title}>
            <article className="panel tilt">
              <h3>{job.title}</h3>
              <small>{job.when}</small>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          </section>
        ))}

        <section id="project" className="scene left">
          <div className="panel tilt">
            <h2>IT Support Automation Toolkit</h2>
            <p>A PowerShell toolkit (2025) using Active Directory, Microsoft 365 and Microsoft Graph API.</p>
            <ul>
              <li>New starter: creates the account, assigns a licence and sets up the mailbox.</li>
              <li>Audit: access reports for 300+ accounts that flag unusual permissions.</li>
              <li>Saves 6 hours of manual work a week.</li>
            </ul>
          </div>
        </section>

        <section className="scene right">
          <div className="panel">
            <h2>Education</h2>
            {education.map(([title, where]) => (
              <div key={title}><h3>{title}</h3><p>{where}</p></div>
            ))}
          </div>
        </section>

        <section id="contact" className="scene left">
          <div className="panel">
            <h2>Contact</h2>
            <Socials showText />
            <p className="references">References available on request.</p>
          </div>
        </section>
      </main>
    </>
  );
}