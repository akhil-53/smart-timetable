import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DataEntryForm from '@/components/24BCE0034_L1_MP_AKHILESWAR_DataEntryForm';
import InteractiveTree from '@/components/24BCE0034_L1_MP_AKHILESWAR_InteractiveTree';
import type { FacultyEntry } from '@/lib/24BCE0034_L1_MP_AKHILESWAR_slotEngine';

const Akhileswar_24BCE0034_author = "K Akhileswar Reddy | 24BCE0034";

export default function Index_24BCE0034_Akhileswar() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<1 | 2>(1);
  const [entries, setEntries] = useState<FacultyEntry[]>([]);

  const handleAdd_24BCE0034 = (entry: FacultyEntry) => {
    setEntries((prev) => [...prev, entry]);
  };

  const handleDelete_24BCE0034 = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f0f0f', color: '#f1f1f1' }}>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Smart Timetable Planner
          </h1>
          <p className="mt-2" style={{ color: '#aaaaaa' }}>
            Build a valid timetable with automatic constraint enforcement
          </p>
          <p className="mt-1 text-xs" style={{ color: '#555' }}>
            {Akhileswar_24BCE0034_author}
          </p>
        </header>

        <div className="clay p-6 md:p-8">
          {phase === 1 ? (
            <DataEntryForm
              entries={entries}
              onAdd={handleAdd_24BCE0034}
              onDelete={handleDelete_24BCE0034}
              onGenerate={() => entries.length > 0 && setPhase(2)}
            />
          ) : (
            <InteractiveTree
              entries={entries}
              onBack={() => setPhase(1)}
              onViewFullTree={() => navigate('/full-tree', { state: { entries } })}
            />
          )}
        </div>
      </div>
    </div>
  );
}