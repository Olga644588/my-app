import { Component } from 'react';
import { WorldClock } from './WorldClock';
import type { ClockItem } from '../types';
import styles from './WorldClockList.module.css';

interface WorldClockListProps {
  clocks: ClockItem[];
  onDelete: (id: number) => void;
}

export class WorldClockList extends Component<WorldClockListProps> {
  render() {
    const { clocks, onDelete } = this.props;
    return (
      <div className={styles.list}>
        {clocks.map((clock) => (
          <WorldClock
            key={clock.id}
            id={clock.id}
            name={clock.name}
            timezone={clock.timezone}
            onDelete={onDelete}
          />
        ))}
      </div>
    );
  }
}
