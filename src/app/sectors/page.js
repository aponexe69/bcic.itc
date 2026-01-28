'use client';

import { useState } from 'react';
import styles from './sectors.module.css';

const sectors = [
    {
        id: 'problem-solving',
        icon: '🧩',
        title: 'Problem Solving',
        description: 'Practice on online judges, join contests, build ranks and recognition. Great for your CV/portfolio.',
        details: [
            'Daily problem sets & editorial reviews',
            'Weekly mock contests with live standings',
            'Post-contest upsolving sessions & team discussions',
        ],
        link: 'https://codeforces.com/problemset',
        linkText: 'Try Codeforces',
    },
    {
        id: 'frontend',
        icon: '🎨',
        title: 'Front-End Development',
        description: 'Focus on the visual side of web/apps: layout, UI/UX, and design systems.',
        details: [
            'Design mockups & interactive prototypes',
            'Style guides, color systems, and component libraries',
            'Launch pages fast with WordPress builders',
        ],
        link: 'https://wordpress.org/themes/',
        linkText: 'Explore Themes',
    },
    {
        id: 'backend',
        icon: '⚙️',
        title: 'Back-End Development',
        description: 'Work on the logic, data, and performance behind apps and services.',
        details: [
            'Design and build REST/GraphQL APIs',
            'Model data & write efficient queries',
            'Ship mobile apps with Flutter + Dart',
        ],
        link: 'https://docs.flutter.dev/',
        linkText: 'Open Flutter Docs',
    },
    {
        id: 'robotics',
        icon: '🤖',
        title: 'Robotics',
        description: 'Build drones, line follower robots, and vision-based bots.',
        details: [
            'Approx. 15–20k BDT per team of 5',
            'Shared hardware kits, safety & lab guidelines',
            'Weekly build sprints + demo days',
        ],
        link: null,
        linkText: null,
    },
];

export default function Sectors() {
    const [openSector, setOpenSector] = useState(null);

    return (
        <div className={styles.sectors}>
            <div className={styles.hero}>
                <div className={styles.container}>
                    <h1>Explore Your Club Sectors</h1>
                    <p>Pick a path, open the details, and jump into hands-on activities. Everything here is CV-friendly and future-proof.</p>
                </div>
            </div>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {sectors.map((sector) => (
                            <div
                                key={sector.id}
                                className={`${styles.card} ${openSector === sector.id ? styles.cardOpen : ''}`}
                            >
                                <div
                                    className={styles.cardHeader}
                                    onClick={() => setOpenSector(openSector === sector.id ? null : sector.id)}
                                >
                                    <div className={styles.cardIcon}>{sector.icon}</div>
                                    <div className={styles.cardInfo}>
                                        <h3>{sector.title}</h3>
                                        <p>{sector.description}</p>
                                    </div>
                                    <span className={styles.toggle}>
                                        {openSector === sector.id ? '−' : '+'}
                                    </span>
                                </div>

                                {openSector === sector.id && (
                                    <div className={styles.cardBody}>
                                        <ul>
                                            {sector.details.map((detail, index) => (
                                                <li key={index}>{detail}</li>
                                            ))}
                                        </ul>
                                        {sector.link && (
                                            <a
                                                href={sector.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={styles.button}
                                            >
                                                {sector.linkText}
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
