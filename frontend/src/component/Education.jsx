"use client";

import styles from "./Education.module.css";
import { IoSchoolOutline } from "react-icons/io5";

export default function Education({ data }) {
  	const educations = data.data.educations || [];
  
	if (educations.length === 0) {
		return <></>;
	}

	return (
		<div className={styles.education}>
			<div className={styles.title}>
				<IoSchoolOutline className={styles.profileIcon} />
				<h3>Education</h3>
			</div>
			<div className={styles.educationList}>
				{educations.map((education, index) => (
					<div key={index} className={styles.educationItem} style={{ borderLeftColor: education.color || '#10b981' }}>
						<h4 className={styles.educationName}>{education.name}</h4>
						<p className={styles.educationDescription}>{education.description}</p>
						<div className={styles.educationDates}>
							<span className={styles.dateTag} style={{ backgroundColor: education.color || '#10b981' }}>
								{new Date(education.startdate).toLocaleDateString('fr-FR')} → {new Date(education.enddate).toLocaleDateString('fr-FR')}
							</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}