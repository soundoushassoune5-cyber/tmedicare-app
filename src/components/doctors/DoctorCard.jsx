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
      <img src={photo} alt={name} />
      <h3>{name}</h3>
      <p>{specialty}</p>
      <p>Box : {box}</p>
      <p>Tarif : {fee} DH</p>
    </article>
  );
}

export default DoctorCard;