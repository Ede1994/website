export type Resource = { label: string; url: string };

/** Add media only when the actual files, captions, and credits are available. */
export type Media =
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption: string; credit?: string }
  | { kind: "video"; src: string; poster?: string; captions: string; caption: string; credit?: string };
