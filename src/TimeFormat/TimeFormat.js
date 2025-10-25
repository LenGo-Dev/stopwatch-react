import React from 'react';
import styles from './TimeFormat.module.scss';

const timeFormat = ms => {

  const totalMs = Math.floor(ms);
  const hours = Math.floor(totalMs / (3600 * 1000));
  const minutes = Math.floor((totalMs % (3600 * 1000)) / (60 * 1000));
  const seconds = Math.floor((totalMs % (60 * 1000)) / 1000);
  const milliseconds = totalMs % 1000;


  const pad = (num, size = 2) => String(num).padStart(size, '0');
  const padMs = (num) => String(num).padStart(3, '0');


  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${padMs(milliseconds)}`;
};

const TimeDisplay = ({ milliseconds }) => {
  return (
    <div className={styles.timer}>{timeFormat(milliseconds)}</div>
  );
};


export default TimeDisplay;