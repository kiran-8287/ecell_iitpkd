import PhotoFrame from '../../components/shared/PhotoFrame.jsx';
import UserCard from '../../components/team/UserCard.jsx';
import { coreTeam, leadership } from '../../components/team/teamGroups.js';
import './Team.css';

function Team() {
    return (
        <div className="container team-page">
            <header className="team-page__intro">
                <div>
                    <h1>Meet the team</h1>
                    <p>The students and faculty behind IIT Palakkad’s Entrepreneurship Cell.</p>
                </div>
                <PhotoFrame
                    placeholder="Current E-Cell IIT Palakkad team group photo on campus"
                    ratio="16 / 9"
                />
            </header>

            <section className="team-page__section" aria-labelledby="team-leadership">
                <h2 id="team-leadership">Leadership</h2>
                <ul className="team-page__grid" role="list">
                    {leadership.map((member) => (
                        <li key={member.name}><UserCard {...member} /></li>
                    ))}
                </ul>
            </section>

            <section className="team-page__section" aria-labelledby="team-core">
                <h2 id="team-core">Core Team</h2>
                <ul className="team-page__grid" role="list">
                    {coreTeam.map((member) => (
                        <li key={member.name}><UserCard {...member} /></li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default Team;
