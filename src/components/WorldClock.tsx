import { Component } from 'react';
import styles from './WorldClock.module.css';

interface WorldClockProps {
  id: number;
  name: string;
  timezone: number;
  onDelete: (id: number) => void;
}

interface WorldClockState {
  now: Date;
}

export class WorldClock extends Component<WorldClockProps, WorldClockState> {
  private timerId: ReturnType<typeof setInterval> | undefined;

  state: WorldClockState = {
    now: new Date(),
  };

  componentDidMount() {
    this.timerId = setInterval(() => {
      this.setState({ now: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  private getCityTime(): Date {
    const { timezone } = this.props;
    const now = this.state.now;
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + timezone * 3600000);
  }

  render() {
    const { id, name, onDelete } = this.props;
    const cityTime = this.getCityTime();

    const time = cityTime.toLocaleTimeString('ru-RU', { hour12: false });

    const seconds = cityTime.getSeconds();
    const minutes = cityTime.getMinutes();
    const hours = cityTime.getHours() % 12;
    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = hours * 30 + minutes * 0.5;

    return (
      <div className={styles.clockCard}>
        <button className={styles.clockDelete} onClick={() => onDelete(id)}>✕</button>
        <h3>{name}</h3>
        <div className={styles.clockDigital}>{time}</div>

        <div className={styles.clockAnalog}>
          <div className={`${styles.hand} ${styles.handHour}`} style={{ transform: `rotate(${hourDeg}deg)` }} />
          <div className={`${styles.hand} ${styles.handMinute}`} style={{ transform: `rotate(${minuteDeg}deg)` }} />
          <div className={`${styles.hand} ${styles.handSecond}`} style={{ transform: `rotate(${secondDeg}deg)` }} />
          <div className={styles.clockCenter} />
        </div>
      </div>
    );
  }
}
