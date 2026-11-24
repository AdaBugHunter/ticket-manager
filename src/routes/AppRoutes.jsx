
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";
import Tickets from "../pages/Tickets";
import CreateTicket from "../pages/CreateTicket";
import TicketDetails from "../pages/TicketDetails";

function AppRoutes({
  tickets,
  onCreateTicket,
  onUpdateTicket,
  onDeleteTicket,
  notify,
}) {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <Dashboard
              tickets={tickets}
              onDelete={onDeleteTicket}
              onEdit={onUpdateTicket}
              notify={notify}
            />
          }
        />

        <Route
          path="/tickets"
          element={
            <Tickets
              tickets={tickets}
              onDelete={onDeleteTicket}
              onEdit={onUpdateTicket}
              notify={notify}
            />
          }
        />

        <Route
          path="/create"
          element={
            <CreateTicket
              onCreateTicket={onCreateTicket}
              notify={notify}
            />
          }
        />

        <Route
          path="/tickets/:id"
          element={
            <TicketDetails
              tickets={tickets}
              onDelete={onDeleteTicket}
              onEdit={onUpdateTicket}
              notify={notify}
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
