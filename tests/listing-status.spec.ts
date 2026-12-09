import { expect, test } from "@playwright/test";
import { canArchive, canDelete, canRestore, titleMatches } from "../src/lib/admin/listing-status";
import type { StaffRole } from "../src/lib/admin/auth";
import type { PublicationStatus } from "../src/lib/admin/listings";

const statuses: PublicationStatus[] = ["draft", "published", "archived"];
const roles: StaffRole[] = ["super_admin", "admin", "viewer"];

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

test("canDelete follows the role, sample and publication-status truth table", () => {
  for (const role of roles) {
    for (const isSample of [false, true]) {
      for (const publicationStatus of statuses) {
        expect(
          canDelete({ isSample, publicationStatus }, role),
          `${role} ${isSample} ${publicationStatus}`,
        ).toBe(
          role === "super_admin" &&
            !isSample &&
            (publicationStatus === "draft" || publicationStatus === "archived"),
        );
      }
    }
  }
});

test("titleMatches trims surrounding spaces and remains exact and case-sensitive", () => {
  expect(titleMatches("ZZ test parcel", "ZZ test parcel")).toBe(true);
  expect(titleMatches("  ZZ test parcel  ", "ZZ test parcel")).toBe(true);
  expect(titleMatches("zz test parcel", "ZZ test parcel")).toBe(false);
  expect(titleMatches("", "ZZ test parcel")).toBe(false);
  expect(titleMatches("   ", "ZZ test parcel")).toBe(false);
  expect(titleMatches("ZZ test parcel extra", "ZZ test parcel")).toBe(false);
  expect(titleMatches("ZZ test", "ZZ test parcel")).toBe(false);
  expect(titleMatches("Parcel (A)", "Parcel (A)")).toBe(true);
});
