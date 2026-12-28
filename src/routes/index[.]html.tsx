import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address of the home page on the previous site.
export const Route = createFileRoute("/index.html")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
