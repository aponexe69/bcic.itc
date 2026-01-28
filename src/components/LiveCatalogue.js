'use client';

import Link from 'next/link';
import styles from './LiveCatalogue.module.css';

const catalogueItems = [
    {
        href: '/members',
        title: 'Organizing Committee',
        description: 'Meet the driving force behind our BCIC IT CLUB!',
        icon: '👥',
    },
    {
        href: 'https://bcic-itclub.blogspot.com/search/label/Announcement',
        title: 'Announcements',
        description: "All important announcement for all BCIC'an.",
        icon: '📢',
        external: true,
    },
    {
        href: 'https://www.facebook.com/BCICCOLLEGEITCLUB',
        title: 'Premium Support',
        description: 'We are always for your help.',
        icon: '💎',
        external: true,
    },
];

export default function LiveCatalogue() {
    return (
        <section className={styles.catalogue}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>Our Live Catalogue</h2>
                </div>

                <div className={styles.content}>
                    <div className={styles.featured}>
                        <div className={styles.videoWrapper}>
                            <div className={styles.videoPlaceholder}>
                                <div className={styles.dateOverlay}>
                                    <span className={styles.day}>6th</span>
                                    <span className={styles.month}>JANUARY</span>
                                </div>
                                <div className={styles.playButton}>▶</div>
                            </div>
                        </div>
                        <div className={styles.featuredContent}>
                            <h3>BCIC COLLEGE 1st INTER-HOUSE IT COMPETITION: A Showcase of Talent</h3>
                            <p>The stage is set, the clock is ticking... It&apos;s time for the 1st Inter-House IT Competition!</p>
                        </div>
                    </div>

                    <div className={styles.cards}>
                        {catalogueItems.map((item, index) => (
                            item.external ? (
                                <a
                                    key={index}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.card}
                                >
                                    <div className={styles.cardIcon}>{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </a>
                            ) : (
                                <Link key={index} href={item.href} className={styles.card}>
                                    <div className={styles.cardIcon}>{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </Link>
                            )
                        ))}
                    </div>
                </div>

                <div className={styles.digitalSolutions}>
                    <h3>BCIC IT Club: Empowering Businesses with Tailored Digital Solutions</h3>
                    <p>
                        At BCIC IT Club, we provide a range of industry-specific marketing solutions
                        designed to help businesses and startups expand their reach and connect with
                        more clients. Leveraging cutting-edge digital tools and innovative strategies,
                        we empower business owners to achieve their goals.
                    </p>
                </div>
            </div>
        </section>
    );
}
