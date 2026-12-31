import { assert } from "chai";
import { hashPassword, verifyPassword } from "../src/utils/password.js";

suite("Password utility tests", () => {
  test("hashes the password instead of returning plaintext", async () => {
    const password = "secret";
    const hash = await hashPassword(password);

    assert.notEqual(hash, password);
  });

  test("uses a different salt for each hash", async () => {
    const firstHash = await hashPassword("secret");
    const secondHash = await hashPassword("secret");

    assert.notEqual(firstHash, secondHash);
  });

  test("verifies the correct password and rejects a wrong one", async () => {
    const hash = await hashPassword("secret");

    assert.isTrue(await verifyPassword("secret", hash));
    assert.isFalse(await verifyPassword("wrong", hash));
  });
});
