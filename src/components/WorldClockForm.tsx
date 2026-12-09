import { Component, type SubmitEvent, type ChangeEvent } from 'react';

interface WorldClockFormProps {
  onAdd: (name: string, timezone: number) => void;
}

interface WorldClockFormState {
  name: string;
  timezone: string;
  error: string;
}

export class WorldClockForm extends Component<WorldClockFormProps, WorldClockFormState> {
  state: WorldClockFormState = {
    name: '',
    timezone: '0',
    error: '',
  };

  handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ name: e.target.value });
  };

  handleTimezoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ timezone: e.target.value });
  };

  handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, timezone } = this.state;

    if (!name.trim()) {
      this.setState({ error: 'Введите название города' });
      return;
    }
    const tz = Number(timezone);
    if (timezone.trim() === '' || Number.isNaN(tz) || tz < -12 || tz > 14) {
      this.setState({ error: 'Зона должна быть числом от -12 до 14' });
      return;
    }

    this.props.onAdd(name.trim(), tz);
    this.setState({ name: '', timezone: '0', error: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          placeholder="Город"
          value={this.state.name}
          onChange={this.handleNameChange}
        />
        <input
          type="number"
          step="0.5"
          placeholder="Часовой пояс (UTC)"
          value={this.state.timezone}
          onChange={this.handleTimezoneChange}
        />
        <button type="submit">Добавить</button>
        {this.state.error && <p style={{ color: 'red' }}>{this.state.error}</p>}
      </form>
    );
  }
}
