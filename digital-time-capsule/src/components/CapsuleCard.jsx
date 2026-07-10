import Countdown from "./Countdown";

function CapsuleCard({ capsule, remove }) {
  const unlocked = new Date(capsule.unlockDate) <= new Date();

  return (
    <div className="card">
      <h2>{capsule.title}</h2>

      <Countdown date={capsule.unlockDate} />

      {unlocked ? (
        <p>{capsule.message}</p>
      ) : (
        <p>🔒 Capsule Locked</p>
      )}

      <button onClick={() => remove(capsule.id)}>
        Delete
      </button>
    </div>
  );
}

export default CapsuleCard;