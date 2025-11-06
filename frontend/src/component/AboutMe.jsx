"use client";

import styles from "./AboutMe.module.css";
import { CgProfile } from "react-icons/cg";
import { useState } from "react";
import { AiOutlineStar, AiOutlineSchedule, AiOutlinePushpin } from "react-icons/ai";
import { LuCupSoda } from "react-icons/lu";

const iconMap = {
	1: <AiOutlinePushpin style={{ transform: "scale(1.75)" }} />,
	2: <AiOutlineSchedule style={{ transform: "scale(1.75)" }} />,
	3: <AiOutlineStar style={{ transform: "scale(1.75)" }} />,
	4: <LuCupSoda style={{ transform: "scale(1.75)" }} />,
};

export default function AboutMe({data, id}) {
	const [flippedBoxes, setFlippedBoxes] = useState([false, false, false, false]);
	const [hasClicked, setHasClicked] = useState(false);

	const aboutMe = data.userData.aboutMe ?? {};
	const description = aboutMe.description ?? "";
	const dataCards = aboutMe.dataCards ?? [];
	const userData = data.userData || {};

	const handleClick = () => {
		if (hasClicked) return;
		setHasClicked(true);

		dataCards.forEach((_, index) => {
		setTimeout(() => {
			setFlippedBoxes((prev) => {
			const updated = [...prev];
			updated[index] = true;
			return updated;
			});
		}, index * 300);
		});
	};

	return (
		<div id={id} className={styles.body}>
			<div className={styles.title}>
				<CgProfile className={styles.profileIcon} />
				<h3>About Me</h3>
			</div>
			<p className={styles.aboutMeParagraph} dangerouslySetInnerHTML={{ __html: description }}/>
			<div className={styles.container}>
				{dataCards.map((card, index) => {
				const backgroundColor = card.backgroundColor;
				return (
					<div
						key={index}
						className={`${styles.box} ${flippedBoxes[index] ? styles.flipped : ""} ${
							index === 0 && !hasClicked ? styles.cursorPulse : ""
						}`}
						onClick={index === 0 ? handleClick : undefined}>
						<div className={styles.inner}>
							<div className={styles.front} style={{ backgroundColor }}/>
							<div className={styles.back} style={{ backgroundColor, color: card.color }}>
								{iconMap[card.icon] ?? null}
								<p style={index === 3 && card.number == "∞" ? { transform: "scale(2.25)" } : null}>
									{card.number}
								</p>
								<p>{card.text}</p>
							</div>
						</div>
					</div>
				);
				})}
			</div>
		</div>
	);
}