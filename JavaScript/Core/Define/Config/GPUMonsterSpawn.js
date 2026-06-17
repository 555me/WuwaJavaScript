"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GPUMonsterSpawn = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GPUMonsterSpawn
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
    get SplineList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.splinelistLength(); this.splinelist, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGPUMonsterSpawn(t, s)
    {
        return (s || new GPUMonsterSpawn).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetSplinelistAt(t)
    {
        return this.splinelist(t)
    }
    splinelist(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    splinelistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    splinelistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GPUMonsterSpawn = GPUMonsterSpawn;
//# sourceMappingURL=GPUMonsterSpawn.js.map
