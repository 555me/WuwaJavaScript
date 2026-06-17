"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorMonster = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorMonster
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
    get MonsterTemptId()
    {

        return this.monstertemptid()
    }
    get AttrConfig()
    {

        return this.attrconfig()
    }
    get Height()
    {

        return this.height()
    }
    get BornBuff()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bornbuffLength(); this.bornbuff, this)
    }
    get SplineId()
    {

        return this.splineid()
    }
    get Desc()
    {

        return this.desc()
    }
    get TextureIcon()
    {

        return this.textureicon()
    }
    get MonsterGroup()
    {

        return this.monstergroup()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorMonster(t, s)
    {

        return (s || new MotorMonster).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monstertemptid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attrconfig()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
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
    splineid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    textureicon(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    monstergroup()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorMonster = MotorMonster;
//# sourceMappingURL=MotorMonster.js.map
