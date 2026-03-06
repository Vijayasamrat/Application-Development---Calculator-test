const UserController = require("./userController");

describe("UserController Tests", () => {

    let controller;

    beforeEach(() => {
        controller = new UserController();

        controller.add({ id: 1, email: "user1@test.com" });
        controller.add({ id: 2, email: "user2@test.com" });
    });

    test("add() should add a user", () => {
        const user = controller.add({ id: 3, email: "user3@test.com" });

        expect(user.email).toBe("user3@test.com");
    });

    test("remove() should remove a user", () => {
        controller.remove(1);

        expect(controller.findById(1)).toBeUndefined();
    });

    // findByEmail tests
    test("findByEmail() returns correct user", () => {
        const user = controller.findByEmail("user1@test.com");

        expect(user.id).toBe(1);
    });

    test("findByEmail() returns undefined if not found", () => {
        const user = controller.findByEmail("unknown@test.com");

        expect(user).toBeUndefined();
    });

    // findById tests
    test("findById() returns correct user", () => {
        const user = controller.findById(2);

        expect(user.email).toBe("user2@test.com");
    });

    test("findById() returns undefined if not found", () => {
        const user = controller.findById(99);

        expect(user).toBeUndefined();
    });

});