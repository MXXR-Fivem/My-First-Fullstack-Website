"use client";

import styles from "./IconTextButton.module.css";
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";
import { TbBrandTinder } from "react-icons/tb";

export default function IconTextButton ({data}) {
    if (!data) return null;
    return (
        <a style={{"width": "95%", "display": "flex", "justifyContent": "center"}} href={data.link} target="_blank">
            <button style={{"backgroundColor": data.backgroundColor, "border": "1px solid black"}} className={styles.iconTextButton}>
                {data.icon == 1 ? (
                    <AiOutlineLinkedin style={{"color": data.iconColor, "transform": "scale(1.5)"}} className={styles.iconButton}/>
                ) : data.icon == 2 ? (
                    <AiOutlineGithub style={{"color": data.iconColor, "transform": "scale(1.5)"}} className={styles.iconButton}/>
                ) : data.icon == 3 ? (
                    <TbBrandTinder style={{"color": data.iconColor, "transform": "scale(1.5)"}} className={styles.iconButton}/>
                ) :
                    <></>
                }
                <p style={{"color": data.textColor}}>{data.text}</p>
            </button>
        </a>
    )

}
