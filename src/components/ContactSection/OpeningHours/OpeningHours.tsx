'use client';

import { useSyncExternalStore } from 'react';
import { OPENING_HOURS } from '@/data/business';
import styles from './OpeningHours.module.css';

const subscribe = () => () => {};

function getTodayIndex(): number {
  const today = new Date().getDay();
  return today === 0 ? 6 : today - 1;
}

const getServerSnapshot = (): number | null => null;

const OpeningHours = () => {
  const todayIndex = useSyncExternalStore(subscribe, getTodayIndex, getServerSnapshot);

  return (
    <div className={styles.hours}>
      <h3>
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        Horaires d&apos;ouverture
      </h3>

      <ul className={styles.list}>
        {OPENING_HOURS.map((item, index) => (
          <li
            key={item.day}
            className={`${styles.item} ${item.closed ? styles.closed : ''} ${index === todayIndex ? styles.today : ''}`}
          >
            <span className={styles.day}>{item.day}</span>
            <span className={styles.separator}></span>
            <span className={styles.time}>{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OpeningHours;
