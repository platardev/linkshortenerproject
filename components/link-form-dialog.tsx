"use client"

import { useState, useTransition } from "react"
import { Pencil, Plus } from "lucide-react"
import { toast } from "sonner"

import { createLinkAction, updateLinkAction } from "@/app/dashboard/actions"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type LinkFormDialogProps = {
  link?: { id: number; url: string; slug: string }
}

export function LinkFormDialog({ link }: LinkFormDialogProps) {
  const isEdit = link !== undefined
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState(link?.url ?? "")
  const [slug, setSlug] = useState(link?.slug ?? "")
  const [errors, setErrors] = useState<{ url?: string; slug?: string }>({})
  const [isPending, startTransition] = useTransition()

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (nextOpen) {
      setUrl(link?.url ?? "")
      setSlug(link?.slug ?? "")
      setErrors({})
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    startTransition(async () => {
      const result = link
        ? await updateLinkAction({ id: link.id, url, slug })
        : await createLinkAction({ url, slug })

      if (result.success) {
        toast.success(isEdit ? "Link updated" : "Link created")
        setOpen(false)
        return
      }

      setErrors(result.fieldErrors ?? {})
      if (!result.fieldErrors) toast.error(result.error)
    })
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          isEdit ? (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Edit /${link.slug}`}
            />
          ) : (
            <Button />
          )
        }
      >
        {isEdit ? (
          <Pencil />
        ) : (
          <>
            <Plus data-icon="inline-start" />
            New link
          </>
        )}
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <DialogHeader>
            <DialogTitle>{isEdit ? "Edit link" : "Create a link"}</DialogTitle>
            <DialogDescription>
              {isEdit
                ? "Update the destination or the short link."
                : "Paste a long URL and optionally choose your own short link."}
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field data-invalid={errors.url ? true : undefined}>
              <FieldLabel htmlFor="link-url">Destination URL</FieldLabel>
              <Input
                id="link-url"
                type="url"
                inputMode="url"
                placeholder="https://example.com/a/very/long/url"
                required
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                aria-invalid={errors.url ? true : undefined}
              />
              {errors.url && <FieldError>{errors.url}</FieldError>}
            </Field>
            <Field data-invalid={errors.slug ? true : undefined}>
              <FieldLabel htmlFor="link-slug">Short link</FieldLabel>
              <Input
                id="link-slug"
                placeholder={isEdit ? undefined : "my-link"}
                required={isEdit}
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                aria-invalid={errors.slug ? true : undefined}
              />
              {errors.slug ? (
                <FieldError>{errors.slug}</FieldError>
              ) : (
                <FieldDescription>
                  {isEdit
                    ? "3–32 letters, numbers, hyphens or underscores."
                    : "Optional. Leave blank to generate one."}
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving..." : isEdit ? "Save changes" : "Create link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
