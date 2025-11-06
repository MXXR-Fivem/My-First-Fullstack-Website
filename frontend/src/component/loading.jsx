import styles from "./loading.module.css";
import { MdSchool } from "react-icons/md";

export default function Loading() {
  	return (
		<div className={styles.loadingContainer}>
	  		<div className={styles.topBar}>
				<a href="https://www.epitech.eu" target="_blank" className={styles.schoolLink}>
		  			<h3>EPITECH PARIS STUDENT</h3>
		  			<MdSchool size={40} color="#0845b8ff" />
				</a>
	  		</div>
	  		<div className={styles.loadingContent}>
				<div className={styles.spinner}/>
			</div>
			<h1 className={styles.loadingTitle}>Loading</h1>
			<p className={styles.loadingText}>
				Fetching data<span className={styles.dots}></span>
			</p>
	  	</div>
  	);
}