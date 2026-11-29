"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WanderingTrailsFunFact = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class WanderingTrailsFunFact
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
    get ZoneId()
    {
        return this.zoneid()
    }
    get AreaId()
    {
        return this.areaid()
    }
    get MajorType()
    {
        return this.majortype()
    }
    get SecondType()
    {
        return this.secondtype()
    }
    get UnlockConditionGroup()
    {
        return this.unlockconditiongroup()
    }
    get FinishConditionGroup()
    {
        return this.finishconditiongroup()
    }
    get HideConditionGroup()
    {
        return this.hideconditiongroup()
    }
    get CanAccessFinish()
    {
        return this.canaccessfinish()
    }
    get Name()
    {
        return this.name()
    }
    get Desc()
    {
        return this.desc()
    }
    get CoverImage()
    {
        return this.coverimage()
    }
    get AccessConditions()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.accessconditionsLength(); this.accessconditions, this)
    }
    get AccessWays()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.accesswaysLength(); this.accessways, this)
    }
    get EnterImage()
    {
        return this.enterimage()
    }
    get EnterBgImage()
    {
        return this.enterbgimage()
    }
    get ShowImage()
    {
        return this.showimage()
    }
    get ExtraParam()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.extraparamLength(); this.extraparam, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsWanderingTrailsFunFact(t, s)
    {
        return (s || new WanderingTrailsFunFact).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    zoneid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    majortype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    secondtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroup()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishconditiongroup()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    hideconditiongroup()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    canaccessfinish()
    {
        var t = this.J7.__offset(this.z7, 20);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    coverimage(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetAccessconditionsAt(t)
    {
        return this.accessconditions(t)
    }
    accessconditions(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    accessconditionsLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    accessconditionsArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAccesswaysAt(t, s)
    {
        return this.accessways(t)
    }
    accessways(t, s)
    {
        var i = this.J7.__offset(this.z7, 30);
        return i ? (s || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    accesswaysLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enterimage(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    enterbgimage(t)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    showimage(t)
    {
        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetExtraparamAt(t)
    {
        return this.extraparam(t)
    }
    extraparam(t, s)
    {
        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    extraparamLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.WanderingTrailsFunFact = WanderingTrailsFunFact;
//# sourceMappingURL=WanderingTrailsFunFact.js.map
