import { teamMembers } from "../features/teams/team.data";
import TeamCard from "../features/teams/TeamCard";
import "../styles/teams.css";

const Teams = () => {
  return (
    <section className="teams-section">
      <h1>Our Team</h1>

      <div className="teams-grid">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
};

export default Teams;
