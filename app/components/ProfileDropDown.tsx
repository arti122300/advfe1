import { useState } from "react";
import { UseLogout } from "../hooks/UseLogout";

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { handleLogout, isLoading } = UseLogout();

  return (
    <div style={{ cursor: "pointer" }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{ display: "flex", alignItems: "center", gap: "5px" }}
      >
        <img src="/account.png" alt="account" style={{ width: "32px" }} />
        <img
          src="/arrow-down.png"
          alt="arrow-down"
          style={{
            width: "12px",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "0.3s",
          }}
        />
      </div>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "45px",
            right: "0",
            width: "160px",
            backgroundColor: "#181818",
            borderRadius: "8px",
            padding: "8px 0",
            boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
            zIndex: 100,
          }}
        >
          <div style={itemStyle}>
            <img src="/user.png" width="16" />{" "}
            <span style={{ color: "#2563eb" }}>Profil Saya</span>
          </div>
          <div style={itemStyle}>
            <img src="/star.png" width="16" /> <span>Ubah Premium</span>
          </div>
          <div
            style={itemStyle}
            onClick={() => {
              if (
                window.confirm(
                  "Apakah anda yakin ingin keluar dan menghapus data?",
                )
              ) {
                handleLogout();
              }
            }}
          >
            <img src="/logout.png" width="16" />
            <span>{isLoading ? "Proses..." : "Keluar"}</span>
          </div>
        </div>
      )}
    </div>
  );
}

const itemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 15px",
  fontSize: "14px",
  color: "white",
};
