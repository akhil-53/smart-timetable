import { useState } from 'react';
import { parseSlots, type FacultyEntry } from '@/lib/24BCE0034_L1_MP_AKHILESWAR_slotEngine';
import { Plus, Trash2, TreePine } from 'lucide-react';

const Akhileswar_24BCE0034_author = "K Akhileswar Reddy | 24BCE0034";

interface Props {
  entries: FacultyEntry[];
  onAdd: (entry: FacultyEntry) => void;
  onDelete: (id: string) => void;
  onGenerate: () => void;
}

export default function DataEntryForm_24BCE0034_Akhileswar({ entries, onAdd, onDelete, onGenerate }: Props) {
  const [subject, setSubject] = useState('');
  const [faculty, setFaculty] = useState('');
  const [slotsRaw, setSlotsRaw] = useState('');

  const handleAdd_24BCE0034 = () => {
    if (!subject.trim() || !faculty.trim() || !slotsRaw.trim()) return;
    const slots = parseSlots(slotsRaw);
    if (slots.length === 0) return;
    onAdd({
      id: crypto.randomUUID(),
      subject: subject.trim(),
      faculty: faculty.trim(),
      slots,
    });
    setFaculty('');
    setSlotsRaw('');
  };

  const grouped = entries.reduce<Record<string, FacultyEntry[]>>((acc, e) => {
    (acc[e.subject] ??= []).push(e);
    return acc;
  }, {});

  const subjects = Object.keys(grouped);

  return (
    <div className="space-y-8">

      {/* Entry Form */}
      <div className="clay-sm p-5 space-y-4">
        <h2 className="text-lg font-bold">Add Faculty Entry</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Subject</label>
            <input
              placeholder="e.g. Data Structures"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="clay-inset w-full px-3 py-2 text-sm outline-none"
              style={{ color: '#f1f1f1' }}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Faculty</label>
            <input
              placeholder="e.g. Dr. Smith"
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="clay-inset w-full px-3 py-2 text-sm outline-none"
              style={{ color: '#f1f1f1' }}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Slots (comma-separated)</label>
            <input
              placeholder="e.g. A1, TA1, L35, L36"
              value={slotsRaw}
              onChange={(e) => setSlotsRaw(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd_24BCE0034()}
              className="clay-inset w-full px-3 py-2 text-sm outline-none"
              style={{ color: '#f1f1f1' }}
            />
          </div>
        </div>
        <button onClick={handleAdd_24BCE0034} className="clay-button px-4 py-2 text-sm font-semibold flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Entry
        </button>
      </div>

      {/* Entries List */}
      {subjects.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Added Entries</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map((sub) => (
              <div key={sub} className="clay-sm p-4 space-y-3">
                <h3 className="text-base font-bold" style={{ color: '#a89fff' }}>{sub}</h3>
                <div className="space-y-2">
                  {grouped[sub].map((entry) => (
                    <div
                      key={entry.id}
                      className="clay-inset flex items-center justify-between px-3 py-2 text-sm"
                    >
                      <div>
                        <span className="font-medium">{entry.faculty}</span>
                        <span className="ml-2" style={{ color: '#aaaaaa' }}>
                          [{entry.slots.join(', ')}]
                        </span>
                      </div>
                      <button
                        onClick={() => onDelete(entry.id)}
                        style={{ color: '#ff6b6b' }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button onClick={onGenerate} className="clay-button px-6 py-3 font-semibold flex items-center gap-2">
            <TreePine className="h-5 w-5" /> Generate Interactive Tree
          </button>
        </div>
      )}

      {/* Author */}
      <p className="text-right text-xs" style={{ color: '#555' }}>
        {Akhileswar_24BCE0034_author}
      </p>

    </div>
  );
}