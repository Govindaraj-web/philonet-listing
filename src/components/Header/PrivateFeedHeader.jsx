import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";


const PrivateFeedHeader = ({ sticky }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
   
    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Blogs", href: "/" },
        { name: "About us", href: "/" },
        { name: "Privacy Policy", href: "/" },
        { name: "Terms", href: "/" },
    ];

    return (
        <>
            <header
                className={sticky ? `${styles.header} ${styles.sticky}` : styles.header}
            >
                <img
                    className={styles.logo}
                    src="/philonet.png"
                    alt="logo"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                />

                {/* Desktop Nav */}
                <nav className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href}>
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Profile + Settings */}
                <div className={styles.profset}>
                    <div className={styles.profile}>
                        <div className={styles.profileLog}>S</div>
                        SWASTI JAIN
                        <select className={styles.opti}></select>
                    </div>
                
                </div>

                {/* Mobile Menu Button */}
                <button className={styles.menuBtn} onClick={() => setIsMenuOpen(true)}>
                    <Menu size={24} />
                </button>
            </header>


            {/* Side Menu (Mobile) */}
            <div className={`${styles.sideMenu} ${isMenuOpen ? styles.open : ""}`}>
                <button className={styles.closeBtn} onClick={() => setIsMenuOpen(false)}>
                    <X size={24} />
                </button>

                <div className={styles.sideLinks}>
                    {navLinks.map((item) => (
                        <span
                            key={item.name}
                            className={styles.sideItem}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.name}
                        </span>
                    ))}
                    <div className={styles.sideProfile}>
                        <div className={styles.profileLog}>S</div>
                        SWASTI JAIN
                        <select className={styles.opti}></select>
                        
                        </div>
                    </div>
                </div>
          
        </>
    );
};

export default PrivateFeedHeader;
