import { createRootRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/components/Layout";
import { PageHead } from "@/components/PageHead";
export const Route = createRootRoute({
  component: () => (
    <AppLayout>
      <PageHead />
      <Outlet />
    </AppLayout>
  ),
});
