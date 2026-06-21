import { useState, useEffect } from 'react';
import PodcastCard from './components/PodcastCard';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';

/**
 * Main Application Component
 * Manages core fetching lifecycles, global error catching, and the structural grid layout.
 */
function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    
    const fetchPodcasts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://podcast-api.netlify.app/');
        
        if (!response.ok) {
          throw new Error(`Server returned status layout check: ${response.status}`);
        }
        
        const data = await response.json();
        setPodcasts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPodcasts();
  }, []); 

  return (
    <>
      <header>
        <h1>Podcast Discovery App</h1>
      </header>

      <main>
        {}
        {loading && <LoadingState />}
        
        {error && <ErrorState message={error} />}
        
        {!loading && !error && podcasts.length === 0 && (
          <div className="state-container">
            <p>No active podcasts found at this moment.</p>
          </div>
        )}

        {!loading && !error && podcasts.length > 0 && (
          <section id="podcast-grid" className="grid-container">
            {podcasts.map((podcast) => (
              <PodcastCard key={podcast.id} podcast={podcast} />
            ))}
          </section>
        )}
      </main>
    </>
  );
}

export default App;