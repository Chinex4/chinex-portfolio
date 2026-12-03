import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Africa/Lagos",
});

/** Live West Africa Time (WAT), ticking every second. */
const useClock = () => {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatter.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
};

export default useClock;
