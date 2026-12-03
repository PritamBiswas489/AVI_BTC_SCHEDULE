import styles from './booking.module.css';
import { addMinutesToTime, formatTime } from './formatTime.js';

export default function TimeStep({ dateLabel, slots, intervalTime, selectedTime, onSelectTime, onBack, onContinue }) {
  const available = slots.filter(slot => slot.available !== false);
  return (
    <section className={styles.card}>
      <div className={styles.selectionSummary}>
        <span className={styles.summaryIcon}>📅</span>
        <div><small>התאריך שנבחר:</small><strong>{dateLabel}</strong></div>
      </div>

      <h2 className={styles.sectionTitle}>בחרו טווח שעות לשיחה</h2>
      <h2 className={styles.timezoneNote}>נציג שלנו ייצור איתכם קשר במהלך טווח השעות שתבחרו.</h2>
      <p className={styles.timezoneNote}>שעון ישראל</p>
      {available.length ? (
        <div className={styles.slotGrid}>
          {available.map(slot => (
            <button
              type="button"
              key={slot.time}
              className={`${styles.slotButton} ${selectedTime === slot.time ? styles.slotSelected : ''}`}
              onClick={() => onSelectTime(slot.time)}
            >
              {formatTime(slot.time)} - {formatTime(addMinutesToTime(slot.time, intervalTime))}
            </button>
          ))}
        </div>
      ) : <div className={styles.emptyState}>אין שעות זמינות בתאריך הזה.</div>}

      <button type="button" className={styles.softAction} onClick={onBack}>לא מצאתם שעה מתאימה? בחרו תאריך אחר</button>
      <button className={styles.primaryButton} type="button" disabled={!selectedTime} onClick={onContinue}>המשך לאישור</button>
    </section>
  );
}
