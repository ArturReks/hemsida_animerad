import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of the Photo & Design page on the previous site.
export const Route = createFileRoute("/grafisk.html")({
  beforeLoad: () => {
    throw redirect({ to: "/grafisk", statusCode: 301 });
  },
});
