
import { useState } from "react";

import PageHeader from "../components/PageHeader";
import TicketTable from "../components/TicketTable";

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function Tickets({
  tickets = [],
  onDelete,
  onEdit,
  notify
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  // Apply all filters together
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
    <div className="page-content">

      <PageHeader
        title="All Tickets"
        subtitle="Manage, search and track all support tickets."
      />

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

      {/* Tickets Table */}
      <div className="tickets-card">

        <div className="table-heading">
          <h2>Tickets</h2>

          <span>
            {filteredTickets.length} of {tickets.length} tickets
          </span>
        </div>

       <TicketTable
          tickets={filteredTickets}
          onDelete={onDelete}
          onEdit={onEdit}
          notify={notify}
        />

      </div>

    </div>
  );
}

export default Tickets;
