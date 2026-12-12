import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  DescriptionList,
  Logo,
  StatusBadge,
} from "@virtrigaud/design";

// One VirtualMachine card, the kind of thing a console would show. Only the package's own
// classes and tokens are used; this app has no Tailwind of its own.
const vm = {
  name: "web-01",
  phase: "Reconfiguring",
  details: [
    { term: "Provider", value: "vsphere-prod" },
    { term: "Class", value: "web-tier" },
    { term: "Image", value: "ubuntu-24" },
    { term: "IPs", value: "192.0.2.11" },
  ],
};

export function App() {
  return (
    <main style={{ maxWidth: 520, margin: "48px auto", padding: "0 16px", display: "grid", gap: 24 }}>
      <Logo lockup="inline" style={{ height: 32, width: "auto", justifySelf: "start" }} />
      <Card>
        <CardHeader>
          <CardTitle>{vm.name}</CardTitle>
          <StatusBadge state={vm.phase} />
        </CardHeader>
        <CardContent>
          <DescriptionList items={vm.details} />
        </CardContent>
        <CardFooter style={{ gap: 8 }}>
          <Button variant="secondary">Take snapshot</Button>
          <Button variant="danger">Delete VM</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
