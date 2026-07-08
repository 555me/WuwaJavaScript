"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GPUMonsterWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GPUMonsterWave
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
    get InstId()
    {
        return this.instid()
    }
    get WaveType()
    {
        return this.wavetype()
    }
    get WaveCondition()
    {
        return this.wavecondition()
    }
    get MonsterSpawnGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.monsterspawngroupLength(); this.monsterspawngroup, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGPUMonsterWave(t, s)
    {
        return (s || new GPUMonsterWave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wavetype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wavecondition()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMonsterspawngroupAt(t)
    {
        return this.monsterspawngroup(t)
    }
    monsterspawngroup(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    monsterspawngroupLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsterspawngroupArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GPUMonsterWave = GPUMonsterWave;
//# sourceMappingURL=GPUMonsterWave.js.map
