import { createContext, useContext } from "react";

export interface InviteCtx {
  /** True once the cover has been tapped. */
  open: boolean;
  openLightbox: (index: number) => void;
}

export const InviteContext = createContext<InviteCtx | null>(null);

export function useInvite() {
  const c = useContext(InviteContext);
  if (!c) throw new Error("useInvite must be used inside the invitation");
  return c;
}
