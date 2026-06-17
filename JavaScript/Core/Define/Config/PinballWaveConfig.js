"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWaveConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballWaveConfig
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
    get WaveCondition()
    {

        return this.wavecondition()
    }
    get ConditionSpawnIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.conditionspawnidsLength(); this.conditionspawnids, this)
    }
    get MonsterSpawnGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.monsterspawngroupLength(); this.monsterspawngroup, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballWaveConfig(t, i)
    {

        return (i || new PinballWaveConfig).__init(t.readInt32(t.position()) + t.position(), t)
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
    wavecondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConditionspawnidsAt(t)
    {

        return this.conditionspawnids(t)
    }
    conditionspawnids(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    conditionspawnidsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conditionspawnidsArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMonsterspawngroupAt(t)
    {

        return this.monsterspawngroup(t)
    }
    monsterspawngroup(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    monsterspawngroupLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monsterspawngroupArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PinballWaveConfig = PinballWaveConfig;
//# sourceMappingURL=PinballWaveConfig.js.map
