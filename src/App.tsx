import React, { useState } from 'react';
import PlayerControls from './components/PlayerControls';
import TrackList from './components/TrackList';
import Visualizer from './components/Visualizer';
import { Track } from './types';

function App() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <TrackList
        tracks={tracks}
        setTracks={setTracks}
        selectedTrack={selectedTrack}
        setSelectedTrack={setSelectedTrack}
      />
      <div className="flex flex-col flex-grow">
        <Visualizer selectedTrack={selectedTrack} />
        <PlayerControls selectedTrack={selectedTrack} />
      </div>
    </div>
  );
}

export default App;

