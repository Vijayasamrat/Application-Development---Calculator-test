const { divide, multiply } = require("./calculator");

describe("Calculator Tests", () => {

    // divide() tests
    test("divide two numbers correctly", () => {
        expect(divide(10, 2)).toBe(5);
    });

    test("divide by zero should return error message", () => {
        expect(divide(10, 0)).toBe("Cannot divide by zero");
    });

    // multiply() tests
    test("multiply two numbers correctly", () => {
        expect(multiply(3, 4)).toBe(12);
    });

    test("multiply with zero", () => {
        expect(multiply(5, 0)).toBe(0);
    });

});