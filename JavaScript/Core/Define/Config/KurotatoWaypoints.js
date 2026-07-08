"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWaypoints = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoWaypoints
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get WaypointsEntityId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.waypointsentityidLength(); this.waypointsentityid, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoWaypoints(t, i)
    {
        return (i || new KurotatoWaypoints).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWaypointsentityidAt(t)
    {
        return this.waypointsentityid(t)
    }
    waypointsentityid(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    waypointsentityidLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waypointsentityidArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoWaypoints = KurotatoWaypoints;
//# sourceMappingURL=KurotatoWaypoints.js.map
