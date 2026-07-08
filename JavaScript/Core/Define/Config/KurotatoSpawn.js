"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoSpawn = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoSpawn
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
    get MonsterIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.monsteridsLength(); this.monsterids, this)
    }
    get WaypointIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.waypointidsLength(); this.waypointids, this)
    }
    get WaypointLoop()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.waypointloopLength(); this.waypointloop, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoSpawn(t, s)
    {
        return (s || new KurotatoSpawn).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMonsteridsAt(t)
    {
        return this.monsterids(t)
    }
    monsterids(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    monsteridsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsteridsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWaypointidsAt(t)
    {
        return this.waypointids(t)
    }
    waypointids(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    waypointidsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waypointidsArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWaypointloopAt(t)
    {
        return this.waypointloop(t)
    }
    waypointloop(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return !!s && !!this.J7.readInt8(this.J7.__vector(this.z7 + s) + t)
    }
    waypointloopLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waypointloopArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int8Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoSpawn = KurotatoSpawn;
//# sourceMappingURL=KurotatoSpawn.js.map
