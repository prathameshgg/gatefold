import {
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
import "./sidebar.css";

export function SidebarButton({
  hidden,
  onClick,
  palette = false,
}: {
  hidden: boolean;
  onClick: () => void;
  palette?: boolean;
}) {
  const Icon = palette
    ? hidden
      ? PanelRightOpen
      : PanelRightClose
    : hidden
      ? PanelLeftOpen
      : PanelLeftClose;
  return (
    <button
      type="button"
      className="sidebar-button"
      aria-controls={palette ? "mock-palette" : "navigation"}
      aria-expanded={!hidden}
      onClick={onClick}
    >
      <Icon size={18} aria-hidden="true" />
      <span>
        {hidden ? "Show" : "Hide"} {palette ? "palette" : "sidebar"}
      </span>
    </button>
  );
}
