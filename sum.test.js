import sum from "./sum";

describe("test for sum func", () => {
    test("sum of 2 + 2 is equals to 4",() => {
        expect(sum(2,2)).toBe(4)
    });

    test("sum of -5 + -5 is equals to -10",() => {
        expect(sum(-5,-5)).toBe(-10)
    })
        
})

