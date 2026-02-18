import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid #e5e5e5",
        marginBottom: 32,
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "20px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: 18,
            textDecoration: "none",
            color: "#000",
            marginRight: 20,
          }}
        >
          The Semiconductor Brief
        </Link>

        <Link href="/news">News</Link>
        <Link href="/features">Features</Link>
        <Link href="/analysis">Analysis</Link>
        <Link href="/interviews">Interviews</Link>
        <Link href="/opinion">Opinion</Link>
      </nav>
    </header>
  );
}
