import { useState } from "react";
import IconChevron from "../assets/icon/ic_arrow_down.svg";

export default function Disclosure({ title, children, isParent }) {
  const [isShowContent, setShowContent] = useState(false);
  return (
    <div
      style={{
        border: "1px solid #f5f5f5",
        borderColor: isParent ? "#e1e1e1" : "#f5f5f5",
        borderRadius: "10px",
        padding: "1px 10px",
      }}
    >
      <div
        onClick={() => setShowContent(!isShowContent)}
        style={{
          padding: "10px 0",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        <div>
          <p className={isParent ? "Gilroy" : "GilroyLight"}>{title}</p>
        </div>
        <div>
          <img
            src={IconChevron.src}
            style={{
              transform: isShowContent ? "rotate(180deg)" : "rotate(0)",
              transition: "transform 0.3s ease",
              height: "20px",
              width: "20px",
            }}
          />
        </div>
      </div>
      <div
        style={{
          maxHeight: isShowContent ? "1000px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
          borderTop: isShowContent ? "1px solid #f5f5f5" : "none",
        }}
      >
        <div style={{ padding: "10px 0" }}>{children}</div>
      </div>
    </div>
  );
}
