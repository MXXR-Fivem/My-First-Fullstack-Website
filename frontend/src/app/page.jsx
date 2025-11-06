"use client";

import styles from "./page.module.css";
import { useState, useEffect } from "react";
import Link from "next/link";
import Loading from "../component/loading";
import ErrorView from "../component/pageError";
import { FaEdit, FaPlus, FaMinus } from "react-icons/fa";
import { MdSchool } from "react-icons/md";

export default function Home() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [deleteMode, setDeleteMode] = useState(false);
	const [editMode, setEditMode] = useState(false);

	// fetch data when page is loading
	useEffect(() => {
		const fetchUsers = async () => {
			try {
				const response = await fetch("http://localhost:8000/users.php", { cache: "no-store" });
				if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
				const data = await response.json();
				const fetchedUsers = data.users || [];

				setUsers(fetchedUsers);
			} catch (err) {
				setError("Error during user fetch (" + err + ")");
			} finally {
				setLoading(false);
			}
		};
		fetchUsers();
	}, []);

	// delete user when click
	const deleteUser = async (e, user) => {
		if (deleteMode) {
			e.preventDefault();
			if (confirm(`Are you sure you want to delete ${user.firstname} ${user.lastname} ?`)) {
				try {
					const response = await fetch(`http://localhost:8000/delete.php?user_id=${user.id}`, {
						method: "DELETE",
					});
					if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
					setUsers(users.filter(otherUser => otherUser.id !== user.id));
					setDeleteMode(false);
				} catch (err) {
					console.error("Error deleting user:", err);
					alert("Error");
				}
			}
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

  	return (
		<div className={styles.bodyDiv}>

			<header className={styles.header}>

				{/* Top left Epitech text & icon */}
				<div className={styles.topBar}>
					<a href="https://www.epitech.eu" target="_blank" rel="noopener noreferrer" className={styles.schoolLink}>
						<h3>EPITECH PARIS STUDENT</h3>
						<MdSchool size={40} color="#0845b8ff" />
					</a>
				</div>

				<h1>Curriculum VITAE creator</h1>

				{/* Top right edit, add and remove btns */}
				<div className={styles.topBtns}>
					<Link className={styles.linkBack} href="/createProfile">
						<FaPlus/>
					</Link>
					<button 
						className={styles.linkBack} 
						onClick={() => { setDeleteMode(!deleteMode); if (!deleteMode) setEditMode(false); }}
						style={{
							backgroundColor: deleteMode ? "#ef4444" : "",
							color: deleteMode ? "white" : ""
						}}
					>
						<FaMinus/>
					</button>
					<button 
						className={styles.linkBack}
						onClick={() => { setEditMode(!editMode); if (!editMode) setDeleteMode(false); }}
						style={{
							backgroundColor: editMode ? "#f59e0b" : "",
							color: editMode ? "white" : "",
						}}>
						<FaEdit style={{ marginLeft: "10%", marginBottom: "4%" }}/>
					</button>
				</div>

				{/* main, profiles */}
				<div className={styles.cardParent}>
					{users.map((user) => {
						return (
							<Link 
							className={styles.card} 
								key={user.id} 
								href={deleteMode ? "#" : (editMode ? `/editProfile/${user.id}` : `/profile/${user.id}`)}
								onClick={(e) => deleteUser(e, user)}
								style={{
									backgroundColor: deleteMode ? "#fee2e2" : (editMode ? "#ffedd5" : "white"),
									borderColor: deleteMode ? "#ef4444" : (editMode ? "#f59e0b" : ""),
									cursor: deleteMode ? "pointer" : "default",
									position: deleteMode || editMode ? "relative" : ""
								}}
								onNavigate={() => {
									if (!deleteMode) {
									setLoading(true);
									}
								}}>
								<img className={styles.photo} src={user.picture || "./default-photo.png"} alt={`${user.firstname} ${user.lastname}`}/>
								<h2 style={{color: deleteMode ? "#dc2626" : (editMode ? "#b45309" : "")}}>{(user.firstname + " " + user.lastname).toUpperCase()}</h2>
								<h3 style={{color: deleteMode ? "#dc2626" : (editMode ? "#b45309" : "")}}>{user.title || "Future Developer"}</h3>
								<p style={{color: deleteMode ? "#dc2626" : (editMode ? "#b45309" : "")}}>{user.description || "Available soon"}</p>
								{deleteMode && (
								  <div className={styles.badgeDelete}><p>-</p></div>
								)}
								{editMode && (
								  <div className={styles.badgeEdit}><FaEdit style={{marginLeft: "10%", marginBottom: "4%"}} /></div>
								)}
							</Link>
						);
					})}
				</div>
			</header>
		</div>
	);
};