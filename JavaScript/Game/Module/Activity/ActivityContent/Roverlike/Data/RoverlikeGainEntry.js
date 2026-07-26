"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGainEntry = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
class RoverlikeGainEntry
{
    constructor(t)
    {
        this.Type = Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainUnknown;
        this.ConfigId = 0;
        this.IncId = 0;
        this.ItemRemainingRoomsInternal = 0, t && (this.Type = t.h5n; this.ConfigId = t.v9n; this.IncId = t.w5n; this.ItemRemainingRoomsInternal = t.Jmv)
    }
    get ItemRemainingRooms()
    {
        return this.Type === Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem ? this.ItemRemainingRoomsInternal : 0
    }
    static Create(t, e)
    {
        var o = new RoverlikeGainEntry;
        return o.Type = t;
        o.ConfigId = e, o
    }
}
exports.RoverlikeGainEntry = RoverlikeGainEntry;
//# sourceMappingURL=RoverlikeGainEntry.js.map
