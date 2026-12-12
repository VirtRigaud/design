import { render, screen } from "@testing-library/react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table.tsx";

function VMTable() {
  return (
    <Table aria-label="Virtual machines">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Phase</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell mono>app-01</TableCell>
          <TableCell>Running</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renders a named table inside a scrolling frame", () => {
    render(<VMTable />);
    const table = screen.getByRole("table", { name: "Virtual machines" });
    expect(table.parentElement).toHaveClass("overflow-x-auto", "border-line");
    expect(table.parentElement).toHaveAttribute("tabindex", "0");
  });

  it("gives column headings their scope and the overline style", () => {
    render(<VMTable />);
    const head = screen.getByRole("columnheader", { name: "Name" });
    expect(head).toHaveAttribute("scope", "col");
    expect(head).toHaveClass("bg-head", "font-mono", "uppercase");
  });

  it("sets identifiers in mono", () => {
    render(<VMTable />);
    expect(screen.getByRole("cell", { name: "app-01" })).toHaveClass("font-mono");
    expect(screen.getByRole("cell", { name: "Running" })).not.toHaveClass("font-mono");
  });
});
