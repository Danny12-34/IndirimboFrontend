const formats = {
  document: {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
  audio: { mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4", ogg: "audio/ogg" },
};

export async function publishSong(bucket, choir, form, publish) {
  const id = crypto.randomUUID();
  const metadata = { id, title: form.get("title"), artist: form.get("artist"), lyrics: form.get("lyrics") };
  const pending = [];
  for (const [field, types] of Object.entries(formats)) {
    const file = form.get(field);
    if (!file?.name) continue;
    const ext = file.name.split(".").pop().toLowerCase();
    if (!Object.hasOwn(types, ext)) throw Error("Unsupported " + field + " format.");
    if (!file.size || file.size > 25 * 1024 ** 2)
      throw Error("Choose a non-empty " + field + " file up to 25 MB.");
    metadata[field] = id + "." + ext;
    pending.push({ path: choir + "/" + metadata[field], file, type: types[ext] });
  }
  if (!metadata.title?.trim() || (!pending.length && !metadata.lyrics?.trim()))
    throw Error("Enter a title and add lyrics or a file.");
  const saved = [];
  let publishing = false;
  try {
    for (const { path, file, type } of pending) {
      const { error } = await bucket.upload(path, file.slice(0, file.size, type), {
        contentType: type, upsert: false,
      });
      if (error) throw error;
      saved.push(path);
    }
    publishing = true;
    await publish(metadata);
  } catch (error) {
    // A lost response may mean the song was committed. Keep its files.
    if (saved.length && (!publishing || [401, 403, 404, 413, 422].includes(error.status)))
      await bucket.remove(saved).catch(() => {});
    throw error;
  }
}
