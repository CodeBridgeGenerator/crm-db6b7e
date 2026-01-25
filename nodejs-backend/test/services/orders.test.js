const assert = require("assert");
const app = require("../../src/app");

describe("orders service", () => {
  let thisService;
  let orderCreated;

  beforeEach(async () => {
    thisService = await app.service("orders");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (orders)");
  });

  describe("#create", () => {
    const options = {"name":"new value","products":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      orderCreated = await thisService.create(options);
    });

    it("should create a new order", () => {
      assert.strictEqual(orderCreated.name, options.name);
assert.strictEqual(orderCreated.products, options.products);
    });
  });

  describe("#get", () => {
    it("should retrieve a order by ID", async () => {
      const retrieved = await thisService.get(orderCreated._id);
      assert.strictEqual(retrieved._id, orderCreated._id);
    });
  });

  describe("#update", () => {
    let orderUpdated;
    const options = {"name":"updated value","products":"345345345345345345345"};

    beforeEach(async () => {
      orderUpdated = await thisService.update(orderCreated._id, options);
    });

    it("should update an existing order ", async () => {
      assert.strictEqual(orderUpdated.name, options.name);
assert.strictEqual(orderUpdated.products, options.products);
    });
  });

  describe("#delete", () => {
  let orderDeleted;
    beforeEach(async () => {
      orderDeleted = await thisService.remove(orderCreated._id);
    });

    it("should delete a order", async () => {
      assert.strictEqual(orderDeleted._id, orderCreated._id);
    });
  });
});