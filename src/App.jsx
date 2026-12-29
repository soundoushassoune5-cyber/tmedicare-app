import WaitingRoomDice from './components/clinic/WaitingRoomDice';
import Navbar from './components/layout/Navbar';
import ClinicStatusBanner from './components/clinic/ClinicStatusBanner';
import Footer from './components/layout/Footer';
import DoctorCard from './components/doctors/DoctorCard';

function App() {

  const activeDoctors = 6;
  const availableDoctors = 4;
  const patientsAssigned = 14;
  const appointmentsToday = 11;

  const doctor = {
    id: 1,
    name: "Dr. Amine Alaoui",
    specialty: "Cardiologie",
    box: 3,
    fee: 300,
    photo: ""
  };

  return (
    <div className="tm-app">

      <Navbar />

      <div className="tm-container">

        <ClinicStatusBanner />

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

        <DoctorCard doctor={doctor} />

        <WaitingRoomDice onPatientOriented={() => {}} />

      </div>

      <Footer />

    </div>
  );
}

export default App;