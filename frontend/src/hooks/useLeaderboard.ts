import { useState, useEffect } from 'react';


const API_BASE_URL = import.meta.env.VITE_API_URL;

export const useLeaderboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Connect to our backend SSE stream
    const eventSource = new EventSource(`${API_BASE_URL}/stream`);

    eventSource.onmessage = (event) => {
      const newList = JSON.parse(event.data);
      setData(newList);
    };

    eventSource.onerror = (err) => {
      console.error("SSE Connection Failed:", err);
      eventSource.close();
    };

    return () => eventSource.close();
  }, []);

  return data;
};