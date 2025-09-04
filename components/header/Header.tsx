import { css } from "../../styled-system/css";

const headerStyle = css({
  backgroundColor: "#fff",
  padding: "16px 24px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 10,
});

const titleStyle = css({
  color: "#1877f2",
  fontWeight: "bold",
});

const buttonStyle = css({
  color: "#4b4f56",
  fontWeight: 600,
  paddingLeft: "8px",
});

export default function Header() {
  return (
    <header className={headerStyle}>
      <h1 className={titleStyle}>Demo App</h1>
      <nav>
        <button className={buttonStyle}>Home</button>
        <button className={buttonStyle}>Settings</button>
      </nav>
    </header>
  );
}
