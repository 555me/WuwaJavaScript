"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFightWave
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get WaveId()
    {

        return this.waveid()
    }
    get RefreshType()
    {

        return this.refreshtype()
    }
    get RefreshGroupId()
    {

        return this.refreshgroupid()
    }
    get BuffGateBornGroup()
    {

        return this.buffgateborngroup()
    }
    get ConditionId()
    {

        return this.conditionid()
    }
    get Weight()
    {

        return this.weight()
    }
    get BornTrack()
    {

        return this.borntrack()
    }
    get BornDistance()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.borndistanceLength(); this.borndistance, this)
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorFightWave(t, r)
    {

        return (r || new MotorFightWave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    waveid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    refreshtype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    refreshgroupid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffgateborngroup()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    borntrack()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBorndistanceAt(t)
    {

        return this.borndistance(t)
    }
    borndistance(t)
    {

        var r = this.J7.__offset(this.z7, 18);
        return r ? this.J7.readInt32(this.J7.__vector(this.z7 + r) + 4 * t) : 0
    }
    borndistanceLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    borndistanceArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MotorFightWave = MotorFightWave;
//# sourceMappingURL=MotorFightWave.js.map
