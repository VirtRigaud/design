import { render, screen } from "@testing-library/react";
import { Terminal, TerminalComment, TerminalPrompt } from "./Terminal.tsx";

describe("Terminal", () => {
  it("renders commands after a prompt and comments muted", () => {
    const { container } = render(
      <Terminal
        title="default"
        lines={[
          "# Hosts the controller has enrolled",
          "$ kubectl get virtualmachines -n default",
          "NAME         STATE       ZONE",
          "app-01   Inspecting  vsphere-prod",
        ]}
      />,
    );
    expect(screen.getByText("default")).toBeInTheDocument();
    const command = container.querySelector('[data-kind="command"]')!;
    expect(command).toHaveTextContent("$ kubectl get virtualmachines -n default");
    expect(command.firstElementChild!.className).toContain("text-code-key");
    expect(container.querySelector('[data-kind="comment"]')!.className).toContain("text-code-muted");
    expect(container.querySelectorAll('[data-kind="output"]')).toHaveLength(2);
  });

  it("renders text, never HTML", () => {
    const { container } = render(<Terminal lines={["<b>app-01</b>"]} />);
    expect(container.querySelector("b")).toBeNull();
    expect(screen.getByText("<b>app-01</b>")).toBeInTheDocument();
  });

  it("takes explicit kinds", () => {
    const { container } = render(<Terminal lines={[{ text: "# not a comment", kind: "output" }]} />);
    expect(container.querySelector('[data-kind="output"]')).toHaveTextContent("# not a comment");
  });

  it("drops the bar with title=null and is a region when named", () => {
    render(
      <Terminal title={null} aria-label="Inspection log">
        <TerminalPrompt />
        clusterctl describe cluster k3s
        {"\n"}
        <TerminalComment># 3 machines</TerminalComment>
      </Terminal>,
    );
    const region = screen.getByRole("region", { name: "Inspection log" });
    expect(region).not.toHaveTextContent("terminal");
    expect(region).toHaveTextContent("# 3 machines");
  });
});
