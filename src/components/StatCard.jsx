
function StatCard({ title, count, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <h3>{title}</h3>
      <p>{String(count).padStart(2, "0")}</p>
    </div>
  );
}

export default StatCard;
