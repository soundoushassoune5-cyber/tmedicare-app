import React, { Component } from 'react';

class ClinicStatusBanner extends Component {
  constructor(props) {
    super(props);
    this.state = { emergencyCount: 2 };
  }

  handleAddEmergency = () => {
    this.setState((prev) => ({ emergencyCount: prev.emergencyCount + 1 }));
  };

  render() {
    return (
      <section className="tm-status-banner">
        <div>
          <strong>Statut Clinique :</strong> Accueil Ouvert • Urgences 24h/7j • Tanger
        </div>
        <div className="tm-emergency-box">
          <span className="tm-badge-danger">
            Cas Urgents : {this.state.emergencyCount}
          </span>
          <button
            className="tm-btn-primary tm-btn-sm"
            onClick={this.handleAddEmergency}
          >
            +1 Urgence
          </button>
        </div>
      </section>
    );
  }
}

export default ClinicStatusBanner;