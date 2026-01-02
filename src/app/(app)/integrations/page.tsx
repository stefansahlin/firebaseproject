import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const integrations = [
  {
    name: "External Analytics API",
    status: "Connected",
    createdAt: "2023-10-25",
  },
  {
    name: "Real-time Chat Service",
    status: "Connected",
    createdAt: "2023-10-22",
  },
  {
    name: "Weather Data API",
    status: "Error",
    createdAt: "2023-09-15",
  },
  {
    name: "Payment Gateway",
    status: "Disabled",
    createdAt: "2023-08-01",
  },
];

export default function IntegrationsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <PageHeader
          title="API Integrations"
          description="Manage and test API calls to external applications. Set up API keys and manage endpoints."
        />
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Integration
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connected Services</CardTitle>
          <CardDescription>
            A list of all external services connected to your project.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Connected On</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {integrations.map((integration) => (
                <TableRow key={integration.name}>
                  <TableCell className="font-medium">
                    {integration.name}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        integration.status === "Connected"
                          ? "default"
                          : integration.status === "Error"
                          ? "destructive"
                          : "secondary"
                      }
                      className={integration.status === "Connected" ? "bg-green-500 text-white" : ""}
                    >
                      {integration.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{integration.createdAt}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Logs</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
