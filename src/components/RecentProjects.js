'use client';

import Link from 'next/link';
import styles from './RecentProjects.module.css';

const projects = [
    {
        id: 1,
        title: 'Submission for 1st Inter House IT Competition',
        category: 'Announcement',
        image: '/images/project1.jpg',
        href: '#',
    },
    {
        id: 2,
        title: "Here are the submission links for all segments. Don't wait—submit now!",
        category: 'Announcement',
        image: '/images/project2.jpg',
        href: '#',
    },
    {
        id: 3,
        title: 'Beautiful Photo Gallery',
        category: 'Gallery',
        image: '/images/project3.jpg',
        href: '#',
    },
    {
        id: 4,
        title: 'Unleash your creativity and technical skills in Web Designing!',
        category: 'Competition',
        image: '/images/project4.jpg',
        href: '#',
    },
    {
        id: 5,
        title: 'Leaders are born, not made. ✨',
        category: 'Inspiration',
        image: '/images/project5.jpg',
        href: '#',
    },
    {
        id: 6,
        title: 'The Faces Of BCIC College I T Forum. ❤️',
        category: 'Team',
        image: '/images/project6.jpg',
        href: '#',
    },
];

export default function RecentProjects() {
    return (
        <section className={styles.projects}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>Our Recent Projects</h2>
                    <p>Explore our latest initiatives and achievements</p>
                </div>

                <div className={styles.grid}>
                    {projects.map((project) => (
                        <Link key={project.id} href={project.href} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <div
                                    className={styles.image}
                                    style={{
                                        background: `linear-gradient(135deg, #A03048 0%, #2B3990 100%)`
                                    }}
                                >
                                    <div className={styles.placeholder}>
                                        <span>📸</span>
                                    </div>
                                </div>
                                <span className={styles.category}>{project.category}</span>
                            </div>
                            <div className={styles.content}>
                                <h3>{project.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
