CREATE TABLE "link_clicks" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "link_clicks_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"linkId" integer NOT NULL,
	"clickedAt" timestamp with time zone DEFAULT now() NOT NULL,
	"referrer" text,
	"userAgent" text,
	"country" varchar(2)
);
--> statement-breakpoint
CREATE TABLE "links" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "links_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"userId" varchar(255) NOT NULL,
	"shortCode" varchar(64) NOT NULL UNIQUE,
	"originalUrl" text NOT NULL,
	"isActive" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "link_clicks_link_id_clicked_at_idx" ON "link_clicks" ("linkId","clickedAt");--> statement-breakpoint
CREATE INDEX "links_user_id_idx" ON "links" ("userId");--> statement-breakpoint
ALTER TABLE "link_clicks" ADD CONSTRAINT "link_clicks_linkId_links_id_fkey" FOREIGN KEY ("linkId") REFERENCES "links"("id") ON DELETE CASCADE;