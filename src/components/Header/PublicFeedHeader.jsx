import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

const PublicFeedHeader = ({ onLogin }) => {
    const topics = [
        "Business", "Technology",
        "Health", "Education", "Politics", "Miltary & Defense ","AI & Robotics", "Entertainment", "Cricket", "Food", "Social", "Historical", 
        "Transportation",  "Environment",
    ];


    return (
        <header className={styles.header1}>
            <div className={styles.headertop1}>
                <div className={styles.headertop2}>
                    <img
                        src="/philonet.png"
                        alt="AI_Logo"
                        className={styles.logoicon1}
                        style={{ cursor: "pointer" }}
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    />
                    <div className={styles.logotext1}>Philonet.ai</div>
                </div>
                <button onClick={onLogin} className={styles.signinbtn}>
                   <Link to="/private" className={styles.linkdemo}> Sign In</Link>
                </button>
            </div>
            <div className={styles.navheader}>
                <nav className={styles.nav1}>
                    <ul className={styles.topiclist1}>
                        {topics.map((t) => (
                            <li key={t}>
                                <button className={styles.topicbtn1}>
                                    <span>{t}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default PublicFeedHeader;
