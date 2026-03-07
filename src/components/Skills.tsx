import React from 'react';
import '../assets/styles/skill.scss';

interface SkillProps {
  name: string;
  rating: number; 
}

const skills: SkillProps[] = [
  { name: 'C/C++', rating: 9 },
  { name: 'Python', rating: 9 },
  { name: 'HTML', rating: 7 },
  { name: 'CSS', rating: 7 },
  { name: 'SQL', rating: 7 },
  { name: 'Embedded C', rating: 9 },
  { name: 'Assembly', rating: 9 },
  { name: 'PLC Programming', rating: 7 },
];

const ProficiencySection: React.FC = () => {
  return (
    <div className="proficiency-container" id="ProficiencySection">
      <h1>Skills</h1>
      <div className="proficiency-list">
        {skills.map((skill, index) => (
          <div key={index} className="proficiency-item">
            <div className="proficiency-name">{skill.name}</div>
            <div className="proficiency-rating">{skill.rating}/10</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProficiencySection;