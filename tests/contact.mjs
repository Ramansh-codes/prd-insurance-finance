// Run after npm run build. Use a disposable database and a local-only server.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { DatabaseSync as Database } from "node:sqlite";

test("only valid email or phone enquiries persist", async () => {
  const dir = await mkdtemp(join(tmpdir(), "prd-"));
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "0"],
    {
      env: { ...process.env, CONTACT_DATA_DIR: dir },
    },
  );
  try {
    let url;
    for await (const chunk of server.stdout.iterator({
      destroyOnReturn: false,
    })) {
      url ||= chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (chunk.toString().includes("Ready")) break;
    }
    assert.ok(url);
    for (const [fields, status] of [
      [{ email: "test@example.org" }, 200],
      [{ phone: "+91 9876543210" }, 200],
      [{}, 400],
      [{ email: "invalid" }, 400],
      [{ phone: "12" }, 400],
      [{ phone: "1234567890", service: "invalid" }, 400],
    ]) {
      const res = await fetch(url + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "O'Brien",
          service: "Health Insurance",
          ...fields,
        }),
      });
      assert.equal(res.status, status);
    }
    const db = new Database(join(dir, "contacts.sqlite"), { readOnly: true });
    assert.deepEqual(
      db.prepare("SELECT email,phone FROM contacts ORDER BY id").all().map(row => [row.email, row.phone]),
      [
        ["test@example.org", ""],
        ["", "+91 9876543210"],
      ],
    );
    db.close();
  } finally {
    if (server.exitCode === null) {
      const done = once(server, "exit");
      server.kill();
      await done;
    }
    await rm(dir, { recursive: true });
  }
});
