
import { useState } from "react";

function TicketActions({
  ticket,
  onEdit,
  onDelete,
  notify,
  onDeleted,
}) {
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [title, setTitle] = useState(ticket.title || "");
  const [description, setDescription] = useState(
    ticket.description || ""
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEdit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Title and description cannot be empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await onEdit(ticket.id, {
        title: title.trim(),
        description: description.trim(),
      });

      setShowEdit(false);
      notify("Ticket updated successfully.", "success");
    } catch (err) {
      console.error("Update ticket error:", err);
      setError(err.message || "Failed to update ticket.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);

      await onDelete(ticket.id);

      setShowDelete(false);
      notify("Ticket deleted successfully.", "success");

      if (onDeleted) {
        onDeleted();
      }
    } catch (err) {
      console.error("Delete ticket error:", err);
      notify(err.message || "Failed to delete ticket.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="edit-action"
        onClick={() => {
          setTitle(ticket.title || "");
          setDescription(ticket.description || "");
          setError("");
          setShowEdit(true);
        }}
      >
        Edit
      </button>

      <button
        className="delete-action"
        onClick={() => setShowDelete(true)}
        aria-label="Delete ticket"
      >
        ×
      </button>

      {/* Edit Modal */}
      {showEdit && (
        <div
          className="modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              setShowEdit(false);
            }
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>Edit Ticket</h2>
                <p>Update your support request.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowEdit(false)}
                disabled={loading}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleEdit}>
              <label htmlFor={`edit-title-${ticket.id}`}>
                Ticket Title
              </label>

              <input
                id={`edit-title-${ticket.id}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
              />

              <label htmlFor={`edit-description-${ticket.id}`}>
                Description
              </label>

              <textarea
                id={`edit-description-${ticket.id}`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                disabled={loading}
              />

              {error && (
                <p className="modal-error">{error}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowEdit(false)}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDelete && (
        <div className="modal-overlay">
          <div className="modal delete-modal">
            <div className="delete-icon">!</div>

            <h2>Delete Ticket?</h2>

            <p>
              Are you sure you want to delete
              <strong> "{ticket.title}"</strong>?
              This action cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setShowDelete(false)}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                className="danger-button"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TicketActions;
