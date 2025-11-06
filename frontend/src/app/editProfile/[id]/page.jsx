"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { IoReturnUpBackSharp } from "react-icons/io5";
import styles from "../../createProfile/page.module.css";
import Loading from "@/component/loading";
import ErrorView from "@/component/pageError";

export default function EditProfile({ params }) {
    const resolvedParams = use(params);
    const userId = resolvedParams.id;
    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [educations, setEducations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const [user, setUser] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        picture: "",
        title: "",
        description: "",
        location: "",
        emailToken: "",
        socialFirstLink: "",
        socialSecondLink: "",
        aboutMeDesc: "",
        majorProjects: "",
        yearsExperience: "",
        customerSatisfaction: "",
        canOfRedbull: "",
        boxColor1: "#3b82f6",
        boxColor2: "#10b981",
        boxColor3: "#f59e0b",
        boxColor4: "#ef4444",
        navBarColor: "#3b82f6"
    });

    useEffect(() => {
        const load = async () => {
            try {
                const response = await fetch(`http://localhost:8000/view.php?user_id=${userId}`, { cache: "no-store" });
                if (!response.ok) throw new Error(`HTTP error ${response.status}`);
                const data = await response.json();
                if (!data.users || !data.users.length) throw new Error("User not found");
                const u = data.users[0];
                setUser({
                    firstname: u.firstname || "",
                    lastname: u.lastname || "",
                    email: u.email || "",
                    phone: u.phone || "",
                    picture: u.picture || "",
                    title: u.title || "",
                    description: u.description || "",
                    location: u.location || "",
                    emailToken: u.emailToken || "",
                    socialFirstLink: u.socialFirstLink || "",
                    socialSecondLink: u.socialSecondLink || "",
                    aboutMeDesc: u.aboutMeDesc || "",
                    majorProjects: u.majorProjects || "",
                    yearsExperience: u.yearsExperience || "",
                    customerSatisfaction: u.customerSatisfaction || "",
                    canOfRedbull: u.canOfRedbull || "",
                    boxColor1: u.boxColor1 || "#0f172a",
                    boxColor2: u.boxColor2 || "#f59e0b",
                    boxColor3: u.boxColor3 || "#3b82f6",
                    boxColor4: u.boxColor4 || "#10b981",
                    navBarColor: u.navBarColor || "#3b82f6"
                });
                setEducations((data.educations || []).map(ed => ({
                    name: ed.name || "",
                    description: ed.description || "",
                    startdate: ed.startdate || "",
                    enddate: ed.enddate || "",
                    color: ed.color || "#10b981"
                })));
                setExperiences((data.experiences || []).map(ex => ({
                    name: ex.name || "",
                    description: ex.description || "",
                    startdate: ex.startdate || "",
                    enddate: ex.enddate || "",
                    color: ex.color || "#3b82f6"
                })));
                setProjects((data.projects || []).map(p => ({
                    title: p.title || "",
                    description: p.description || "",
                    icon: String(p.icon ?? ""),
                    color: p.color || "",
                    link: p.link || "",
                    startdate: p.startdate || "",
                    enddate: p.enddate || "",
                })));
                setSkills((data.skills || []).map(s => ({
                    name: s.name || "",
                    category: s.category || "",
                    level: String(s.level ?? ""),
                })));
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [userId]);

    const handleUserChange = (e) => {
        const { name, value } = e.target;
        setUser((u) => ({ ...u, [name]: value }));
    };

    // Educations
    const addEducation = () => setEducations([...educations, { name: "", description: "", startdate: "", enddate: "", color: "" }]);
    const removeEducation = (index) => setEducations(educations.filter((_, i) => i !== index));

    const updateEducationField = (index, e) => {
        const { name, value } = e.target;
        setEducations(educations.map((ed, i) => (i === index ? { ...ed, [name]: value } : ed)));
    };

    // Experiences
    const addExperience = () => setExperiences([...experiences, { name: "", description: "", startdate: "", enddate: "", color: "" }]);
    const removeExperience = (index) => setExperiences(experiences.filter((_, i) => i !== index));

    const updateExperienceField = (index, e) => {
        const { name, value } = e.target;
        setExperiences(experiences.map((ex, i) => (i === index ? { ...ex, [name]: value } : ex)));
    };

    // Projects
    const addProject = () => setProjects([...projects, { title: "", description: "", icon: "", color: "", link: "", startdate: "", enddate: "" }]);
    const removeProject = (index) => setProjects(projects.filter((_, i) => i !== index));

    const updateProjectField = (index, e) => {
        const { name, value } = e.target;
        setProjects(projects.map((p, i) => (i === index ? { ...p, [name]: value } : p)));
    };

    // Skills
    const addSkill = () => setSkills([...skills, { name: "", category: "", level: "" }]);
    const removeSkill = (index) => setSkills(skills.filter((_, i) => i !== index));

    const updateSkillField = (index, e) => {
        const { name, value } = e.target;
        setSkills(skills.map((s, i) => (i === index ? { ...s, [name]: value } : s)));
    };

    // validation
    const onSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const postData = { user, skills, projects, experiences, educations };
            const response = await fetch(`http://localhost:8000/edit.php?user_id=${userId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(postData),
            });
            
            const responseText = await response.text();
            console.log("Raw response:", responseText);
            
            let data;
            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                throw new Error("Server returned non-JSON response: " + responseText.substring(0, 200));
            }
            
            if (!response.ok || data.error) throw new Error(data.error || "Error");
            alert("Profile updated successfully");
            window.location.href = "/profile/" + userId;
        } catch (err) {
            alert("Error: " + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <Loading/>;
    }

    if (error) {
        return <ErrorView/>;
    }

    return (
        <div className={styles.container}>
            <Link className={styles.linkBack} href={"../"}>
                <IoReturnUpBackSharp />
            </Link>
            <h1 className={styles.h1}>Edit profile</h1>
            <form onSubmit={onSubmit} className={styles.form}>
                <div className={styles.card}>
                    <h2 className={styles.h2}>User informations</h2>
                    <div className={styles.grid2}>
                        <input name="firstname" placeholder="Firstname" value={user.firstname} onChange={handleUserChange} required />
                        <input name="lastname" placeholder="Lastname" value={user.lastname} onChange={handleUserChange} required />
                    </div>
                    <div className={styles.grid2}>
                        <input name="email" placeholder="Email" value={user.email} onChange={handleUserChange} required />
                        <input name="phone" placeholder="Phone" value={user.phone} onChange={handleUserChange} />
                    </div>
                    <div className={styles.grid2}>
                        <input name="location" placeholder="Location" value={user.location} onChange={handleUserChange} />
                        <input name="picture" placeholder="Picture URL" value={user.picture} onChange={handleUserChange} />
                    </div>
                        <input name="title" placeholder="Title" value={user.title} onChange={handleUserChange} />
                        <textarea name="description" placeholder="Short description" value={user.description} onChange={handleUserChange} />
                        <textarea name="aboutMeDesc" placeholder="About me (HTML allowed)" value={user.aboutMeDesc} onChange={handleUserChange} />
                    <div className={styles.grid4}>
                        <input name="majorProjects" placeholder="Major Projects (ex: 2)" value={user.majorProjects} onChange={handleUserChange} />
                        <input name="yearsExperience" placeholder="Years exp (ex: 3)" value={user.yearsExperience} onChange={handleUserChange} />
                        <input name="customerSatisfaction" placeholder="Satisfaction (ex: 94)" value={user.customerSatisfaction} onChange={handleUserChange} />
                        <input name="canOfRedbull" placeholder="Redbull (ex: ∞)" value={user.canOfRedbull} onChange={handleUserChange} />
                    </div>
                    <div className={styles.grid2}>
                        <input name="socialFirstLink" placeholder="Social link #1 (LinkedIn)" value={user.socialFirstLink} onChange={handleUserChange} />
                        <input name="socialSecondLink" placeholder="Social link #2 (GitHub)" value={user.socialSecondLink} onChange={handleUserChange} />
                    </div>
                    <input name="emailToken" placeholder="Form token (Formspree)" value={user.emailToken} onChange={handleUserChange} />
                    
                    <h3>About Me Cards Colors</h3>
                    <div className={styles.grid5}>
                        <div>
                            <label htmlFor="navBarColor">Navbar background color</label>
                            <input style={{padding: "1.75%"}} name="navBarColor" id="navBarColor" type="color" value={user.navBarColor} onChange={handleUserChange} />
                        </div>
                        <div>
                            <label htmlFor="boxColor1">Card 1 Color</label>
                            <input style={{padding: "1.75%"}} name="boxColor1" id="boxColor1" type="color" value={user.boxColor1} onChange={handleUserChange} />
                        </div>
                        <div>
                            <label htmlFor="boxColor2">Card 2 Color</label>
                            <input style={{padding: "1.75%"}} name="boxColor2" id="boxColor2" type="color" value={user.boxColor2} onChange={handleUserChange} />
                        </div>
                        <div>
                            <label htmlFor="boxColor3">Card 3 Color</label>
                            <input style={{padding: "1.75%"}} name="boxColor3" id="boxColor3" type="color" value={user.boxColor3} onChange={handleUserChange} />
                        </div>
                        <div>
                            <label htmlFor="boxColor4">Card 4 Color</label>
                            <input style={{padding: "1.75%"}} name="boxColor4" id="boxColor4" type="color" value={user.boxColor4} onChange={handleUserChange} />
                        </div>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.cardHalf}>
                        <h2>Educations</h2>
                        {educations.map((ed, i) => (
                            <div key={i} className={styles.item}>
                                <input name="name" placeholder="Name" value={ed.name || ""} onChange={(e) => updateEducationField(i, e)} />
                                <input name="description" placeholder="Description" value={ed.description || ""} onChange={(e) => updateEducationField(i, e)} />
                                <div className={styles.grid3}>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="startdateEdu">Start date</label>
                                        <input style={{colorScheme: "blue"}} type="date" id="startdateEdu" name="startdate" value={ed.startdate || ""} onChange={(e) => updateEducationField(i, e)} />
                                    </div>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="enddateEdu">End date</label>
                                        <input style={{colorScheme: "blue"}} type="date" id="enddateEdu" name="enddate" value={ed.enddate || ""} onChange={(e) => updateEducationField(i, e)} />
                                    </div>
                                    <div>
                                        <label htmlFor="colorPickerEdu">Theme Color</label>
                                        <input style={{padding: "1.75%"}} name="color" id="colorPickerEdu" type="color" value={ed.color || "#10b981"} onChange={(e) => updateEducationField(i, e)} />
                                    </div>
                                </div>
                                <button type="button" className={styles.smallBtn} onClick={() => removeEducation(i)}>Remove</button>
                            </div>
                        ))}
                        <button type="button" onClick={addEducation}>+ Add</button>
                    </div>

                    <div className={styles.cardHalf}>
                        <h2>Experiences</h2>
                        {experiences.map((ex, i) => (
                            <div key={i} className={styles.item}>
                                <input name="name" placeholder="Name" value={ex.name || ""} onChange={(e) => updateExperienceField(i, e)} />
                                <input name="description" placeholder="Description" value={ex.description || ""} onChange={(e) => updateExperienceField(i, e)} />
                                <div className={styles.grid3}>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="startdateEx">Start date</label>
                                        <input style={{colorScheme: "blue"}} type="date" id="startdateEx" name="startdate" value={ex.startdate || ""} onChange={(e) => updateExperienceField(i, e)} />
                                    </div>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="enddateEx">End date</label>
                                        <input style={{colorScheme: "blue"}} type="date" id="enddateEx" name="enddate" value={ex.enddate || ""} onChange={(e) => updateExperienceField(i, e)} />
                                    </div>
                                    <div>
                                        <label htmlFor="colorPickerEx">Theme Color</label>
                                        <input style={{padding: "1.75%"}} name="color" id="colorPickerEx" type="color" value={ex.color || "#3b82f6"} onChange={(e) => updateExperienceField(i, e)} />
                                    </div>
                                </div>
                                <button type="button" className={styles.smallBtn} onClick={() => removeExperience(i)}>Remove</button>
                            </div>
                            ))}
                        <button type="button" onClick={addExperience}>+ Add</button>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.cardHalf}>
                        <h2>Projects</h2>
                        {projects.map((p, i) => (
                            <div key={i} className={styles.item}>
                                <input name="title" placeholder="Title" value={p.title || ""} onChange={(e) => updateProjectField(i, e)} />
                                <input name="description" placeholder="Description (HTML allowed)" value={p.description || ""} onChange={(e) => updateProjectField(i, e)} />
                                <div className={styles.grid3}>
                                    <input name="icon" placeholder="Icon (1/2)" value={p.icon || ""} onChange={(e) => updateProjectField(i, e)} />
                                    <input name="link" placeholder="Link" value={p.link || ""} onChange={(e) => updateProjectField(i, e)} />
                                    <div>
                                        <label htmlFor="colorPickerPr">Icon color</label>
                                        <input style={{padding: "1.75%"}} name="color" id="colorPickerPr" type="color" value={p.color || ""} onChange={(e) => updateProjectField(i, e)} />
                                    </div>
                                </div>
                                <div className={styles.grid2}>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="startdatePr">Start date</label>
                                        <input style={{colorScheme: "blue"}} id="enddatePr" type="date" name="startdate" value={p.startdate || ""} onChange={(e) => updateProjectField(i, e)} />
                                    </div>
                                    <div>
                                        <label className={styles.inputLabel} htmlFor="enddatePr">End date</label>
                                        <input style={{colorScheme: "blue"}} id="enddatePr" type="date" name="enddate" value={p.enddate || ""} onChange={(e) => updateProjectField(i, e)} />
                                    </div>
                                </div>
                                <button type="button" className={styles.smallBtn} onClick={() => removeProject(i)}>Remove</button>
                            </div>
                        ))}
                        <button type="button" onClick={addProject}>+ Add</button>
                    </div>

                    <div className={styles.cardHalf}>
                        <h2>Skills</h2>
                        {skills.map((s, i) => (
                        <div key={i} className={styles.item}>
                            <div className={styles.grid3}>
                                <input name="name" placeholder="Name" value={s.name || ""} onChange={(e) => updateSkillField(i, e)} />
                                <input name="category" placeholder="Category (Technical/Creative/Soft)" value={s.category || ""} onChange={(e) => updateSkillField(i, e)} />
                                <input name="level" type="number" min="0" max="100" placeholder="Level (0-100)" value={s.level || ""} onChange={(e) => updateSkillField(i, e)} />
                            </div>
                            <button type="button" className={styles.smallBtn} onClick={() => removeSkill(i)}>Remove</button>
                        </div>
                        ))}
                        <button type="button" onClick={addSkill}>+ Add</button>
                    </div>
                </div>

                <button type="submit" className={styles.submit} disabled={submitting}>
                    {submitting ? "Saving..." : "Save changes"}
                </button>
            </form>
        </div>
    );
}
