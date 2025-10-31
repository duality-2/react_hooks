import { useEffect, useState } from "react";

// simple local storage hook
export default function useLocalStorage(key, initialValue) {
  // read from localStorage once
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch (e) {
      console.log("localStorage read error", e);
      return initialValue;
    }
  });

  // write to localStorage on change
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.log("localStorage write error", e);
    }
  }, [key, value]);

  return [value, setValue];
}
