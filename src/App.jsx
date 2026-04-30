import { useEffect, useState } from "react";
import { getGuests, getGuest } from "./guests";

export default function App() {
  const [guestId, setGuestId] = useState(null);

  return (
    <>
      <h1>Guest List</h1>
      {guestId ? (
        <GuestDetails guestId={guestId} setGuestId={setGuestId} />
      ) : (
        <GuestList setGuestId={setGuestId} />
      )}
    </>
  );
}

function GuestList({ setGuestId }) {
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuests();
      setGuests(data);
    };
    syncGuests();
  }, []);

  return (
    <table className="guests">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
        </tr>
      </thead>

      <tbody>
        {guests.map((guest) => (
          <tr key={guest.id} onClick={() => setGuestId(guest.id)}>
            <td>{guest.name}</td>
            <td>{guest.email}</td>
            <td>{guest.phone}</td>
          </tr>
        ))}
        <p>Select a guest to see more details.</p>
      </tbody>
    </table>
  );
}

function GuestDetails({ guestId, setGuestId }) {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    // TODO
    const syncGuest = async () => {
      if (!guestId) return;

      const data = await getGuest(guestId);
      setGuest(data);
    };
    syncGuest();
  }, [guestId]);

  if (!guest) {
    return <p>Select a guest to see more details.</p>;
  }

  return (
    <article className="guest">
      <h2>
        {guest.name} #{guest.id}
      </h2>
      <p>
        <strong>Email:</strong> {guest.email}
      </p>
      <p>
        <strong>Phone:</strong> {guest.phone}
      </p>
      <p>
        <strong>Bio:</strong> {guest.bio}
      </p>
      <p>
        <strong>Job: </strong>
        {guest.job}
      </p>
      <button onClick={() => setGuestId(null)}>Back</button>
    </article>
  );
}
