import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  type FacultyEntry,
  type ShiftLock,
  parseSlot_24BCE0034_Akhileswar,
  determineShift_24BCE0034,
  checkConstraints_24BCE0034_Akhileswar,
} from '@/lib/24BCE0034_L1_MP_AKHILESWAR_slotEngine';
import { ArrowLeft, RotateCcw } from 'lucide-react';

const Akhileswar_24BCE0034_module = "Smart Timetable Planner — K Akhileswar Reddy 24BCE0034";

interface Props {
  entries: FacultyEntry[];
  onBack: () => void;
  onViewFullTree?: () => void;
}

interface TreeNode {
  entry: FacultyEntry | null;
  status: 'selected' | 'safe' | 'clash' | 'shift' | 'pending';
  reason: string;
  children: TreeNode[];
  depth: number;
}

export default function InteractiveTree_24BCE0034_Akhileswar({ entries, onBack, onViewFullTree }: Props) {
  console.log(Akhileswar_24BCE0034_module);

  const grouped = useMemo(() => {
    const map: Record<string, FacultyEntry[]> = {};
    entries.forEach((e) => (map[e.subject] ??= []).push(e));
    return map;
  }, [entries]);

  const subjects = useMemo(() => Object.keys(grouped), [grouped]);

  const [selections, setSelections] = useState<(string | null)[]>(
    () => subjects.map(() => null)
  );

  const currentDepth = selections.findIndex((s) => s === null);
  const allSelected = currentDepth === -1;
  const activeDepth = allSelected ? subjects.length : currentDepth;

  const getConstraintsUpTo_24BCE0034 = useCallback((depth: number) => {
    const taken = new Set<string>();
    let lock: ShiftLock = null;

    for (let i = 0; i < depth && i < subjects.length; i++) {
      const selId = selections[i];
      if (!selId) continue;
      const entry = entries.find((e) => e.id === selId);
      if (!entry) continue;
      entry.slots.forEach((s) => taken.add(s));
      if (!lock) {
        const parsed = entry.slots.map(parseSlot_24BCE0034_Akhileswar);
        lock = determineShift_24BCE0034(parsed);
      }
    }
    return { takenSlots: taken, shiftLock: lock };
  }, [selections, subjects, entries]);

  const tree = useMemo((): TreeNode => {
    const root: TreeNode = {
      entry: null,
      status: 'selected',
      reason: '',
      children: [],
      depth: -1,
    };

    const buildLevel = (parent: TreeNode, depth: number) => {
      if (depth >= subjects.length) return;

      const subject = subjects[depth];
      const options = grouped[subject];
      const { takenSlots, shiftLock } = getConstraintsUpTo_24BCE0034(depth);
      const selectedAtDepth = selections[depth];

      for (const entry of options) {
        const { disabled, reason } = checkConstraints_24BCE0034_Akhileswar(entry, takenSlots, shiftLock, subject);

        let status: TreeNode['status'];
        if (selectedAtDepth === entry.id) {
          status = 'selected';
        } else if (depth > activeDepth) {
          status = 'pending';
        } else if (depth === activeDepth && !selectedAtDepth) {
          status = disabled ? (reason.includes('Clash') ? 'clash' : 'shift') : 'pending';
        } else if (disabled) {
          status = reason.includes('Clash') ? 'clash' : 'shift';
        } else {
          status = 'safe';
        }

        const node: TreeNode = {
          entry,
          status,
          reason: disabled ? reason : '',
          children: [],
          depth,
        };

        parent.children.push(node);

        if (selectedAtDepth === entry.id) {
          buildLevel(node, depth + 1);
        }
      }
    };

    buildLevel(root, 0);
    return root;
  }, [subjects, grouped, selections, getConstraintsUpTo_24BCE0034, activeDepth]);

  const handleSelect_24BCE0034 = (depth: number, entryId: string) => {
    setSelections((prev) => {
      const next = [...prev];
      for (let i = depth; i < next.length; i++) next[i] = null;
      next[depth] = entryId;
      return next;
    });
  };

  const handleReset_24BCE0034 = () => {
    setSelections(subjects.map(() => null));
  };

  const { shiftLock, takenSlots } = getConstraintsUpTo_24BCE0034(subjects.length);

  const selectedEntries = selections
    .map((id) => (id ? entries.find((e) => e.id === id) : null))
    .filter(Boolean) as FacultyEntry[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <button
          onClick={onBack}
          className="clay-sm px-4 py-2 text-sm font-medium flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Data Entry
        </button>
        <div className="flex items-center gap-3">
          {shiftLock && (
            <span className="text-sm font-medium rounded-full px-3 py-1"
              style={{ backgroundColor: '#6c63ff22', color: '#a89fff', border: '1px solid #6c63ff44' }}>
              Shift: {shiftLock === 'morning' ? '🌅 Morning Theory' : '🌇 Afternoon Theory'}
            </span>
          )}
          {onViewFullTree && (
            <button
              onClick={onViewFullTree}
              className="clay-sm px-3 py-2 text-sm font-medium"
            >
              🌳 Full Tree
            </button>
          )}
          <button
            onClick={handleReset_24BCE0034}
            className="clay-sm px-3 py-2 text-sm font-medium flex items-center gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Subject labels */}
      <div className="flex items-center gap-2 flex-wrap text-sm">
        {subjects.map((sub, i) => (
          <span
            key={sub}
            className="px-2.5 py-1 rounded-md font-medium transition-colors"
            style={{
              backgroundColor: i < activeDepth ? '#22c55e22' : i === activeDepth ? '#6c63ff22' : '#1a1a2e',
              color: i < activeDepth ? '#4ade80' : i === activeDepth ? '#a89fff' : '#aaaaaa',
              border: i < activeDepth ? '1px solid #22c55e44' : i === activeDepth ? '1px solid #6c63ff44' : '1px solid #333',
            }}
          >
            {i < activeDepth ? '✓ ' : i === activeDepth ? '→ ' : ''}{sub}
          </span>
        ))}
      </div>

      {/* Tree */}
      <div className="overflow-x-auto pb-4">
        <div className="min-w-fit">
          <TreeNodeView
            node={tree}
            onSelect={handleSelect_24BCE0034}
            activeDepth={activeDepth}
            subjects={subjects}
          />
        </div>
      </div>

      {/* Summary */}
      {selectedEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl p-5"
          style={{ border: '1px solid #6c63ff44', backgroundColor: '#6c63ff11' }}
        >
          <h3 className="font-semibold mb-3">📋 Current Timetable</h3>
          <div className="space-y-2">
            {selectedEntries.map((e) => (
              <div key={e.id} className="flex justify-between text-sm">
                <span className="font-medium">{e.subject}</span>
                <span style={{ color: '#aaaaaa' }}>
                  {e.faculty} — [{e.slots.join(', ')}]
                </span>
              </div>
            ))}
            <div className="pt-2 text-xs" style={{ borderTop: '1px solid #333', color: '#aaaaaa' }}>
              Taken slots: {[...takenSlots].join(', ') || 'None'}
            </div>
          </div>
          {allSelected && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-3 text-center font-semibold"
              style={{ color: '#4ade80' }}
            >
              ✅ Timetable Complete!
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

/* Tree Node Renderer */
function TreeNodeView({
  node, onSelect, activeDepth, subjects,
}: {
  node: TreeNode;
  onSelect: (depth: number, id: string) => void;
  activeDepth: number;
  subjects: string[];
}) {
  const isRoot = node.entry === null;

  return (
    <div className="flex flex-col items-center">
      {isRoot ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-40 py-2.5 rounded-lg text-center text-sm font-semibold clay-button"
        >
          🕐 Start
        </motion.div>
      ) : (
        <NodeCard_24BCE0034
          node={node}
          onSelect={onSelect}
          activeDepth={activeDepth}
          _subjectName={subjects[node.depth]}
        />
      )}

      {node.children.length > 0 && (
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.3 }}
            className="w-0.5 h-6 origin-top"
            style={{ backgroundColor: '#333' }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-bold px-2 py-0.5 rounded mb-1"
            style={{ backgroundColor: '#1a1a2e', color: '#aaaaaa' }}
          >
            {subjects[node.children[0].depth]}
          </motion.div>

          {node.children.length > 1 && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="h-0.5 origin-center"
              style={{
                backgroundColor: '#333',
                width: `${(node.children.length - 1) * 180}px`,
              }}
            />
          )}

          <div className="flex gap-3 items-start">
            {node.children.map((child, i) => (
              <AnimatePresence key={child.entry?.id ?? i}>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-0.5 h-4" style={{ backgroundColor: '#333' }} />
                  <TreeNodeView
                    node={child}
                    onSelect={onSelect}
                    activeDepth={activeDepth}
                    subjects={subjects}
                  />
                </motion.div>
              </AnimatePresence>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* Individual Node Card */
function NodeCard_24BCE0034({
  node, onSelect, activeDepth, _subjectName,
}: {
  node: TreeNode;
  onSelect: (depth: number, id: string) => void;
  activeDepth: number;
  _subjectName: string;
}) {
  const { entry, status, reason } = node;
  if (!entry) return null;

  const isClickable = status === 'pending' && node.depth === activeDepth;
  const isDead = status === 'clash' || status === 'shift';

  const styles: Record<string, React.CSSProperties> = {
    selected: { backgroundColor: '#22c55e22', border: '2px solid #22c55e88' },
    safe: { backgroundColor: '#10b98122', border: '2px solid #10b98144' },
    clash: { backgroundColor: '#ef444422', border: '2px solid #ef444444', opacity: 0.6 },
    shift: { backgroundColor: '#f9731622', border: '2px solid #f9731644', opacity: 0.6 },
    pending: { backgroundColor: '#1a1a2e', border: '2px solid #333' },
  };

  return (
    <motion.button
      disabled={!isClickable}
      onClick={() => isClickable && onSelect(node.depth, entry.id)}
      whileHover={isClickable ? { scale: 1.05 } : undefined}
      whileTap={isClickable ? { scale: 0.97 } : undefined}
      className="w-[170px] rounded-lg p-3 text-left transition-all"
      style={{
        ...styles[status],
        cursor: isClickable ? 'pointer' : 'default',
      }}
    >
      <div className="text-xs font-semibold truncate">{entry.faculty}</div>
      <div className="text-[10px] mt-0.5 truncate" style={{ color: '#aaaaaa' }}>
        [{entry.slots.join(', ')}]
      </div>
      {status === 'selected' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="mt-1.5 text-[10px] font-bold" style={{ color: '#4ade80' }}>
          ✅ SELECTED
        </motion.div>
      )}
      {isDead && (
        <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}
          className="mt-1.5 text-[10px] font-bold"
          style={{ color: status === 'clash' ? '#ef4444' : '#f97316' }}>
          {reason}
        </motion.div>
      )}
      {status === 'safe' && (
        <div className="mt-1.5 text-[10px] font-bold" style={{ color: '#34d399' }}>✅ SAFE</div>
      )}
      {isClickable && (
        <div className="mt-1.5 text-[10px] font-medium animate-pulse" style={{ color: '#a89fff' }}>
          Click to select
        </div>
      )}
    </motion.button>
  );
}