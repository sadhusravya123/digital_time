import { useState } from "react";

function CreateCapsule({ add }) {
  const [capsule, setCapsule] = useState({
    title: "",
    message: "",
    unlockDate: "",
  });

  const submit = (e) => {
    e.preventDefault();

    add(capsule);

    setCapsule({
      title: "",
      message: "",
      unlockDate: "",
    });
  };

  return (
    <form onSubmit={submit}>

      <input
        type="text"
        placeholder="Title"
        value={capsule.title}
        onChange={(e) =>
          setCapsule({ ...capsule, title: e.target.value })
        }
      />

      <textarea
        placeholder="Write your memory..."
        value={capsule.message}
        onChange={(e) =>
          setCapsule({ ...capsule, message: e.target.value })
        }
      />

      <input
        type="date"
        value={capsule.unlockDate}
        onChange={(e) =>
          setCapsule({
            ...capsule,
            unlockDate: e.target.value,
          })
        }
      />

      <button type="submit">
        Create Capsule
      </button>

    </form>
  );
}

export default CreateCapsule;