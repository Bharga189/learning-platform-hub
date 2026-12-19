/**
 * The curriculum has three core tiers and any number of optional tracks.
 * Both share the module schema, so the UI treats them as one ordered list of
 * groups. Tracks carry `isTrack: true` for labelling only.
 */
export function groupsOf(curriculum) {
  return [...curriculum.tiers, ...(curriculum.tracks ?? [])];
}

// `tier` is the historical key the viewer and pager use; for a track it holds
// the track object, which has the same shape (id, title, modules).
export function allModules(curriculum) {
  return groupsOf(curriculum).flatMap((group) =>
    group.modules.map((module) => ({ tier: group, module }))
  );
}
