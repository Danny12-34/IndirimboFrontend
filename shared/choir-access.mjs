// The old upload form also used "artist" for choir names. A conflicting
// label requires admin review. It can never grant access to a different ID.
export function belongsToChoir(song, choir) {
  if (!choir?.id || song.choir_id !== choir.id) return false;
  const label = song.artist?.trim().toLowerCase();
  return !label || label === choir.name.trim().toLowerCase();
}
