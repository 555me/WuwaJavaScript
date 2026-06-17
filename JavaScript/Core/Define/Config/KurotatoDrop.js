"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoDrop = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoDrop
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
    get TemplateId()
    {

        return this.templateid()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get Type()
    {

        return this.type()
    }
    get Param1()
    {

        return this.param1()
    }
    get AbsorbEffects()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.absorbeffectsLength(); this.absorbeffects, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoDrop(t, s)
    {

        return (s || new KurotatoDrop).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    param1()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAbsorbeffectsAt(t)
    {

        return this.absorbeffects(t)
    }
    absorbeffects(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    absorbeffectsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    absorbeffectsArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoDrop = KurotatoDrop;
//# sourceMappingURL=KurotatoDrop.js.map
