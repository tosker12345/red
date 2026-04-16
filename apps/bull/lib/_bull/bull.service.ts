
import { serve } from "@akanjs/service";

export class BullService extends serve("bull" as const, { serverMode: "batch" }, () => ({})) {}
