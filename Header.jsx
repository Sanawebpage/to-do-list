function Header() {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good Morning" :
    hour < 18 ? "Good Afternoon" :
    "Good Evening";

  return (
    <div className="header">
      <h1>{greeting}, Sana 🌸</h1>
      <p>{now.toDateString()}</p>
    </div>
  );
}

export default Header;
