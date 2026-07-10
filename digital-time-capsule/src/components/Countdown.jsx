import { useEffect, useState } from "react";

function Countdown({ date }) {
  const calculate = () => {
    const diff = new Date(date) - new Date();

    if (diff <= 0) return "Unlocked 🔓";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  const [time, setTime] = useState(calculate());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculate());
    }, 1000);

    return () => clearInterval(timer);
  }, [date]);

  return <p>{time}</p>;
}

export default Countdown;