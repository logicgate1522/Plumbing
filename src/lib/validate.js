import { z } from "zod";

export function parse(schema, data, label) {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid ${label}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export function parseList(schema, records, label) {
  return parse(z.array(schema), records, label);
}

export function assertUniqueSlugs(records, label) {
  const seen = new Set();
  for (const { slug } of records) {
    if (seen.has(slug)) throw new Error(`Duplicate slug "${slug}" in ${label}`);
    seen.add(slug);
  }
}

/** Every value returned by `pick` must be the slug of a record in `targets`. */
export function assertReferences(records, pick, targets, label) {
  const known = new Set(targets.map((target) => target.slug));
  for (const record of records) {
    for (const reference of [pick(record)].flat()) {
      if (reference !== undefined && !known.has(reference)) {
        throw new Error(`Unknown reference "${reference}" in ${label}`);
      }
    }
  }
}
