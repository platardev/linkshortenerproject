import { auth } from "@clerk/nextjs/server"
import { Link2 } from "lucide-react"

import { DeleteLinkDialog } from "@/components/delete-link-dialog"
import { LinkFormDialog } from "@/components/link-form-dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getLinksByUserId } from "@/data/links"

const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" })

export default async function DashboardPage() {
  const { userId } = await auth.protect()
  const links = await getLinksByUserId(userId)

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Create and manage your short links.
          </p>
        </div>
        <LinkFormDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your links</CardTitle>
          <CardDescription>
            {links.length === 1 ? "1 link" : `${links.length} links`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {links.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Link2 />
                </EmptyMedia>
                <EmptyTitle>No links yet</EmptyTitle>
                <EmptyDescription>
                  Create your first short link to get started.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Short link</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-24 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {links.map((link) => (
                  <TableRow key={link.id}>
                    <TableCell className="font-medium">
                      /{link.shortCode}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      <a
                        href={link.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:underline"
                      >
                        {link.originalUrl}
                      </a>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {dateFormatter.format(link.createdAt)}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <LinkFormDialog
                          link={{
                            id: link.id,
                            url: link.originalUrl,
                            slug: link.shortCode,
                          }}
                        />
                        <DeleteLinkDialog
                          link={{ id: link.id, slug: link.shortCode }}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
