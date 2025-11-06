import styles from "./pageError.module.css";
import { MdSchool } from "react-icons/md";

export default function ErrorView({title = "An error occurred", message = "", onRetry, retryText = "Please try again",}) {
	return (
		<div className={styles.errorContainer}>
			<div className={styles.topBar}>
				<a href="https://www.epitech.eu" target="_blank" rel="noopener noreferrer" className={styles.schoolLink}>
					<h3>EPITECH PARIS STUDENT</h3>
					<MdSchool size={40} color="#0845b8ff" />
				</a>
			</div>
			<div className={styles.errorContent}>
				<h1 className={styles.errorTitle}>{title}</h1>
				{message && <p className={styles.errorText}>{message}</p>}
				{onRetry && (
					<button onClick={onRetry} className={styles.retryButton}>
						{retryText}
					</button>
				)}
			</div>
		</div>
	);
}
