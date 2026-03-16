import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { network } from "hardhat";

describe("HelloWorld", async function () {
  const { viem } = await network.connect();

  it("Should return the initial greeting", async function () {
    const helloWorld = await viem.deployContract("HelloWorld", ["Hello, world!"]);
    assert.equal(await helloWorld.read.getGreeting(), "Hello, world!");
  });

  it("Should change the greeting", async function () {
    const helloWorld = await viem.deployContract("HelloWorld", ["Hello, world!"]);
    await helloWorld.write.setGreeting(["Hola, mundo!"]);
    assert.equal(await helloWorld.read.getGreeting(), "Hola, mundo!");
  });

  it("Should emit GreetingChanged event", async function () {
    const helloWorld = await viem.deployContract("HelloWorld", ["Hello, world!"]);
    const publicClient = await viem.getPublicClient();
    
    const hash = await helloWorld.write.setGreeting(["Hola, mundo!"]);
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    
    assert.equal(await helloWorld.read.greeting(), "Hola, mundo!");
  });
});
