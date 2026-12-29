import NextLink from "next/link";
import type { ComponentProps } from "react";
// Large directories should load the page a reader chooses, rather than
// prefetching many guide payloads as soon as links enter the viewport.
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
