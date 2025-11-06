"use client";

import styles from "./Portfolio.module.css";
import { AiOutlineExport } from "react-icons/ai";
import { SiFivem } from "react-icons/si";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";

export default function Portfolio({data, id}) {
  	const projects = data.data.projects || [];
  	if (projects.length === 0) {
    	return <></>;
  	}
  	return (
    	<div id={id} className={styles.body}>
      		<h2 style={{ alignSelf: "center" }}>Main Projects</h2>
      		{projects.map((project, index) => (
        		<div key={index} className={styles.box}>
          			<div style={{ backgroundColor: project.color }} className={styles.topBox}>
						{project.icon == 1 ? (
							<SiFivem style={{ transform: "scale(2)", color: "white" }} />
						) : (
							<AiOutlineFundProjectionScreen style={{ transform: "scale(2)", color: "white" }} />
						)}
					</div>
          			<h4 className={styles.topTitle}>{project.title}</h4>
          			<p className={styles.text} dangerouslySetInnerHTML={{ __html: project.description }}/>
          			<div className={styles.tagContainer}>
						<div className={styles.tag}>
							<p className={styles.tagText}>
							{new Date(project.startdate).toLocaleDateString('fr-FR')} → {new Date(project.enddate).toLocaleDateString('fr-FR')}
							</p>
						</div>
					</div>
					{project.link && (
						<a href={project.link} target="_blank" className={styles.lowButton}>
							<AiOutlineExport className={styles.lowIcon} />
							<p className={styles.lowButtonText}>Learn More</p>
						</a>
					)}
				</div>
      		))}
    	</div>
  	);
}
