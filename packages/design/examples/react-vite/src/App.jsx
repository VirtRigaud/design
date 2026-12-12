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

// One PhysicalHost card, the kind of thing a Beskar7 console would show. Only the package's own
// classes and tokens are used; this app has no Tailwind of its own.
const host = {
  name: "bmh-r12-02",
  state: "Deploying",
  details: [
    { term: "Beskar7Machine", value: "k3s-md-7xq2c" },
    { term: "Zone", value: "rack-a", mono: false },
    { term: "BMC", value: "https://10.20.0.32" },
    { term: "Credentials", value: "Secret bmc-r12-02" },
    { term: "Target image", value: "sha256:9f2c7d41…e41a" },
  ],
};

export function App() {
  return (
    <main style={{ maxWidth: 520, margin: "48px auto", padding: "0 16px", display: "grid", gap: 24 }}>
      <Logo lockup="horizontal" style={{ height: 28, width: "auto" }} aria-label="Beskar7" />
      <Card>
        <CardHeader>
          <CardTitle>{host.name}</CardTitle>
          <StatusBadge state={host.state} />
        </CardHeader>
        <CardContent>
          <DescriptionList items={host.details} />
        </CardContent>
        <CardFooter style={{ gap: 8 }}>
          <Button variant="secondary">Re-run inspection</Button>
          <Button variant="danger">Release host</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
