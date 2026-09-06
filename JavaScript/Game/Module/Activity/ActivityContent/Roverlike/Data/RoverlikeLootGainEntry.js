"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootGainEntry = void 0;
const RoverlikeGainEntry_1 = require("./RoverlikeGainEntry");
class RoverlikeLootGainEntry extends RoverlikeGainEntry_1.RoverlikeGainEntry
{
    constructor(t)
    {
        super(t);
        this.LootRoomPassedCounter = 0;
        this.LootLv = 0;
        this.Unlock = !1;
        this.Progress = 0;
        this.Target = 0;
        this.IsEquipped = !1;
        t = t.lvv;
        t && (this.LootRoomPassedCounter = t._vv; this.LootLv = t.uvv; this.Unlock = t.CMs; this.Progress = t.nvs; this.Target = t.j6n)
    }
}
exports.RoverlikeLootGainEntry = RoverlikeLootGainEntry;
//# sourceMappingURL=RoverlikeLootGainEntry.js.map
