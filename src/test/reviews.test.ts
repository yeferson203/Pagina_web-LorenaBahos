import { describe, expect, it } from "vitest";

import { REVIEWS } from "@/data/reviews";

describe("experience carousel data", () => {
  it("provides both real client experiences and photos only for Lesdy", () => {
    expect(REVIEWS.map((review) => review.author)).toEqual(["Lesdy", "Lizette Cuaran"]);

    for (const review of REVIEWS) {
      expect(review.author).toBeTruthy();
      expect(review.treatment).toBeTruthy();
      expect(review.title).toBeTruthy();
      expect(review.summary).toBeTruthy();
      expect(review.text).toBeTruthy();
      for (const photo of review.photos ?? []) {
        expect(photo.src).toBeTruthy();
        expect(photo.alt).toBeTruthy();
      }
    }

    expect(REVIEWS[0]?.photos).toHaveLength(4);
    expect(REVIEWS[1]?.photos).toBeUndefined();
  });
});
