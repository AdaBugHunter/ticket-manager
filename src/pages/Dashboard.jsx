
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import StatCard from "../components/StatCard";
import TicketTable from "../components/TicketTable";

// Normalize values for comparison
function normalize(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
}

function Dashboard({
  tickets = [],
  onDelete,
  onEdit,
  notify
}) {
  const navigate = useNavigate();

  // Search and filter states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  // Calculate dashboard statistics
  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => normalize(ticket.status) === "open"
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => normalize(ticket.status) === "in_progress"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => normalize(ticket.status) === "resolved"
  ).length;

  // Search and filter tickets
  const filteredTickets = tickets.filter((ticket) => {

    const matchesSearch = normalize(ticket.title)
      .includes(normalize(search));

    const matchesStatus =
      status === "All" ||
      normalize(ticket.status) === normalize(status);

    const matchesPriority =
      priority === "All" ||
      normalize(ticket.priority) === normalize(priority);

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority
    );
  });

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setPriority("All");
  };

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Ticket Management</h1>
          <p>Manage and track all support requests.</p>
        </div>

        <button onClick={() => navigate("/create")}>
          + Create Ticket
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-container">

        <StatCard
          title="Total Tickets"
          count={totalTickets}
          color="blue"
        />

        <StatCard
          title="Open"
          count={openTickets}
          color="green"
        />

        <StatCard
          title="In Progress"
          count={inProgressTickets}
          color="orange"
        />

        <StatCard
          title="Resolved"
          count={resolvedTickets}
          color="purple"
        />

      </div>

      {/* Search and Filters */}
      <div className="ticket-filters">

        <input
          type="text"
          placeholder="Search tickets by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button
          className="clear-filter"
          onClick={clearFilters}
        >
          Clear
        </button>

      </div>

      {/* Ticket Table */}
      <div className="recent-tickets">

        <div className="section-header">
          <div>
            <h2>All Tickets</h2>
            <p>
              {filteredTickets.length} of {totalTickets} tickets
            </p>
          </div>

          <button onClick={() => navigate("/tickets")}>
            View All
          </button>
        </div>

        {filteredTickets.length > 0 ? (

         <TicketTable
            tickets={filteredTickets}
            onDelete={onDelete}
            onEdit={onEdit}
            notify={notify}
          />

        ) : (

          <div className="empty-state">
            <h3>No Tickets Found</h3>

            <p>
              No tickets match your search or selected filters.
            </p>

            <button onClick={clearFilters}>
              Clear Filters
            </button>
          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;
