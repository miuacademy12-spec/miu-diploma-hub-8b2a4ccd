import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/banners")({
  component: () => <Navigate to="/admin/settings/banners" replace />,
});
