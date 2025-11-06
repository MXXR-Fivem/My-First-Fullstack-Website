"use client";

import styles from "./ExperienceEducation.module.css";
import Experience from "./Experience";
import Education from "./Education";

export default function ExperienceEducation({ data, id }) {
    const experiences = data.data.experiences || [];
    const educations = data.data.educations || [];
    
    if (experiences.length === 0 && educations.length === 0) {
        return <></>;
    }

    return (
        <>
            <h2 style={{ textAlign: "center", margin: "-1.5vh 0 -3.5vh 0" }}>
                Experience & Education
            </h2>
            <div id={id} className={styles.body}>
                <Education data={data} />
                <Experience data={data} />
            </div>
        </>
    );
}