import styles from './members.module.css';

export default function Members() {
    return (
        <div className={styles.members}>
            <div className={styles.hero}>
                <div className={styles.container}>
                    <h1>Club Members</h1>
                    <p>Meet the amazing team behind BCIC IT Club</p>
                </div>
            </div>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.placeholder}>
                        <div className={styles.icon}>👥</div>
                        <h2>Coming Soon</h2>
                        <p>
                            Our club members directory is being updated. Check back soon to meet
                            the talented individuals who make BCIC IT Club what it is today!
                        </p>
                        <a
                            href="https://www.facebook.com/BCICCOLLEGEITCLUB"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.button}
                        >
                            Visit Our Facebook Page
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
