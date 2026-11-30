import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import AppShell from "@/components/gov/AppShell";

export const Route = createFileRoute("/_authed")({
  ssr: false,
  beforeLoad: requireSignedIn,
  errorComponent: AuthGateError,
  component: AuthedLayout,
});

function AuthedLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isDocumentView = /^\/carteira\/(?!novo\/?$)[^/]+$/.test(pathname);

  return (
    <AppShell showHeader={!isDocumentView}>
      <Outlet />
    </AppShell>
  );
}