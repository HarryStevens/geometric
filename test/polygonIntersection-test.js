import { strict as assert } from "assert";
import * as geometric from "../build/geometric.js";

describe("polygonIntersectsPolygon", () => {
  it("produces the intersection of two polgyons", () => {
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
    const intersection = geometric.polygonIntersection(
      polygon1,
      polygon2,
    );
    assert.equal(intersection.length, 4);
    assert.equal(geometric.polygonArea(intersection), 106 * 320);
  });
});
