import React from 'react';
import { Track } from '../types';

interface TrackListProps {
  tracks: Track[];
  setTracks: React.Dispatch<React.SetStateAction<Track[]>>;
  selectedTrack: Track | null;
  setSelectedTrack: React.Dispatch<React.SetStateAction<Track | null>>;
}

const TrackList: React.FC<TrackListProps> = ({ tracks, setTracks, selectedTrack, setSelectedTrack }) => {
  const handleAddTracks = async () => {
    const filePaths = await window.ipcRenderer.invoke('dialog:openFile');
    const newTracks: Track[] = filePaths.map((path: string) => ({
      path,
      title: path.split('\\').pop() || path,
    }));
    setTracks(prevTracks => [...prevTracks, ...newTracks]);
  };

  return (
    <aside className="w-80 bg-gray-800 p-4 flex flex-col h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Tracks</h2>
        <button
          onClick={handleAddTracks}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add
        </button>
      </div>
      <ul className="flex-grow overflow-y-auto">
        {tracks.map((track, index) => (
          <li
            key={index}
            className={`text-sm p-2 hover:bg-gray-700 rounded cursor-pointer ${selectedTrack?.path === track.path ? 'bg-gray-700' : ''}`}
            onClick={() => setSelectedTrack(track)}
          >
            {track.title}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default TrackList;
