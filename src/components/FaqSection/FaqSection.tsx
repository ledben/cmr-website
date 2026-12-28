"use client";

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/business';
import styles from './FaqSection.module.css';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`section section-primary ${styles.faqSection}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Questions Fréquentes</h2>
        <div className={styles.faqList}>
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div key={faq.question} className={styles.faqItem}>
                <button
                  id={questionId}
                  type="button"
                  className={styles.faqQuestion}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFaq(index)}
                >
                  {faq.question}
                  <span aria-hidden="true" className={`${styles.icon} ${isOpen ? styles.open : ''}`}>+</span>
                </button>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className={`${styles.faqAnswer} ${isOpen ? styles.open : ''}`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
