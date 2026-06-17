"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballCommonItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballCommonItem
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
    get DataId()
    {

        return this.dataid()
    }
    get TemplateId()
    {

        return this.templateid()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get AbsorbEffects()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.absorbeffectsLength(); this.absorbeffects, this)
    }
    get ContentType()
    {

        return this.contenttype()
    }
    get Deathrattle()
    {

        return this.deathrattle()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPinballCommonItem(t, s)
    {

        return (s || new PinballCommonItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dataid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAbsorbeffectsAt(t)
    {

        return this.absorbeffects(t)
    }
    absorbeffects(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    absorbeffectsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    absorbeffectsArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    contenttype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    deathrattle()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballCommonItem = PinballCommonItem;
//# sourceMappingURL=PinballCommonItem.js.map
