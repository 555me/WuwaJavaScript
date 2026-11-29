"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaDyeColor = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaDyeColor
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
    get PartTypeId()
    {
        return this.parttypeid()
    }
    get ZoneId()
    {
        return this.zoneid()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get ColorValue()
    {
        return this.colorvalue()
    }
    get QualityId()
    {
        return this.qualityid()
    }
    get ConflictIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.conflictidsLength(); this.conflictids, this)
    }
    get LimitPartIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.limitpartidsLength(); this.limitpartids, this)
    }
    get LimitModels()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.limitmodelsLength(); this.limitmodels, this)
    }
    get IconMiddle()
    {
        return this.iconmiddle()
    }
    get IconSmall()
    {
        return this.iconsmall()
    }
    get TypeDescription()
    {
        return this.typedescription()
    }
    get BgDescription()
    {
        return this.bgdescription()
    }
    get RedDotDisableRule()
    {
        return this.reddotdisablerule()
    }
    get ShowInBag()
    {
        return this.showinbag()
    }
    get ObtainedShowDescription()
    {
        return this.obtainedshowdescription()
    }
    get AttributesDescription()
    {
        return this.attributesdescription()
    }
    get ItemAccess()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(); this.itemaccess, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaDyeColor(t, i)
    {
        return (i || new MechaDyeColor).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    parttypeid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    zoneid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    colorvalue(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    qualityid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetConflictidsAt(t)
    {
        return this.conflictids(t)
    }
    conflictids(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    conflictidsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    conflictidsArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLimitpartidsAt(t)
    {
        return this.limitpartids(t)
    }
    limitpartids(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    limitpartidsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    limitpartidsArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLimitmodelsAt(t)
    {
        return this.limitmodels(t)
    }
    limitmodels(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    limitmodelsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    limitmodelsArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    iconmiddle(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    iconsmall(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    typedescription(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bgdescription(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    reddotdisablerule()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinbag()
    {
        var t = this.J7.__offset(this.z7, 34);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    obtainedshowdescription(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attributesdescription(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetItemaccessAt(t)
    {
        return this.itemaccess(t)
    }
    itemaccess(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MechaDyeColor = MechaDyeColor;
//# sourceMappingURL=MechaDyeColor.js.map
