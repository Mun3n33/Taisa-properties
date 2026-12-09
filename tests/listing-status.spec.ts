import { expect, test } from "@playwright/test";
import { canArchive, canRestore } from "../src/lib/admin/listing-status";
import type { PublicationStatus } from "../src/lib/admin/listings";

const statuses: PublicationStatus[] = ["draft", "published", "archived"];

test("canArchive follows the sample and publication-status truth table", () => {
  for (const isSample of [false, true]) {
    for (const publicationStatus of statuses) {
      expect(canArchive({ isSample, publicationStatus }), `${isSample} ${publicationStatus}`).toBe(
        !isSample && publicationStatus !== "archived",
      );
    }
  }
});

test("canRestore follows the sample and publication-status truth table", () => {
  for (const isSample of [false, true]) {
    for (const publicationStatus of statuses) {
      expect(canRestore({ isSample, publicationStatus }), `${isSample} ${publicationStatus}`).toBe(
        !isSample && publicationStatus === "archived",
      );
    }
  }
});
