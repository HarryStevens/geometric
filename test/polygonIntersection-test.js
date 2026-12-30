import { strict as assert } from "assert";
import * as geometric from "../build/geometric.js";

describe("polygon boolean operations", () => {
  it("joins boundary vertices that round to opposite sides of zero", () => {
    const polygon1 = [
      [-296, -70],
      [106, -70],
      [106, 320],
      [-296, 320],
    ];
    const polygon2 = [
      [0, 0],
      [1024, 0],
      [1024, 1024],
      [0, 1024],
    ];
    const overlap = 106 * 320;
    const area1 = 402 * 390;
    const area2 = 1024 * 1024;

    for (const [a, b, area] of [
      [polygon1, polygon2, area1],
      [polygon2, polygon1, area2],
    ]) {
      const intersection = geometric.polygonIntersection(a, b);
      assert.ok(intersection);
      assert.equal(intersection.length, 4);
      for (const corner of [
        [0, 0],
        [106, 0],
        [106, 320],
        [0, 320],
      ]) {
        assert.ok(
          intersection.some((point) => geometric.pointsEqual(point, corner)),
        );
      }
      assert.equal(geometric.polygonArea(intersection), overlap);
      assert.equal(
        geometric.polygonArea(geometric.polygonUnion(a, b)),
        area1 + area2 - overlap,
      );
      assert.equal(
        geometric.polygonArea(geometric.polygonDifference(a, b)),
        area - overlap,
      );
      assert.equal(
        geometric.polygonArea(geometric.polygonXor(a, b)),
        area1 + area2 - 2 * overlap,
      );
    }
  });
});
