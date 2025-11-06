"use client";

import styles from "./Skills.module.css";
import { IoCodeSlash, IoColorPaletteOutline } from "react-icons/io5";
import { BiWorld } from "react-icons/bi";

const categoryMeta = {
  	"Technical skills": { icon: <IoCodeSlash />, color: "#0f172a" },
  	"Creative skills": { icon: <IoColorPaletteOutline />, color: "#10b981" },
  	"Soft skills": { icon: <BiWorld />, color: "#3b82f6" },
	"Others": { icon: <BiWorld />, color: "#3b82f6" },
};

function SkillCard({ icon, color, title, skills }) {
  	return (
    	<div className={styles.skills}>
      		<div className={styles.title}>
        		{icon && (
          			<span style={{ color }} className={styles.profileIcon}>
            			{icon}
          			</span>
        		)}
        	<h3>{title}</h3>
      	</div>
      	<div className={styles.skillsList}>
        	{skills.map((skill, index) => (
          		<div key={index} style={{ width: "92.75%" }}>
            		<div className={styles.skillsPercentage}>
              			<p className={styles.percentageText}>{skill.name}</p>
              			<p className={styles.percentageText}>{(skill.level >= 80 ? "Expert (" : skill.level >= 50 ? "Proficient (" : "Beginner (") + skill.level + "%)"}</p>
            		</div>
            	<div className={styles.parentPercentagebar}>
              	<div style={{width: `${skill.level}%`, backgroundColor: skill.level >= 70 ? "#10b981" : "#f59e0b",}} className={styles.childPercentagebar}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills({ data, id }) {
  	const skills = data.data.skills || [];

	const groupedSkills = {};
	for (const skill of skills) {
		const category = skill.category || "Other";
		if (!groupedSkills[category]) {
			groupedSkills[category] = [];
		}
		groupedSkills[category].push(skill);
	}

  	const categories = Object.entries(groupedSkills).map(([category, skills]) => {
    	const { icon, color } = categoryMeta[category] || {};
    	return { title: category, icon, color, skills };
  	});

  	if (skills.length) {
    	return (
        	<>
				<h2 style={{ textAlign: "center", margin: "-1.5vh 0 -3.5vh 0" }}>
					Skills & Expertise
				</h2>
				<div id={id} className={styles.body}>
					{categories.map((category, index) => (
						<SkillCard
							key={index}
							icon={category.icon}
							color={category.color}
							title={category.title}
							skills={category.skills}
						/>
					))}
				</div>
        	</>
    	);
  	} else {
    	return <></>;
  	}
}