import { sum } from "./sum";

test("sum function should calculate the sum of two numbers", () => {
    const res = sum(2, 5);
    expect(res).toBe(7);
});