import type { CSSProperties } from "react";

export interface BaseNodeData {
  [key: string]: string;
}

export type FieldType =
  | "text"
  | "number"
  | "range"
  | "select"
  | "color"
  | "textarea";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  defaultValue?: string;
  options?: Array<{ label: string; value: any }>;
  required?: boolean;
  validations?: any; // to figure out the type
}

export interface NodeStylesConfig {
  // classes for these
  icon?: string;
  iconColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  minWidth?: string;
  minHeight?: string;
  customStyles?: CSSProperties;
}

export interface NodeConfig {
  name: string;
  label: string;
  type: string;
  description?: string;
  category?: string; // for grouping in future
  fields: FieldConfig[];
  nodeStyles: NodeStylesConfig;
  renderNode: (data: any) => React.ReactNode;
  handles?: {
    source?: boolean;
    target?: boolean;
    sourcePosition?: "top" | "bottom" | "left" | "right";
    targetPosition?: "top" | "bottom" | "left" | "right";
  };

  defaultData: BaseNodeData;
}
