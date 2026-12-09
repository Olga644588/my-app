import { Component } from 'react';
import { WorldClockForm } from './components/WorldClockForm';
import { WorldClockList } from './components/WorldClockList';
import type { ClockItem } from './types';
import styles from './App.module.css';

interface AppState {
  clocks: ClockItem[];
}

export class App extends Component<Record<string, never>, AppState> {
  state: AppState = { clocks: [] };

  handleAdd = (name: string, timezone: number) => {
    this.setState((prev) => ({
      clocks: [...prev.clocks, { id: Date.now(), name, timezone }],
    }));
  };

  handleDelete = (id: number) => {
    this.setState((prev) => ({
      clocks: prev.clocks.filter((clock) => clock.id !== id),
    }));
  };

  render() {
    return (
      <div className={styles.app}>
        <h1>Мировые часы</h1>
        <WorldClockForm onAdd={this.handleAdd} />
        <WorldClockList clocks={this.state.clocks} onDelete={this.handleDelete} />
      </div>
    );
  }
}
