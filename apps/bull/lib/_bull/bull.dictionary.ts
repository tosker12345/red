
import { serviceDictionary } from "@akanjs/dictionary";

import type { BullEndpoint } from "./bull.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<BullEndpoint>((fn) => ({}))
  .translate({});
