import { useState, useEffect, useCallback, useRef } from 'react';

const API_URL = '/api/day-contents';

export function useDayContents(year) {
  const [dayContents, setDayContents] = useState({});
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object') {
          setDayContents(data);
        }
      })
      .catch(() => {});
  }, [year]);

  const saveTimer = useRef(null);
  const persist = useCallback((newContents) => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      fetch(API_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newContents),
      }).catch(() => {});
    }, 500);
  }, []);

  return [dayContents, setDayContents, persist];
}
