import { useState, useEffect, useRef } from 'react';

const fetchAll = async (endpoint) => {
  let results = [];
  let url = `https://swapi.info/api/${endpoint}`;

  while (url) {
    const res = await fetch(url);
    const data = await res.json();

    if (Array.isArray(data)) {
      results = [...results, ...data];
      url = null;
    } else {
      results = [...results, ...(data.results || [])];
      url = data.next || null;
    }
  }
  return results;
};

const isValidCharacter = (c) => {
  return (
    c.mass && c.mass !== 'unknown' &&
    c.height && c.height !== 'unknown'
  );
};

const isValidShip = (s) => {
  return (
    s.MGLT && s.MGLT !== 'unknown' && s.MGLT !== 'n/a' &&
    s.hyperdrive_rating && s.hyperdrive_rating !== 'unknown' &&
    s.length && s.length !== 'unknown'
  );
};

export const useSwapi = () => {
  const [people, setPeople] = useState([]);
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchedRef = useRef(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [rawPeople, rawShips] = await Promise.all([
        fetchAll('people'),
        fetchAll('starships'),
      ]);

      const validPeople = rawPeople.filter(isValidCharacter).sort((a, b) => a.name.localeCompare(b.name));
      const validShips = rawShips.filter(isValidShip).sort((a, b) => a.name.localeCompare(b.name));

      setPeople(validPeople);
      setStarships(validShips);
    } catch (err) {
      setError(err.message || 'Fetch failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    load();
  }, []);

  return { people, starships, loading, error, retry: load };
};
