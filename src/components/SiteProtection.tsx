
import { useEffect } from "react";

const SiteProtection = () => {
  useEffect(() => {
    // Disable right-click
    const disableContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable image dragging
    const disableDrag = (e: DragEvent) => {
      e.preventDefault();
    };

    // Block common inspect and save shortcuts
    const disableShortcuts = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(key)) ||
        (e.ctrlKey && ["u", "s"].includes(key))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", disableContextMenu);
    document.addEventListener("dragstart", disableDrag);
    document.addEventListener("keydown", disableShortcuts);

    return () => {
      document.removeEventListener("contextmenu", disableContextMenu);
      document.removeEventListener("dragstart", disableDrag);
      document.removeEventListener("keydown", disableShortcuts);
    };
  }, []);

  return null;
};

export default SiteProtection;
