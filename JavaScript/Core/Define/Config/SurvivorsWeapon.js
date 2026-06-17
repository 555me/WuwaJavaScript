"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsWeapon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SurvivorsWeapon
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
    get ActivityId()
    {

        return this.activityid()
    }
    get UnlockConditionId()
    {

        return this.unlockconditionid()
    }
    get Maxlevel()
    {

        return this.maxlevel()
    }
    get BindWeaponsId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bindweaponsidLength(); this.bindweaponsid, this)
    }
    get EvolveIds()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.evolveidsLength(); this.evolveidsKey; this.evolveidsValue, this)
    }
    evolveidsKey(t)
    {

        return this.evolveids(t)?.key()
    }
    evolveidsValue(t)
    {

        return this.evolveids(t)?.value()
    }
    get Name()
    {

        return this.name()
    }
    get Icon()
    {

        return this.icon()
    }
    get SortId()
    {

        return this.sortid()
    }
    get RecommendProperty()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendpropertyLength(); this.recommendproperty, this)
    }
    get PropertyList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.propertylistLength(); this.propertylist, this)
    }
    get TemplateId()
    {

        return this.templateid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSurvivorsWeapon(t, i)
    {

        return (i || new SurvivorsWeapon).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditionid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBindweaponsidAt(t)
    {

        return this.bindweaponsid(t)
    }
    bindweaponsid(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bindweaponsidLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bindweaponsidArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEvolveidsAt(t, i)
    {

        return this.evolveids(t)
    }
    evolveids(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    evolveidsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendpropertyAt(t)
    {

        return this.recommendproperty(t)
    }
    recommendproperty(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendpropertyLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendpropertyArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPropertylistAt(t)
    {

        return this.propertylist(t)
    }
    propertylist(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    propertylistLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    propertylistArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SurvivorsWeapon = SurvivorsWeapon;
//# sourceMappingURL=SurvivorsWeapon.js.map
