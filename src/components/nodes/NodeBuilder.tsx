import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { NodeConfig } from "../../types/node.types";

interface NodeBuilderProps extends NodeProps {
  config: NodeConfig;
}

export const NodeBuilder: React.FC<NodeBuilderProps> = ({ data, config }) => {
  const {
    nodeStyles,
    renderNode,
    handles = { source: true, target: true },
  } = config;
  const {
    backgroundColor = "bg-white",
    borderColor = "border-gray-300",
    minWidth = "min-w-[200px]",
    minHeight = "",
    customStyles = {},
  } = nodeStyles;

  return (
    <div
      className={`
        ${backgroundColor}
        ${borderColor}
        ${minWidth}
        ${minHeight}
        px-4 py-3 
        shadow-lg 
        rounded-lg 
        border-2
        transition-all
        duration-200
      `}
      style={customStyles}
    >
      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
        <span className="text-xs font-semibold text-gray-600">
          {config.label}
        </span>
      </div>

      <div className="text-sm text-gray-700">{renderNode(data)}</div>

      {/* Target Handle */}
      {handles.target && (
        <Handle
          type="target"
          position={Position[handles.targetPosition] || "Left"}
          className="w-3 h-3 bg-green-500! border-2! border-white!"
        />
      )}

      {/* Source Handle */}
      {handles.source && (
        <Handle
          type="source"
          position={Position[handles.sourcePosition || "Right"]}
          className="w-3 h-3 bg-blue-500! border-2! border-white!"
        />
      )}
    </div>
  );
};
