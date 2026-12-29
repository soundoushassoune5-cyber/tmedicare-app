import { useState } from 'react';

function WaitingRoomDice({ onPatientOriented }) {
  const [boxNumber, setBoxNumber] = useState(1);
  const [patientsAssigned, setPatientsAssigned] = useState(0);
  const [priorityCount, setPriorityCount] = useState(0);

  const assignRandomBox = () => {
    const randomBox = Math.floor(Math.random() * 6) + 1;
    setBoxNumber(randomBox);
    setPatientsAssigned((prev) => prev + 1);
    if (randomBox === 6) setPriorityCount((prev) => prev + 1);
    if (onPatientOriented) onPatientOriented();
  };
  const handleReset = () => {
    setBoxNumber(1);
    setPatientsAssigned(0);
    setPriorityCount(0);
  };
  return (
    <section id="waiting" className="tm-panel tm-panel-accent">
      <h2>Salle d'Attente — Attribution Box (1 à 6)</h2>
      <div className="tm-dice-layout">
        <div className="tm-dice-box">
          <span>BOX</span>
          <strong>{boxNumber}</strong>
        </div>
        <div className="tm-dice-stats">
          <p>Patients orientés : <strong>{patientsAssigned}</strong></p>
          <p>Prioritaires (Box 6) : <strong>{priorityCount}</strong></p>
          {boxNumber === 6 && (
            <span className="tm-badge-danger">Alerte : Box 6 Prioritaire !</span>
          )}
        </div>
      </div>
      <div className="tm-btn-row">
        <button className="tm-btn-teal" onClick={assignRandomBox}>
          Attribuer un Box (1-6)
        </button>
        <button className="tm-btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </section>
  );
}
export default WaitingRoomDice;