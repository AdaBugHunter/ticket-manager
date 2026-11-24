
import { useNavigate } from "react-router-dom";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import TicketActions from "./TicketActions";

function TicketTable({
  tickets = [],
  onDelete,
  onEdit,
  notify,
}) {
  const navigate = useNavigate();

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="table-wrapper">
      <table className="ticket-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-message">
                No tickets found.
              </td>
            </tr>
          ) : (
            tickets.map((ticket, index) => (
              <tr key={ticket.id}>
                <td>{index + 1}</td>

                <td className="ticket-title">
                  {ticket.title}
                </td>

                <td>
                  <PriorityBadge
                    priority={ticket.priority || "Low"}
                  />
                </td>

                <td>
                  <StatusBadge
                    status={ticket.status || "Open"}
                  />
                </td>

                <td>{formatDate(ticket.created_at)}</td>

                <td>
                  <div className="table-actions">
                    <button
                      className="view-action"
                      onClick={() =>
                        navigate(`/tickets/${ticket.id}`)
                      }
                    >
                      View
                    </button>

                    <TicketActions
                      ticket={ticket}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      notify={notify}
                    />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TicketTable;
