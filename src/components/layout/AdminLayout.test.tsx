// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

vi.mock("@/hooks/useEventsOnly", () => ({
  useEventsOnly: () => ({ eventsOnly: false, loading: false, associationId: "" }),
}));
vi.mock("@/services/graphql/association", () => ({ getAssociation: vi.fn() }));
vi.mock("@/components/layout/AdminNotificationsBell", () => ({ AdminNotificationsBell: () => null }));
vi.mock("@/hooks/useT", async () => {
  const { getTranslation } = await import("@/lib/translations");
  return { useT: () => getTranslation("en") };
});

import { AdminLayout } from "./AdminLayout";

const renderLayout = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={["/"]}>
        <AdminLayout title="Page">content</AdminLayout>
      </MemoryRouter>
    </QueryClientProvider>,
  );

describe("AdminLayout mobile shell", () => {
  afterEach(() => cleanup());

  it("hamburger opens the drawer with the full menu and a nav link closes it", () => {
    renderLayout();
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const drawer = screen.getByRole("dialog");
    const link = within(drawer).getByRole("link", { name: "Members" });
    // Never icon-only inside the drawer, whatever the desktop collapse state is.
    expect(link.textContent).toContain("Members");
    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
