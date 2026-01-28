'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    const footerLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/', label: 'Privacy Policy' },
        { href: '/', label: 'Terms of use' },
        { href: 'https://www.facebook.com/aponexe69/', label: 'Contact Us', external: true },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.cta}>
                    <h3>Want to start a new project with us?</h3>
                    <Link href="/" className={styles.ctaButton}>
                        Let&apos;s Start!
                    </Link>
                </div>

                <div className={styles.content}>
                    <h4>Contact us for any improvement</h4>
                    <nav className={styles.nav}>
                        <ul className={styles.navList}>
                            {footerLinks.map((link) => (
                                <li key={link.label}>
                                    {link.external ? (
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.navLink}
                                        >
                                            {link.label}
                                        </a>
                                    ) : (
                                        <Link href={link.href} className={styles.navLink}>
                                            {link.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.credits}>
                        <a
                            href="https://www.facebook.com/aponexe69"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Asadujjaman Apon
                        </a>
                    </div>
                    <div className={styles.branding}>
                        <Link href="/">BCIC IT CLUB</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
