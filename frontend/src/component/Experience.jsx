"use client";

import styles from "./Experience.module.css";
import { MdWorkOutline } from "react-icons/md";

export default function Experience({ data }) {
    const experiences = data.data.experiences || [];
    
    if (experiences.length === 0) {
      	return <></>;
    }

    return (
		<div className={styles.experience}>
			<div className={styles.title}>
			<MdWorkOutline className={styles.profileIcon} />
			<h3>Professional Experience</h3>
			</div>
			<div className={styles.experienceList}>
				{experiences.map((experience, index) => (
					<div key={index} className={styles.experienceItem} style={{ borderLeftColor: experience.color || '#3b82f6' }}>
						<h4 className={styles.experienceName}>{experience.name}</h4>
						{experience.description && (
							<p className={styles.experienceDescription}>{experience.description}</p>
						)}
						<div className={styles.experienceDates}>
							<span className={styles.dateTag} style={{ backgroundColor: experience.color || '#3b82f6' }}>
								{new Date(experience.startdate).toLocaleDateString('fr-FR')} → {new Date(experience.enddate).toLocaleDateString('fr-FR')}
							</span>
						</div>
					</div>
				))}
			</div>
		</div>
    );
}