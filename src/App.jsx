import ClinicClock from './components/clinic/ClinicClock';
import { useState } from 'react';
import WaitingRoomDice from './components/clinic/WaitingRoomDice';
import Navbar from './components/layout/Navbar';
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner';
import Footer from './components/layout/Footer';
import DoctorCard from './components/doctors/DoctorCard';

function App() {
  const [isNightShift, setIsNightShift] = useState(false);
  const [showClock, setShowClock] = useState(true);

  const activeDoctors = 6;
  const patientsAssigned = 14;
  const appointmentsToday = 11;

  const [doctor, setDoctor] = useState({
  id: 1,
  name: "Dr. Amine Alaoui",
  specialty: "Cardiologie",
  box: 3,
  fee: 300,
  photo: "",
  isAvailable: true
});
 const availableDoctors = doctor.isAvailable ? 4 : 3;

function handleToggleAvailability(id) {
  setDoctor(prev => {
    if (prev.id === id) {
      return {
        ...prev,
        isAvailable: !prev.isAvailable
      };
    }

    return prev;
  });
}
  return (
    <div className={isNightShift ? "tm-app night-shift" : "tm-app"}>

      <Navbar />

      <div className="tm-container">

        <ClinicStatusBanner />

          <button
            className="tm-btn-primary"
            onClick={() => setIsNightShift(prev => !prev)}
          >
            {isNightShift ? "Mode Jour" : "Mode Garde de Nuit"}
          </button>
          <button
              className="tm-btn-secondary"
              onClick={() => setShowClock(prev => !prev)}
            >
              {showClock ? "Masquer Horloge" : "Afficher Horloge"}
            </button>

            {showClock && <ClinicClock isNightShift={isNightShift} />}
        <section className="tm-kpi-grid">

          <article className="tm-kpi-card">
            <span>Médecins Actifs</span>
            <strong>{activeDoctors}</strong>
          </article>

          <article className="tm-kpi-card">
            <span>Disponibles</span>
            <strong className="text-teal">
              {availableDoctors}
            </strong>
          </article>

          <article className="tm-kpi-card">
            <span>Patients Orientés</span>
            <strong className="text-amber">
              {patientsAssigned}
            </strong>
          </article>

          <article className="tm-kpi-card">
            <span>RDV du Jour</span>
            <strong className="text-blue">
              {appointmentsToday}
            </strong>
          </article>

        </section>

        <DoctorCard
          doctor={doctor}
          onToggleAvailability={handleToggleAvailability}
        />

        <WaitingRoomDice onPatientOriented={() => {}} />

      </div>

      <Footer />

    </div>
  );
}

export default App;