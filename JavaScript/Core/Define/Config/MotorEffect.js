"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorEffect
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
    get Type()
    {

        return this.type()
    }
    get SkillLevel()
    {

        return this.skilllevel()
    }
    get DamageIdList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.damageidlistLength(); this.damageidlist, this)
    }
    get Param1()
    {

        return this.param1()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorEffect(t, i)
    {

        return (i || new MotorEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skilllevel()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDamageidlistAt(t)
    {

        return this.damageidlist(t)
    }
    damageidlist(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    damageidlistLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    damageidlistArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    param1(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.MotorEffect = MotorEffect;
//# sourceMappingURL=MotorEffect.js.map
