import React from 'react'
import FadeContent from './FadeContent ';
import PROFILE from './profile';

const INTERNSHIPS = [
  {
    company: 'Startnet Ventures Pvt Limited',
    website: 'https://startnet.in/',
    role: 'Intern – Web Development & Event Management',
    duration: '35 Days',
    description:
      'During my internship at Startnet Ventures, I gained hands-on experience in static website creation using HTML, CSS, and JavaScript. I also took part in organizing the GenAI Connect Summit Expo 2024, where I was responsible for event coordination, ensuring smooth execution, and managing logistics. Additionally, I was taught AI referencing techniques, which enhanced my understanding of integrating AI into web development.',
    skills: [
      'Web development (HTML, CSS, JavaScript)',
      'Event management and coordination',
      'AI implementation in web projects',
    ],
  },
  {
    company: 'Stack-Queue Education Academy',
    website: 'https://www.stackqueue.in/',
    role: 'Intern – Full-Stack Development',
    duration: '15 Days',
    description:
      'At Stack-Queue Education Academy, I undertook a short-term full-stack development course that exposed me to both front-end and back-end technologies. I worked on various tasks, such as creating small projects and enhancing my learning capacity through practical assignments. This experience helped me develop a strong understanding of the entire web development lifecycle.',
    skills: [
      'Real time practices in HTML, CSS, JavaScript',
      'Hands-on practice with front-end frameworks like React.js',
      'Problem-solving and project-based learning',
    ],
  },
];

// Current position comes from profile.js; internships follow it
const JOBS = [
  {
    company: PROFILE.currentJob.company,
    website: PROFILE.currentJob.website,
    role: PROFILE.role,
    duration: `${PROFILE.experienceYears} Years · Present`,
    description: PROFILE.currentJob.description,
    skills: PROFILE.currentJob.skills,
  },
  ...INTERNSHIPS,
];

const Experience = () => {
  return (
    <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
      <section className="section">
        <div className="container">
          <div className="text-center">
            <p className="eyebrow">Where I've worked</p>
            <h2 className="section-title fs-1">Experience</h2>
          </div>

          <div className="timeline d-flex flex-column gap-4 ms-2">
            {JOBS.map((job) => (
              <div className="timeline-item" key={job.company}>
                <div className="card-elegant p-4">
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div>
                      <h4 className="fw-bold mb-1">
                        {job.company}
                        {job.website && (
                          <a
                            href={job.website}
                            target="_blank"
                            rel="noreferrer"
                            title={job.website}
                            className="bi bi-box-arrow-up-right ms-2 fs-6 align-middle"
                            style={{ color: 'var(--link-color)' }}
                          ></a>
                        )}
                      </h4>
                      <p className="text-muted-theme fw-semibold mb-0">{job.role}</p>
                    </div>
                    <span className="badge-duration">{job.duration}</span>
                  </div>
                  <p className="lh-lg mt-3 mb-3">{job.description}</p>
                  <div className="d-flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span className="chip" key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeContent>
  )
}

export default Experience
