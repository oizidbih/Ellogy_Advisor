import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './ProcessMap.css';

const ProcessMap = ({ processMap }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Convert process map data to React Flow format
  useMemo(() => {
    if (!processMap) return;

    // Create nodes with automatic layout
    const newNodes = processMap.nodes.map((node, index) => {
      const col = index % 4;
      const row = Math.floor(index / 4);

      return {
        id: node.id,
        type: node.type === 'start' || node.type === 'end' ? 'input' : 'default',
        data: {
          label: (
            <div className="node-content">
              <div className="node-label">{node.label}</div>
              <div className="node-frequency">({node.frequency} times)</div>
            </div>
          ),
        },
        position: { x: col * 250, y: row * 150 },
        style: {
          background: node.type === 'start' ? '#4CAF50' :
                     node.type === 'end' ? '#f44336' : '#2196F3',
          color: 'white',
          border: '2px solid #333',
          borderRadius: '8px',
          padding: '10px',
          minWidth: '150px',
        },
      };
    });

    // Create edges
    const newEdges = processMap.edges.map((edge, index) => ({
      id: `edge-${index}`,
      source: edge.source,
      target: edge.target,
      label: `${edge.frequency} (${(edge.avg_duration || 0).toFixed(1)}s)`,
      type: 'smoothstep',
      animated: true,
      markerEnd: {
        type: MarkerType.ArrowClosed,
      },
      style: {
        stroke: '#555',
        strokeWidth: Math.min(edge.frequency / 2 + 1, 5),
      },
      labelStyle: {
        fill: '#333',
        fontWeight: 600,
        fontSize: '12px',
      },
      labelBgStyle: {
        fill: '#fff',
        fillOpacity: 0.8,
      },
    }));

    setNodes(newNodes);
    setEdges(newEdges);
  }, [processMap, setNodes, setEdges]);

  if (!processMap) {
    return (
      <div className="process-map-empty">
        <p>Upload data to visualize the process map</p>
      </div>
    );
  }

  return (
    <div className="process-map-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export default ProcessMap;
