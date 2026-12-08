import { useState } from "react";

export function useSheet<T = undefined>() {
  const [state, setState] = useState<{ item?: T; visible: boolean }>({
    visible: false,
  });
  return {
    item: state.item,
    visible: state.visible,
    open: (item?: T) => setState({ item, visible: true }),
    close: () => setState((s) => ({ ...s, visible: false })),
  };
}
