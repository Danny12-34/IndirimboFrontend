import assert from "node:assert/strict";
import { publishSong } from "./publish.mjs";

const form = new FormData();
form.set("title", "Test");
form.set("document", new Blob(["mock"]), "score.docx");
const limit = 25 * 1024 ** 2;
form.set("audio", new Blob([new Uint8Array(limit)]), "song.M4A");
const sent = [];
const bucket = {
  async upload(path, blob) {
    sent.push({ path, blob });
    return {};
  },
};
await publishSong(bucket, "choir", form, async (data) => {
  assert.equal(sent.length, 2);
  assert.equal(sent[0].path, "choir/" + data.id + ".docx");
  assert.equal(sent[1].path, "choir/" + data.audio);
  assert.equal(sent[1].blob.type, "audio/mp4");
  assert.equal(sent[1].blob.size, limit);
  assert.ok(JSON.stringify(data).length < 512);
});
let removed;
bucket.upload = async path => path.endsWith(".m4a") ? { error: Error("failed") } : {};
bucket.remove = async paths => { removed = paths; };
await assert.rejects(publishSong(bucket, "choir", form, assert.fail), /failed/);
assert.equal(removed.length, 1);
assert.match(removed[0], /\.docx$/);
form.set("audio", new Blob([sent[1].blob, "x"]), "song.m4a");
await assert.rejects(publishSong({}, "choir", form, assert.fail), /25 MB/);
console.log("Direct upload tests passed");
