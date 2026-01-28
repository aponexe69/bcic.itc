import styles from './about.module.css';

const highlights = [
    {
        icon: '🚀',
        title: 'Tech-Focused Learning',
        description: 'Stay ahead with the latest IT knowledge and innovations.',
    },
    {
        icon: '🤝',
        title: 'Collaborative Growth',
        description: 'Work together on exciting projects and competitions.',
    },
    {
        icon: '🌍',
        title: 'Networking',
        description: 'Connect with industry professionals and like-minded peers.',
    },
    {
        icon: '💡',
        title: 'Innovation & Creativity',
        description: 'Bring your ideas to life through real-world IT solutions.',
    },
];

export default function About() {
    return (
        <div className={styles.about}>
            <div className={styles.hero}>
                <div className={styles.container}>
                    <h1>BCIC IT Club</h1>
                    <p className={styles.tagline}>Innovating. Learning. Connecting.</p>
                </div>
            </div>

            <section className={styles.content}>
                <div className={styles.container}>
                    <h2>About Us</h2>
                    <p className={styles.description}>
                        The BCIC IT Club is a dynamic student community dedicated to cultivating
                        knowledge, skills, and passion for Information Technology. We aim to empower
                        students with hands-on experience, innovative thinking, and collaboration
                        opportunities.
                    </p>
                    <p className={styles.description}>
                        Through workshops, competitions, and projects, members gain both technical
                        expertise and real-world exposure, preparing themselves for future success
                        in the tech industry.
                    </p>

                    <div className={styles.highlights}>
                        {highlights.map((item, index) => (
                            <div key={index} className={styles.card}>
                                <div className={styles.icon}>{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
