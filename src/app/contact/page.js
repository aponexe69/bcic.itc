import styles from './contact.module.css';

export default function Contact() {
    return (
        <div className={styles.contact}>
            <div className={styles.hero}>
                <div className={styles.container}>
                    <h1>Contact Us</h1>
                </div>
            </div>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.card}>
                        <h2>Send Messages</h2>
                        <p className={styles.description}>
                            Send me a feedback about my website and projects. For any collaboration,
                            feel free to reach out to me, I would be happy to get connected.
                        </p>

                        <div className={styles.info}>
                            <div className={styles.infoItem}>
                                <span className={styles.icon}>📧</span>
                                <div>
                                    <strong>Email</strong>
                                    <a href="mailto:apon10080@gmail.com">apon10080@gmail.com</a>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <span className={styles.icon}>📞</span>
                                <div>
                                    <strong>Phone</strong>
                                    <a href="tel:+8801772055605">01772055605</a>
                                </div>
                            </div>
                        </div>

                        <div className={styles.social}>
                            <a
                                href="https://facebook.com/BCICCOLLEGEITCLUB"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                            >
                                👥 Facebook Page
                            </a>
                            <a
                                href="mailto:apon10080@gmail.com"
                                className={styles.socialLink}
                            >
                                ✉️ Email Us
                            </a>
                            <a
                                href="tel:+8801772055605"
                                className={styles.socialLink}
                            >
                                📞 Call Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
