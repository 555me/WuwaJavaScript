"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsTalentEffect = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SurvivorsTalentEffect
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
    get Effect()
    {

        return this.effect()
    }
    get Consume()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.consumeLength(); this.consumeKey; this.consumeValue, this)
    }
    consumeKey(t)
    {

        return this.consume(t)?.key()
    }
    consumeValue(t)
    {

        return this.consume(t)?.value()
    }
    get ShowType()
    {

        return this.showtype()
    }
    get UnlockItem()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.unlockitemLength(); this.unlockitem, this)
    }
    get Title()
    {

        return this.title()
    }
    get Tag()
    {

        return this.tag()
    }
    get Desc()
    {

        return this.desc()
    }
    get DescParams()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSurvivorsTalentEffect(t, s)
    {

        return (s || new SurvivorsTalentEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effect()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConsumeAt(t, s)
    {

        return this.consume(t)
    }
    consume(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    consumeLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showtype()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUnlockitemAt(t)
    {

        return this.unlockitem(t)
    }
    unlockitem(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockitemLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockitemArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    title(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    tag(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamsAt(t)
    {

        return this.descparams(t)
    }
    descparams(t, s)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descparamsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.SurvivorsTalentEffect = SurvivorsTalentEffect;
//# sourceMappingURL=SurvivorsTalentEffect.js.map
