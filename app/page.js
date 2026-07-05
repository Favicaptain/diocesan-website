'use client';

import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [parishes, setParishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchParishes() {
      try {
        const querySnapshot = await getDocs(collection(db, "parishes"));
        const parishesData = [];
        querySnapshot.forEach((doc) => {
          parishesData.push({ id: doc.id, ...doc.data() });
        });
        setParishes(parishesData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching parishes:", err);
        setError(err.message);
        setLoading(false);
      }
    }
    fetchParishes();
  }, []);

  if (loading) {
    return (
      <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Loading parishes...</h1>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Error</h1>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Our Parishes</h1>
      {parishes.length === 0 ? (
        <p>No parishes found.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          {parishes.map((parish) => (
            <div key={parish.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', background: '#f9f9f9' }}>
              <h2 style={{ margin: '0 0 0.5rem 0' }}>{parish.name}</h2>
              <p style={{ margin: '0.25rem 0' }}><strong>Address:</strong> {parish.address}</p>
              <p style={{ margin: '0.25rem 0' }}><strong>Phone:</strong> {parish.phone}</p>
              {parish.website && (
                <p style={{ margin: '0.25rem 0' }}>
                  <strong>Website:</strong> <a href={parish.website} target="_blank" rel="noopener noreferrer">{parish.website}</a>
                </p>
              )}
              <p style={{ margin: '0.25rem 0' }}><strong>Mass Times:</strong> {parish.massTimes}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}