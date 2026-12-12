import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs.tsx";

function HostTabs() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="app-01">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="hardware">Hardware</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">BMC https://vcenter.example.com</TabsContent>
      <TabsContent value="hardware">512 GiB</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("shows the selected panel with the underline on its tab", () => {
    render(<HostTabs />);
    const overview = screen.getByRole("tab", { name: "Overview" });
    expect(overview).toHaveAttribute("aria-selected", "true");
    expect(overview.className).toContain("data-[state=active]:border-accent-line");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("BMC https://vcenter.example.com");
  });

  it("moves with the arrow keys and switches on click", async () => {
    render(<HostTabs />);
    screen.getByRole("tab", { name: "Overview" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Hardware" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("512 GiB");
    await userEvent.click(screen.getByRole("tab", { name: "Overview" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("BMC");
  });
});
