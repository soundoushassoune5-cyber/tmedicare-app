import React, { Component } from 'react';

class ClinicClock extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentTime: new Date().toLocaleTimeString('fr-FR'),
    };
  }

  componentDidMount() {
    console.log('ClinicClock monté');
    this.timerId = setInterval(() => {
      this.setState({ currentTime: new Date().toLocaleTimeString('fr-FR') });
    }, 1000);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.isNightShift !== this.props.isNightShift) {
      document.title = this.props.isNightShift
        ? 'TMedicare — Garde de Nuit'
        : 'TMedicare — Mode Jour';
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
    console.log('ClinicClock démonté');
  }

  render() {
    return (
      <div className="tm-clock-widget">
        <span>{this.state.currentTime}</span>
      </div>
    );
  }
}

export default ClinicClock;