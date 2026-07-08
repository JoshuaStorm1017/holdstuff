import assert from "node:assert/strict";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { APP_CONFIG } from "../server/config.js";
import { handleApi } from "../server/routes.js";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("API state and create routes work without opening a socket", async () => {
  const dataDir = path.join(projectRoot, "data");
  await mkdir(dataDir, { recursive: true });
  const dataPath = path.join(dataDir, "api-test-" + APP_CONFIG.slug + ".json");
  process.env[APP_CONFIG.dataEnv] = dataPath;
  try {
    const stateResponse = await callApi("GET", "/api/state");
    assert.equal(stateResponse.status, 200);
    assert.ok(stateResponse.body.config.name);
    const primary = APP_CONFIG.collections.find((collection) => collection.key === APP_CONFIG.primaryCollection);
    const source = stateResponse.body[primary.key][0];
    const copyName = source[primary.displayField] + " API copy";
    const createResponse = await callApi("POST", "/api/" + primary.key, { ...source, [primary.displayField]: copyName });
    assert.equal(createResponse.status, 201);
    assert.ok(createResponse.body[primary.key].some((row) => row[primary.displayField] === copyName));
    const exportResponse = await callApi("GET", "/api/export/" + primary.key + ".csv");
    assert.equal(exportResponse.status, 200);
    assert.match(exportResponse.text, /API copy/);
  } finally {
    delete process.env[APP_CONFIG.dataEnv];
    await rm(dataPath, { force: true });
  }
});

async function callApi(method, pathname, body) {
  const req = new MockRequest(method, body);
  const res = new MockResponse();
  await handleApi(req, res, new URL(pathname, "http://local.test"));
  return { status: res.status, headers: res.headers, text: res.text, body: parseJson(res.text) };
}

class MockRequest extends Readable {
  constructor(method, body) {
    super();
    this.method = method;
    this.headers = { host: "local.test" };
    this.bodyText = body ? JSON.stringify(body) : "";
    this.sent = false;
  }
  _read() {
    if (this.sent) return this.push(null);
    this.sent = true;
    this.push(this.bodyText);
  }
}

class MockResponse {
  constructor() { this.status = 200; this.headers = {}; this.text = ""; }
  writeHead(status, headers = {}) { this.status = status; this.headers = headers; }
  end(chunk = "") { this.text += chunk; }
}

function parseJson(text) {
  try { return JSON.parse(text); } catch { return null; }
}
