import { useState, useEffect, useRef, useCallback } from 'react';
import io from 'socket.io-client';

function log(...args) {
  console.log('[socket]', ...args);
}

function logErr(...args) {
  console.error('[socket]', ...args);
}

export function useCalendarSocket(year) {
  const [dayContents, setDayContents] = useState({});
  const socketRef = useRef(null);

  // ── Step 1: Fetch initial state from REST ──
  useEffect(() => {
    log('Fetching initial state for year', year);
    fetch('/api/day-contents')
      .then((r) => r.json())
      .then((data) => {
        log('REST fetch result:', data);
        if (data && typeof data === 'object') {
          setDayContents(data);
        } else {
          log('REST returned non-object, waiting for WebSocket');
        }
      })
      .catch((err) => logErr('REST fetch failed, relying on WebSocket:', err));
  }, [year]);

  // ── Step 2: Connect WebSocket for real-time sync ──
  useEffect(() => {
    socketRef.current = io(window.location.origin, {
      reconnection: true,
      reconnectionDelay: 1000,
    });

    socketRef.current.on('connect', () => {
      socketRef.current.emit('request_state', year);
    });

    socketRef.current.on('initial_state', (data) => {
      if (data && typeof data === 'object') {
        setDayContents(data);
      } else {
        logErr('[WS] initial_state is not an object:', data);
      }
    });

    socketRef.current.on('day_updated', (data) => {
      setDayContents((prev) => {
        const updated = { ...prev };
        const y = String(data.year);
        const m = String(data.month);
        const d = String(data.day);
        if (!updated[y]) updated[y] = {};
        if (!updated[y][m]) updated[y][m] = {};
        updated[y][m] = { ...updated[y][m], [d]: data.value };
        return updated;
      });
    });

    socketRef.current.on('error', (err) => logErr('[WS] error:', err));

    return () => {
      socketRef.current.disconnect();
    };
  }, [year]);

  // ── Step 3: Update handler (WebSocket only) ──
  const updateDay = useCallback((y, m, d, value) => {
    const updated = { ...dayContents };
    if (!updated[y]) updated[y] = {};
    if (!updated[y][m]) updated[y][m] = {};
    updated[y][m] = { ...updated[y][m], [d]: value };
    setDayContents(updated);

    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('day_update', { year: y, month: m, day: d, value });
    } else {
      log('[client] WebSocket not connected, persisting locally only');
    }
  }, [dayContents]);

  return [dayContents, updateDay];
}
