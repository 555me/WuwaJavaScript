"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightBuffGate = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFightBuffGate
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
    get GateTemptId()
    {

        return this.gatetemptid()
    }
    get buffEffect()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffeffectLength(); this.buffeffect, this)
    }
    get Height()
    {

        return this.height()
    }
    get BornBuff()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bornbuffLength(); this.bornbuff, this)
    }
    get DetailDesc()
    {

        return this.detaildesc()
    }
    get Desc()
    {

        return this.desc()
    }
    get DescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descargsLength(); this.descargs, this)
    }
    get AffectedByRate()
    {

        return this.affectedbyrate()
    }
    get Type()
    {

        return this.type()
    }
    get Quality()
    {

        return this.quality()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorFightBuffGate(t, s)
    {

        return (s || new MotorFightBuffGate).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gatetemptid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBuffeffectAt(t)
    {

        return this.buffeffect(t)
    }
    buffeffect(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    buffeffectLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffeffectArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    height()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    GetBornbuffAt(t)
    {

        return this.bornbuff(t)
    }
    bornbuff(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bornbuffLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bornbuffArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    detaildesc(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescargsAt(t)
    {

        return this.descargs(t)
    }
    descargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descargsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    affectedbyrate()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    quality()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
}
exports.MotorFightBuffGate = MotorFightBuffGate;
//# sourceMappingURL=MotorFightBuffGate.js.map
