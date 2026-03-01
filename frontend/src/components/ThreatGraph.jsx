import { useMemo, useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import dagre from 'dagre'
import ComponentNode from './ComponentNode'

// ── Layout engine ────────────────────────────────────────────────────────────
const ZONE_ORDER = ['internet', 'dmz', 'internal', 'trusted', 'restricted']
const ZONE_COLORS = {
  internet:   { bg: 'rgba(138,3,3,0.05)',   border: '#8A0303' },
  dmz:        { bg: 'rgba(212,175,55,0.05)',   border: '#D4AF37' },
  internal:   { bg: 'rgba(19,80,91,0.05)',   border: '#13505B' },
  trusted:    { bg: 'rgba(4,57,39,0.05)',   border: '#043927' },
  restricted: { bg: 'rgba(170,134,26,0.05)',   border: '#AA861A' },
}

const NODE_W = 200
const NODE_H = 80

function buildLayout(components, dataFlows) {
  const g = new dagre.graphlib.Graph()
  g.setGraph({ rankdir: 'LR', nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 })
  g.setDefaultEdgeLabel(() => ({}))

  // Group by zone, then assign dagre ranks via zone order
  components.forEach((c) => {
    const zoneIdx = ZONE_ORDER.indexOf(c.trust_zone || 'internal')
    g.setNode(c.id, { width: NODE_W, height: NODE_H, rank: zoneIdx })
  })

  dataFlows.forEach((f) => {
    if (g.hasNode(f.source) && g.hasNode(f.target)) {
      g.setEdge(f.source, f.target)
    }
  })

  dagre.layout(g)

  const nodes = components.map((c) => {
    const pos = g.node(c.id)
    return {
      id: c.id,
      type: 'component',
      position: { x: pos.x - NODE_W / 2, y: pos.y - NODE_H / 2 },
      data: { ...c },
    }
  })

  return nodes
}

function buildEdges(dataFlows, selectedPath) {
  const pathSteps = selectedPath?.steps || []

  return dataFlows.map((f) => {
    // Check if this edge is part of the selected attack path
    const inPath = pathSteps.length > 0 && (() => {
      for (let i = 0; i < pathSteps.length - 1; i++) {
        if (
          (pathSteps[i] === f.source && pathSteps[i + 1] === f.target) ||
          (pathSteps[i] === f.target && pathSteps[i + 1] === f.source)
        ) return true
      }
      return false
    })()

    return {
      id: f.id || `${f.source}-${f.target}`,
      source: f.source,
      target: f.target,
      label: f.label,
      animated: inPath,
      style: {
        stroke: inPath ? '#8A0303' : f.encrypted ? '#043927' : '#D4AF37',
        strokeWidth: inPath ? 4 : 2,
        strokeDasharray: inPath ? '8 8' : undefined,
      },
      labelStyle: {
        fill: '#D4AF37',
        fontSize: 10,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      },
      labelBgStyle: {
        fill: '#0B0C10',
        fillOpacity: 1,
        stroke: '#D4AF37',
        strokeWidth: 1,
      },
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 0,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: inPath ? '#8A0303' : '#D4AF37',
        width: 16,
        height: 16,
      },
    }
  })
}

// ── Zone overlay rectangles ──────────────────────────────────────────────────
function computeZoneRects(nodes) {
  const zones = {}
  nodes.forEach((n) => {
    const zone = n.data.trust_zone || 'internal'
    if (!zones[zone]) zones[zone] = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
    const z = zones[zone]
    z.minX = Math.min(z.minX, n.position.x)
    z.minY = Math.min(z.minY, n.position.y)
    z.maxX = Math.max(z.maxX, n.position.x + NODE_W)
    z.maxY = Math.max(z.maxY, n.position.y + NODE_H)
  })

  const PAD = 30
  return Object.entries(zones).map(([zone, rect]) => ({
    zone,
    x: rect.minX - PAD,
    y: rect.minY - PAD,
    width: rect.maxX - rect.minX + PAD * 2,
    height: rect.maxY - rect.minY + PAD * 2,
    colors: ZONE_COLORS[zone] || ZONE_COLORS.internal,
  }))
}

// ── Custom node types ────────────────────────────────────────────────────────
const nodeTypes = { component: ComponentNode }

