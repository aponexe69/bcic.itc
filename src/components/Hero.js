'use client';

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const words = ['World', 'Nation', 'Life', 'Environment'];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % words.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className={styles.hero}>
            <div className={styles.floatingShapes}>
                <div className={`${styles.shape} ${styles.shape1}`}></div>
                <div className={`${styles.shape} ${styles.shape2}`}></div>
                <div className={`${styles.shape} ${styles.shape3}`}></div>
                <div className={`${styles.shape} ${styles.shape4}`}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.subtitle}>We are</span>
                    <h1 className={styles.title}>
                        For <span className={styles.highlight}>Everyone</span> for the
                        <br />Better Tomorrow.
                    </h1>
                    <div className={styles.focusArea}>
                        <span>Our Focus: </span>
                        <span className={styles.rotatingWord}>{words[currentIndex]}</span>
                    </div>
                    <p className={styles.description}>
                        The &quot;BCIC IT CLUB&quot; is a student organization that aims to inspire and
                        empower the students of BCIC College to engage in IT-related activities
                        and knowledge sharing. Its primary focus is to enhance students&apos;
                        understanding of Information Technology. The club actively organizes
                        various IT-focused events within the college and participates in IT
                        programs at other institutions to further promote its objectives and
                        foster a broader understanding of the field.
                    </p>
                </div>

                <div className={styles.illustration}>
                    <div className={styles.illustrationInner}>
                        <div className={styles.server}>
                            <div className={styles.serverRack}></div>
                            <div className={styles.serverRack}></div>
                            <div className={styles.serverRack}></div>
                        </div>
                        <div className={styles.monitor}>
                            <div className={styles.screen}></div>
                        </div>
                        <div className={styles.laptop}>
                            <div className={styles.laptopScreen}></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
