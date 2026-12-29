function DoctorCard({ doctor, onToggleAvailability }) {
  const {
    name,
    specialty,
    box = "Non assigné",
    fee,
    photo
  } = doctor;

  return (
    <article className="tm-doctor-card">
      {photo && <img src={photo} alt={name} />}
      <h3>{name}</h3>
      <p>{specialty}</p>
      <p>Box : {box}</p>
      <p>Tarif : {fee} DH</p>
      <p>
        {doctor.isAvailable ? "Disponible" : "En consultation"}
      </p>

      <button
        className="tm-btn-primary"
        onClick={() => onToggleAvailability(doctor.id)}>
        Basculer disponibilité
      </button>

    </article>
  );
}

export default DoctorCard;