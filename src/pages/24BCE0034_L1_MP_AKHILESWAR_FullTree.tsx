import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  type FacultyEntry,
  type ShiftLock,
  parseSlot_24BCE0034_Akhileswar,
  determineShift_24BCE0034,
  checkConstraints_24BCE0034_Akhileswar,
} from '@/lib/24BCE0034_L1_MP_AKHILESWAR_slotEngine';
import { ArrowLeft } from 'lucide-react';

const Akhileswar_24BCE0034_page = "FullTree View — K Akhileswar Reddy | 24BCE0034";
console.log(Akhileswar_24BCE0034_page);

interface FullTreeNode {
  entry: FacultyEntry | null;
  status: 'root' | 'safe' | 'clash' | 'shift';
  reason: string;
  children: FullTreeNode[];
  depth: number;
}

export default function FullTree_24BCE0034_Akhileswar() {
  const location = useLocation();
  const navigate = useNavigate();
  const entries: FacultyEntry[] = location.state?.entries ?? [];

  const grouped = useMemo(() => {
    const map: Record<string, FacultyEntry[]> = {};
    entries.forEach((e) => (map[e.subject] ??= []).push(e));
    return map;
  }, [entries]);

  const subjects = useMemo(() => Object.keys(grouped), [grouped]);

  const tree = useMemo((): FullTreeNode => {
    const root: FullTreeNode = {
      entry: null,
      status: 'root',
      reason: '',
      children: [],
      depth: -1,
    };

    const build_24BCE0034_Akhileswar = (
      parent: FullTreeNode,
      depth: number,
      takenSlots: Set<string>,
      shiftLock: ShiftLock
    ) => {
      if (depth >= subjects.length) return;

      const subject = subjects[depth];
      const options = grouped[subject];

      for (const entry of options) {
        const { disabled, reason } = checkConstraints_24BCE0034_Akhileswar(
          entry, takenSlots, shiftLock, subject
        );

        const node: FullTreeNode = {
          entry,
          status: disabled ? (reason.includes('Clash') ? 'clash' : 'shift') : 'safe',
          reason: disabled ? reason : '',
          children: [],
          depth,
        };

        parent.children.push(node);

        if (!disabled) {
          const nextTaken = new Set(takenSlots);
          entry.slots.forEach((s) => nextTaken.add(s));

          let nextLock = shiftLock;
          if (!nextLock) {
            const parsed = entry.slots.map(parseSlot_24BCE0034_Akhileswar);
            nextLock = determineShift_24BCE0034(parsed);
          }

          build_24BCE0034_Akhileswar(node, depth + 1, nextTaken, nextLock);
        }
      }
    };

    build_24BCE0034_Akhileswar(root, 0, new Set(), null);
    return root;
  }, [subjects, grouped]);

  if (entries.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#0f0f0f', color: '#f1f1f1' }}>
        <div className="text-center space-y-4 clay p-10">
          <p style={{ color: '#aaaaaa' }}>No data provided. Please go back and enter your subjects first.</p>
          <button
            onClick={() => navigate('/planner')}
            className="clay-button px-6 py-3 font-semibold"
          >
            Go to Planner
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f0f0f', color: '#f1f1f1' }}>
      <div className="mx-auto max-w-[95vw] px-4 py-10">

        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <button
            onClick={() => navigate('/planner')}
            className="clay-sm px-4 py-2 text-sm font-medium flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Planner
          </button>
          <h1 className="text-2xl font-bold">Complete Decision Tree</h1>
          <div className="text-sm" style={{ color: '#aaaaaa' }}>
            {subjects.length} subjects · All branches shown
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mb-6 flex-wrap text-xs clay-sm p-3">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: '#22c55e33', border: '1px solid #22c55e88' }} /> Safe
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: '#ef444433', border: '1px solid #ef444488' }} /> Slot Clash
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: '#f9731633', border: '1px solid #f9731688' }} /> Shift Mismatch
          </span>
        </div>

        {/* Tree */}
        <div className="overflow-x-auto pb-8">
          <div className="min-w-fit">
            <FullNodeView_24BCE0034 node={tree} subjects={subjects} />
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs mt-6" style={{ color: '#555' }}>
          K Akhileswar Reddy | 24BCE0034 | BCSE203E
        </p>

      </div>
    </div>
  );
}

function FullNodeView_24BCE0034({
  node, subjects,
}: {
  node: FullTreeNode;
  subjects: string[];
}) {
  const isRoot = node.entry === null;

  return (
    <div className="flex flex-col items-center">
      {isRoot ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-36 py-2.5 rounded-2xl text-center text-sm font-semibold clay-button"
        >
          🕐 Start
        </motion.div>
      ) : (
        <FullNodeCard_24BCE0034 node={node} />
      )}

      {node.children.length > 0 && (
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-5" style={{ backgroundColor: '#333' }} />
          <div className="text-[10px] font-bold px-2 py-0.5 rounded-lg mb-1"
            style={{ backgroundColor: '#1a1a2e', color: '#aaaaaa' }}>
            {subjects[node.children[0].depth]}
          </div>

          {node.children.length > 1 && (
            <div className="h-0.5" style={{
              backgroundColor: '#333',
              width: `${(node.children.length - 1) * 160}px`
            }} />
          )}

          <div className="flex gap-2 items-start">
            {node.children.map((child, i) => (
              <div key={child.entry?.id ?? i} className="flex flex-col items-center">
                <div className="w-0.5 h-3" style={{ backgroundColor: '#333' }} />
                <FullNodeView_24BCE0034 node={child} subjects={subjects} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FullNodeCard_24BCE0034({ node }: { node: FullTreeNode }) {
  const { entry, status, reason } = node;
  if (!entry) return null;

  const isDead = status === 'clash' || status === 'shift';

  const styles: Record<string, React.CSSProperties> = {
    root: {},
    safe: { backgroundColor: '#22c55e11', border: '2px solid #22c55e44' },
    clash: { backgroundColor: '#ef444411', border: '2px solid #ef444444', opacity: 0.6 },
    shift: { backgroundColor: '#f9731611', border: '2px solid #f9731644', opacity: 0.6 },
  };

  return (
    <div className="w-[150px] rounded-2xl p-2.5 text-left clay-sm" style={styles[status]}>
      <div className="text-xs font-semibold truncate">{entry.faculty}</div>
      <div className="text-[10px] mt-0.5 truncate" style={{ color: '#aaaaaa' }}>
        [{entry.slots.join(', ')}]
      </div>
      {isDead && (
        <div className="mt-1 text-[10px] font-bold"
          style={{ color: status === 'clash' ? '#ef4444' : '#f97316' }}>
          {reason}
        </div>
      )}
      {status === 'safe' && (
        <div className="mt-1 text-[10px] font-bold" style={{ color: '#4ade80' }}>✅ SAFE</div>
      )}
    </div>
  );
}