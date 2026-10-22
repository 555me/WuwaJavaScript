"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoleTowerLevel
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
    get GroupId()
    {
        return this.groupid()
    }
    get MainRoleId()
    {
        return this.mainroleid()
    }
    get FloorGroupId()
    {
        return this.floorgroupid()
    }
    get InstId()
    {
        return this.instid()
    }
    get PerLevels()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.perlevelsLength(); this.perlevels, this)
    }
    get SortId()
    {
        return this.sortid()
    }
    get TrialMainRoleId()
    {
        return this.trialmainroleid()
    }
    get AssistRoleIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.assistroleidsLength(); this.assistroleids, this)
    }
    get TrialAssistRoleIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.trialassistroleidsLength(); this.trialassistroleids, this)
    }
    get OpenTime()
    {
        return this.opentime()
    }
    get MainStarGroupId()
    {
        return this.mainstargroupid()
    }
    get AssistStarGroupId()
    {
        return this.assiststargroupid()
    }
    get DefaultMaxEnergy()
    {
        return this.defaultmaxenergy()
    }
    get MaxEnergy()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.maxenergyLength(); this.maxenergyKey; this.maxenergyValue, this)
    }
    maxenergyKey(t)
    {
        return this.maxenergy(t)?.key()
    }
    maxenergyValue(t)
    {
        return this.maxenergy(t)?.value()
    }
    get InitTokenDict()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.inittokendictLength(); this.inittokendictKey; this.inittokendictValue, this)
    }
    inittokendictKey(t)
    {
        return this.inittokendict(t)?.key()
    }
    inittokendictValue(t)
    {
        return this.inittokendict(t)?.value()
    }
    get InitTokens()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.inittokensLength(); this.inittokens, this)
    }
    get InitTime()
    {
        return this.inittime()
    }
    get RoleTowerLevelIcon()
    {
        return this.roletowerlevelicon()
    }
    get VideoName()
    {
        return this.videoname()
    }
    get VideoPath()
    {
        return this.videopath()
    }
    get HelpId()
    {
        return this.helpid()
    }
    get RoleTowerRankRewardItemId()
    {
        return this.roletowerrankrewarditemid()
    }
    get RoleTowerRankRewardItemDes()
    {
        return this.roletowerrankrewarditemdes()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleTowerLevel(t, i)
    {
        return (i || new RoleTowerLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainroleid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    floorgroupid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPerlevelsAt(t)
    {
        return this.perlevels(t)
    }
    perlevels(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    perlevelsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    perlevelsArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trialmainroleid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAssistroleidsAt(t)
    {
        return this.assistroleids(t)
    }
    assistroleids(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    assistroleidsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    assistroleidsArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTrialassistroleidsAt(t)
    {
        return this.trialassistroleids(t)
    }
    trialassistroleids(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    trialassistroleidsLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    trialassistroleidsArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    opentime()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainstargroupid()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    assiststargroupid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultmaxenergy()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 10
    }
    GetMaxenergyAt(t, i)
    {
        return this.maxenergy(t)
    }
    maxenergy(t, i)
    {
        var s = this.J7.__offset(this.z7, 32);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    maxenergyLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInittokendictAt(t, i)
    {
        return this.inittokendict(t)
    }
    inittokendict(t, i)
    {
        var s = this.J7.__offset(this.z7, 34);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    inittokendictLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInittokensAt(t)
    {
        return this.inittokens(t)
    }
    inittokens(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    inittokensLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    inittokensArray()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    inittime()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roletowerlevelicon(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    videoname(t)
    {
        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    videopath(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    helpid()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roletowerrankrewarditemid()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roletowerrankrewarditemdes(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RoleTowerLevel = RoleTowerLevel;
//# sourceMappingURL=RoleTowerLevel.js.map
