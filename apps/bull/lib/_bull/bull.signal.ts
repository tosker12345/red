
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class BullInternal extends internal(srv.bull, () => ({})) {}

export class BullEndpoint extends endpoint(srv.bull, () => ({})) {}
  