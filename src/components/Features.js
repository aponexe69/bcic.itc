'use client';

import styles from './Features.module.css';

const features = [
    {
        icon: '🎯',
        title: 'Tech-Focused',
        description: 'BCIC IT Club encourages students to stay updated with the latest technology trends.',
    },
    {
        icon: '🤝',
        title: 'Collaborative Learning',
        description: 'The club fosters teamwork by organizing events where students share knowledge and skills.',
    },
    {
        icon: '💡',
        title: 'Innovative Projects',
        description: 'BCIC IT Club helps students explore and create innovative tech solutions through hands-on projects.',
    },
    {
        icon: '🌐',
        title: 'Networking Opportunities',
        description: 'The club provides opportunities to connect with industry professionals and like-minded peers.',
    },
    {
        icon: '📚',
        title: 'Skill Enhancement',
        description: 'BCIC IT Club offers workshops and training sessions to help members enhance their technical skills.',
    },
    {
        icon: '💼',
        title: 'Real-World Exposure',
        description: 'The club organizes internships and partnerships with tech companies for practical experience.',
    },
];

export default function Features() {
    return (
        <section className={styles.features}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>OUR GREAT FEATURES</h2>
                    <p>Empowering students with knowledge, skills, and opportunities in Information Technology</p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
