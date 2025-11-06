"use client";

import { useState, useEffect, use } from "react";
import styles from "./page.module.css";
import RoundedText from "@/component/RoundedText";
import IconTextButton from "@/component/IconTextButton";
import AboutMe from "../../../component/AboutMe";
import Form from "../../../component/Form";
import Skills from "../../../component/Skills";
import Portfolio from "../../../component/Portfolio";
import ExperienceEducation from "../../../component/ExperienceEducation";
import Loading from "../../../component/loading";
import ErrorView from "../../../component/pageError";
import Link from "next/link";
import { IoReturnUpBackSharp } from "react-icons/io5";

export default function Profile({ params }) {
    const resolvedParams = use(params);
    const [data, setData] = useState(null);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch(`http://localhost:8000/view.php?user_id=${resolvedParams.id}`, {cache: "no-store"});
                if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
                const fetchedData = await response.json();
                if (!fetchedData.users || fetchedData.users.length === 0) {
                    setError("User not found");
                    return;
                }
                
                const user = fetchedData.users[0];
                const transformedUserData = {
                    title: user.title,
                    description: user.description,
                    aboutMe: {
                        description: user.aboutMeDesc,
                        dataCards: [
                            {
                                icon: "1",
                                text: "Major Projects",
                                color: "white",
                                number: user.majorProjects,
                                backgroundColor: user.boxColor1
                            },
                            {
                                icon: "2", 
                                text: "Years experience",
                                color: "white",
                                number: user.yearsExperience,
                                backgroundColor: user.boxColor2
                            },
                            {
                                icon: "3",
                                text: "Customer satisfaction", 
                                color: "white",
                                number: user.customerSatisfaction + "%",
                                backgroundColor: user.boxColor3
                            },
                            {
                                icon: "4",
                                text: "Can of redbull",
                                color: "white", 
                                number: user.canOfRedbull,
                                backgroundColor: user.boxColor4
                            }
                        ]
                    },
                    emailToken: user.emailToken,
                    roundedTexts: [
                        {
                            icon: "2", 
                            text: user.phone
                        },
                        {
                            icon: "3",
                            text: user.email
                        },
                        {
                            icon: "1",
                            text: user.location
                        },
                    ],
                    socialLinksData: [
                        {
                            icon: "1",
                            link: user.socialFirstLink,
                            text: "LinkedIn",
                            iconColor: "white",
                            textColor: "white", 
                            backgroundColor: "#0f172a"
                        },
                        {
                            icon: "2",
                            link: user.socialSecondLink,
                            text: "Github",
                            iconColor: "black",
                            textColor: "black",
                            backgroundColor: "white"
                        }
                    ]
                };
                setData(fetchedData);
                setUserData(transformedUserData);
            } catch (err) {
                setError("Error on fetching data (" + err + ")");
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [resolvedParams.id]);

    // Fonction scroll smooth vers un component
    const scrollToElement = (elementId) => {
        if (elementId === "profile") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            return;
        }
        const element = document.getElementById(elementId);
        if (element) {
            const navbar = document.querySelector("nav");
            const navbarHeight = navbar ? navbar.offsetHeight + 70 : 100; // +20px de marge a cause le la nav bar
            const elementPosition = element.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: elementPosition,
                behavior: "smooth"
            });
        }
    };

    // loading page
    if (loading) {
        return <Loading/>;
    }

    // error page
    if (error) {
        return (
            <ErrorView title="Curriculum VITAE creator" message={error} onRetry={() => window.location.reload()} />
        );
    };

    if (!data || !userData) return <div>There is no data.</div>;
  
    const title = userData.title;
    return (
        <div className={styles.bodyDiv}>
            <nav style={{backgroundColor: data.users[0].navBarColor}} className={styles.navBar}>
                <Link className={styles.linkBack} href={"../"}>
                    <IoReturnUpBackSharp/>
                </Link>
                
                {/* Menu burger pour tel */}
                <button 
                    className={styles.burgerButton}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    <span className={styles.burgerLine}></span>
                    <span className={styles.burgerLine}></span>
                    <span className={styles.burgerLine}></span>
                </button>

                {/* Nav bar pc */}
                <div className={styles.navButtons}>
                    <button onClick={() => {scrollToElement("profile")}}>
                        <span>Profile</span>
                    </button>
                    <button onClick={() => {scrollToElement("aboutMe")}}>
                        <span>About me</span>
                    </button>
                    <button onClick={() => {scrollToElement("mainProjects")}}>
                        <span>Main projects</span>
                    </button>
                    <button onClick={() => {scrollToElement("experiences&Educations")}}>
                        <span>Experiences & Educations</span>
                    </button>
                    <button onClick={() => {scrollToElement("skills&Expertises")}}>
                        <span>Skills & Expertises</span>
                    </button>
                    <button onClick={() => {scrollToElement("contact")}}>
                        <span>Contact</span>
                    </button>
                </div>

                {/* Menu mobile */}
                <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
                    <button onClick={() => { scrollToElement("profile"); setIsMobileMenuOpen(false); }}>
                        <span>Profile</span>
                    </button>
                    <button onClick={() => { scrollToElement("aboutMe"); setIsMobileMenuOpen(false); }}>
                        <span>About me</span>
                    </button>
                    <button onClick={() => { scrollToElement("mainProjects"); setIsMobileMenuOpen(false); }}>
                        <span>Main projects</span>
                    </button>
                    <button onClick={() => { scrollToElement("experiences&Educations"); setIsMobileMenuOpen(false); }}>
                        <span>Experiences & Educations</span>
                    </button>
                    <button onClick={() => { scrollToElement("skills&Expertises"); setIsMobileMenuOpen(false); }}>
                        <span>Skills & Expertises</span>
                    </button>
                    <button onClick={() => { scrollToElement("contact"); setIsMobileMenuOpen(false); }}>
                        <span>Contact</span>
                    </button>
                </div>

            </nav>
            <header className={styles.header}>
                <img className={styles.photo} src={data.users[0].picture} alt="photo"/>
                <h1 id="profile">{(data.users[0].firstname + " " + data.users[0].lastname).toUpperCase()}</h1>
                <h3 className={styles.title}>
                    {[...title].map((char, index) => (
                        <span key={index} className={styles.letter} style={{ animationDelay: `${index * 0.06}s` }}>
                            {char}
                        </span>
                    ))}
                </h3>
                <h4>{userData.description || "..."}</h4>

                <div className={styles.roundedTexts}>
                    {userData.roundedTexts.map((element, index) => (
                        <RoundedText key={index} data={{icon: element.icon, text: element.text}}/>
                    ))}
                </div>

                <div className={styles.iconTextButtons}>
                    {userData.socialLinksData.map((element, index) => (
                        <IconTextButton key={index} data={{
                        icon: element.icon,
                        text: element.text,
                        iconColor: element.iconColor,
                        textColor: element.textColor,
                        backgroundColor: element.backgroundColor,
                        link: element.link,
                        }} />
                    ))}
                </div>
            </header>

            <main className={styles.main}>
                <AboutMe id="aboutMe" data={{data, userData}}/>
                <Portfolio id="mainProjects" data={{data}}/>
                <ExperienceEducation id="experiences&Educations" data={{data}}/>
                <Skills id="skills&Expertises" data={{data}}/>
                <Form id="contact" data={{data, userData}}/>
            </main>
        </div>
    );
}