// ── Main component ───────────────────────────────────────────────────────────
export default function ThreatGraph({
  threatModel,
  onNodeSelect,
  selectedNode,
  selectedPath,
  onModelUpdate,
}) {
  const initialNodes = useMemo(
    () => buildLayout(threatModel.components || [], threatModel.data_flows || []),
    [threatModel.components, threatModel.data_flows]
  )

  const initialEdges = useMemo(
    () => buildEdges(threatModel.data_flows || [], selectedPath),
    [threatModel.data_flows, selectedPath]
  )

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  // Re-layout when threat model changes
  useEffect(() => {
    setNodes(buildLayout(threatModel.components || [], threatModel.data_flows || []))
  }, [threatModel.components, threatModel.data_flows, setNodes])

  // Re-color edges when path selection changes
  useEffect(() => {
    setEdges(buildEdges(threatModel.data_flows || [], selectedPath))
  }, [selectedPath, threatModel.data_flows, setEdges])

  // Highlight selected node
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: {
          ...n.data,
          selected: n.id === selectedNode?.component?.id,
          inAttackPath: selectedPath?.steps?.includes(n.id) || false,
          threatCount: (threatModel.stride_threats || []).filter(
            (t) => t.component_id === n.id
          ).length,
          maxSeverity: getMaxSeverity(
            (threatModel.stride_threats || []).filter((t) => t.component_id === n.id)
          ),
        },
      }))
    )
  }, [selectedNode, selectedPath, threatModel.stride_threats, setNodes])

  const onNodeClick = useCallback(
    (_, node) => onNodeSelect(node.id),
    [onNodeSelect]
  )

  const zoneRects = useMemo(() => computeZoneRects(initialNodes), [initialNodes])

  return (
    <div className="flex-1 relative">
      {/* Zone overlays */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#111216" gap={20} size={1} />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(n) => {
            if (n.data?.inAttackPath) return '#8A0303'
            const zoneColor = ZONE_COLORS[n.data?.trust_zone]?.border
            return zoneColor || '#13505B'
          }}
          maskColor="rgba(11, 12, 16, 0.8)"
        />
        {/* Zone labels */}
        <svg className="absolute inset-0 pointer-events-none overflow-visible" style={{ zIndex: -1 }}>
          {zoneRects.map((zr) => (
            <g key={zr.zone}>
              <rect
                x={zr.x}
                y={zr.y}
                width={zr.width}
                height={zr.height}
                rx={0}
                fill={zr.colors.bg}
                stroke={zr.colors.border}
                strokeWidth={2}
                opacity={0.8}
              />
              <path d={`M ${zr.x} ${zr.y + 20} L ${zr.x + 20} ${zr.y} L ${zr.x} ${zr.y} Z`} fill={zr.colors.border} opacity={0.4} />
              <path d={`M ${zr.x + zr.width} ${zr.y + 20} L ${zr.x + zr.width - 20} ${zr.y} L ${zr.x + zr.width} ${zr.y} Z`} fill={zr.colors.border} opacity={0.4} />
              <path d={`M ${zr.x} ${zr.y + zr.height - 20} L ${zr.x + 20} ${zr.y + zr.height} L ${zr.x} ${zr.y + zr.height} Z`} fill={zr.colors.border} opacity={0.4} />
              <path d={`M ${zr.x + zr.width} ${zr.y + zr.height - 20} L ${zr.x + zr.width - 20} ${zr.y + zr.height} L ${zr.x + zr.width} ${zr.y + zr.height} Z`} fill={zr.colors.border} opacity={0.4} />

              <text
                x={zr.x + 12}
                y={zr.y + 20}
                fill={zr.colors.border}
                fontSize={10}
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.2em"
                opacity={0.9}
              >
                {zr.zone.toUpperCase()}
              </text>
            </g>
          ))}
        </svg>
      </ReactFlow>

      {/* Legend */}
      <div className="absolute bottom-6 left-[72px] flex gap-4 pr-6 text-[9px] uppercase tracking-widest text-deco-gold-light bg-deco-charcoal/90 backdrop-blur-md px-4 py-3 border-2 border-deco-gold shadow-deco-sm z-10">
        {ZONE_ORDER.map((z) => (
          <span key={z} className="flex items-center gap-2">
            <span
              className="w-2 h-2 rotate-45 border"
              style={{ backgroundColor: ZONE_COLORS[z].bg, borderColor: ZONE_COLORS[z].border }}
            />
            {z}
          </span>
        ))}
      </div>
    </div>
  )
}

function getMaxSeverity(threats) {
  const order = { critical: 4, high: 3, medium: 2, low: 1 }
  let max = 0
  let maxLabel = null
  threats.forEach((t) => {
    const val = order[t.severity] || 0
    if (val > max) {
      max = val
      maxLabel = t.severity
    }
  })
  return maxLabel
}
