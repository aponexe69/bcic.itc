'use client';

import styles from './Pricing.module.css';

const plans = [
    {
        title: 'Web Design',
        details: ['Date: 6th January', 'Submit via: Pen Drive & Google Form', 'Complete Google form'],
        link: 'https://shorturl.at/RoWJi',
        icon: '🌐',
    },
    {
        title: 'C Programming',
        details: ['Date: 6th January', '01 Advisor Team', 'Submit via: Pen Drive & Google Form'],
        link: 'https://shorturl.at/RoWJi',
        icon: '💻',
    },
    {
        title: 'House Logo Design',
        details: ['Date: 6th January', 'Submit via: Pen Drive & Google Form', 'Complete Google form'],
        link: 'https://shorturl.at/RoWJi',
        icon: '🎨',
    },
    {
        title: 'Gaming',
        details: ['Date: 5th January', 'Game: Need for Speed Most Wanted (2012)', 'Complete Google form'],
        link: 'https://shorturl.at/RoWJi',
        icon: '🎮',
    },
];

export default function Pricing() {
    return (
        <section className={styles.pricing}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.subtitle}>Pricing Plans</span>
                    <h2>Registration Fee</h2>
                    <p>Join our exciting IT competitions and showcase your skills</p>
                </div>

                <div className={styles.faq}>
                    <h3>Frequently Asked Questions</h3>
                    <p>
                        Read our FAQ&apos;s to understand the details of services we&apos;re providing
                        to help you improve your website
                    </p>
                </div>

                <div className={styles.grid}>
                    {plans.map((plan, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardIcon}>{plan.icon}</div>
                            <h4>{plan.title}</h4>
                            <ul className={styles.features}>
                                {plan.details.map((detail, i) => (
                                    <li key={i}>{detail}</li>
                                ))}
                            </ul>
                            <a
                                href={plan.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.button}
                            >
                                Sign up now
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
