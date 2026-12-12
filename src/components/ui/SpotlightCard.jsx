import { useCallback } from "react";

// Card whose border + background glow follows the cursor.
const SpotlightCard = ({ children, className = "", as: Tag = "div", ...rest }) => {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <Tag onMouseMove={onMove} className={`spotlight ${className}`} {...rest}>
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
};

export default SpotlightCard;
