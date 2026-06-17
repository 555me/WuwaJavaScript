"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoWave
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
    get Level()
    {
        return this.level()
    }
    get Wave()
    {
        return this.wave()
    }
    get WaveType()
    {
        return this.wavetype()
    }
    get WaveConditions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.waveconditionsLength(); this.waveconditions, this)
    }
    get WaveTime()
    {
        return this.wavetime()
    }
    get ConditionSpawnIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.conditionspawnidsLength(); this.conditionspawnids, this)
    }
    get HasEndlessModeSelection()
    {
        return this.hasendlessmodeselection()
    }
    get IsPowerWave()
    {
        return this.ispowerwave()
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
    static getRootAsKurotatoWave(t, s)
    {
        return (s || new KurotatoWave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wave()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wavetype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWaveconditionsAt(t)
    {
        return this.waveconditions(t)
    }
    waveconditions(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    waveconditionsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waveconditionsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    wavetime()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConditionspawnidsAt(t)
    {
        return this.conditionspawnids(t)
    }
    conditionspawnids(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    conditionspawnidsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conditionspawnidsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    hasendlessmodeselection()
    {
        var t = this.J7.__offset(this.z7, 18);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    ispowerwave()
    {
        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetMonsterspawngroupAt(t)
    {
        return this.monsterspawngroup(t)
    }
    monsterspawngroup(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    monsterspawngroupLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsterspawngroupArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoWave = KurotatoWave;
//# sourceMappingURL=KurotatoWave.js.map
