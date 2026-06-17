"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightWaveGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFightWaveGroup
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get GroupId()
    {

        return this.groupid()
    }
    get WaveIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.waveidsLength(); this.waveids, this)
    }
    get GroupType()
    {

        return this.grouptype()
    }
    get GroupLength()
    {

        return this.grouplength()
    }
    get BossFightTime()
    {

        return this.bossfighttime()
    }
    get BossFightDistance()
    {

        return this.bossfightdistance()
    }
    get AttrRate()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attrrateLength(); this.attrrate, this)
    }
    get DamageIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.damageidsLength(); this.damageids, this)
    }
    get Amplify()
    {

        return this.amplify()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorFightWaveGroup(t, s)
    {

        return (s || new MotorFightWaveGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWaveidsAt(t)
    {

        return this.waveids(t)
    }
    waveids(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    waveidsLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waveidsArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    grouptype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    grouplength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 3e4
    }
    bossfighttime()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 3e4
    }
    bossfightdistance()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 3e3
    }
    GetAttrrateAt(t)
    {

        return this.attrrate(t)
    }
    attrrate(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attrrateLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrrateArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDamageidsAt(t)
    {

        return this.damageids(t)
    }
    damageids(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    damageidsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    damageidsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    amplify()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1e4
    }
}
exports.MotorFightWaveGroup = MotorFightWaveGroup;
//# sourceMappingURL=MotorFightWaveGroup.js.map
