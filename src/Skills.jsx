import { useEffect, useState } from 'react'
import { Progress } from 'antd';
import FadeContent from './FadeContent .jsx';
import PROFILE from './profile';

const Skills = () => {
  // One counter animates every ring up to its own level
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(prev => (prev < 100 ? prev + 1 : prev));
    }, 30);
    return () => { clearInterval(interval) };
  }, []);

  return (
    <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
      <section className="section">
        <div className="container text-center">
          <p className="eyebrow">What I work with</p>
          <h2 className="section-title fs-1">Skills</h2>

          <div className="row g-4 justify-content-center">
            {PROFILE.skills.map((skill) => (
              <div className="col-6 col-md-4 col-lg-2" key={skill.name}>
                <div className="card-elegant p-3 h-100 d-flex flex-column align-items-center" style={{ cursor: 'pointer' }}>
                  <span className={`bi ${skill.icon || 'bi-code-slash'} fs-3 mb-2`} style={{ lineHeight: '40px' }}></span>
                  <h6 className="fw-bold mb-3">{skill.name}</h6>
                  <Progress
                    type="circle"
                    percent={Math.min(tick, skill.level)}
                    size={84}
                    strokeColor="var(--secondary-color)"
                    trailColor="var(--border-soft)"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4 mt-2 justify-content-center">
            {Object.entries(PROFILE.skillGroups).map(([group, items]) => (
              <div className="col-12 col-md-6" key={group}>
                <div className="card-elegant p-4 h-100">
                  <b className="fs-5">{group}</b>
                  <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                    {items.map((item) => (
                      <span className="chip" key={item}>{item}</span>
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

export default Skills
