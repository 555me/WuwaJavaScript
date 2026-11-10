"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolBehavior = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class SolarSchoolBehavior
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
    get BehaviorId()
    {
        return this.behaviorid()
    }
    get BehaviorType()
    {
        return this.behaviortype()
    }
    get Category()
    {
        return this.category()
    }
    get Level()
    {
        return this.level()
    }
    get ShowConditionGroupId()
    {
        return this.showconditiongroupid()
    }
    get ExecuteConditionGroupId()
    {
        return this.executeconditiongroupid()
    }
    get Location()
    {
        return this.location()
    }
    get RoleId()
    {
        return this.roleid()
    }
    get AvailableTimeSlot()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.availabletimeslotLength(); this.availabletimeslot, this)
    }
    get AttrLower()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.attrlowerLength(); this.attrlowerKey; this.attrlowerValue, this)
    }
    attrlowerKey(t)
    {
        return this.attrlower(t)?.key()
    }
    attrlowerValue(t)
    {
        return this.attrlower(t)?.value()
    }
    get AttrUpper()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.attrupperLength(); this.attrupperKey; this.attrupperValue, this)
    }
    attrupperKey(t)
    {
        return this.attrupper(t)?.key()
    }
    attrupperValue(t)
    {
        return this.attrupper(t)?.value()
    }
    get AttrWeight()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.attrweightLength(); this.attrweightKey; this.attrweightValue, this)
    }
    attrweightKey(t)
    {
        return this.attrweight(t)?.key()
    }
    attrweightValue(t)
    {
        return this.attrweight(t)?.value()
    }
    get SucAttrChange()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.sucattrchangeLength(); this.sucattrchangeKey; this.sucattrchangeValue, this)
    }
    sucattrchangeKey(t)
    {
        return this.sucattrchange(t)?.key()
    }
    sucattrchangeValue(t)
    {
        return this.sucattrchange(t)?.value()
    }
    get FailAttrChange()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.failattrchangeLength(); this.failattrchangeKey; this.failattrchangeValue, this)
    }
    failattrchangeKey(t)
    {
        return this.failattrchange(t)?.key()
    }
    failattrchangeValue(t)
    {
        return this.failattrchange(t)?.value()
    }
    get RewardSuccess()
    {
        return this.rewardsuccess()
    }
    get RewardFail()
    {
        return this.rewardfail()
    }
    get RewardFinish()
    {
        return this.rewardfinish()
    }
    get RequireCount()
    {
        return this.requirecount()
    }
    get IsWorkDay()
    {
        return this.isworkday()
    }
    get IsRecommend()
    {
        return this.isrecommend()
    }
    get FirstAction()
    {
        return this.firstaction()
    }
    get PreActionList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.preactionlistLength(); this.preactionlist, this)
    }
    get OptionIcon()
    {
        return this.optionicon()
    }
    get AttrRequire()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.attrrequireLength(); this.attrrequireKey; this.attrrequireValue, this)
    }
    attrrequireKey(t)
    {
        return this.attrrequire(t)?.key()
    }
    attrrequireValue(t)
    {
        return this.attrrequire(t)?.value()
    }
    get FinishCount()
    {
        return this.finishcount()
    }
    get BindRoleId()
    {
        return this.bindroleid()
    }
    get StarLevel()
    {
        return this.starlevel()
    }
    get DeliverEntry()
    {
        return this.deliverentry()
    }
    get OccupyDayOfWeek()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.occupydayofweekLength(); this.occupydayofweek, this)
    }
    get AppearDay()
    {
        return this.appearday()
    }
    get AcceptDeadline()
    {
        return this.acceptdeadline()
    }
    get FinishValidWeek()
    {
        return this.finishvalidweek()
    }
    get FinishDeadline()
    {
        return this.finishdeadline()
    }
    get ShowInMap()
    {
        return this.showinmap()
    }
    get AcceptAction()
    {
        return this.acceptaction()
    }
    get FailAction()
    {
        return this.failaction()
    }
    get FinishAction()
    {
        return this.finishaction()
    }
    get InviteAction()
    {
        return this.inviteaction()
    }
    get OccupyText()
    {
        return this.occupytext()
    }
    get Name()
    {
        return this.name()
    }
    get TargetText()
    {
        return this.targettext()
    }
    get DescText()
    {
        return this.desctext()
    }
    get ShortDescText()
    {
        return this.shortdesctext()
    }
    get ExcuteDescText()
    {
        return this.excutedesctext()
    }
    get NeedSucShow()
    {
        return this.needsucshow()
    }
    get BehaviourIcon()
    {
        return this.behaviouricon()
    }
    get OccupyIcon()
    {
        return this.occupyicon()
    }
    get SpineResMale()
    {
        return this.spineresmale()
    }
    get SpineResFemale()
    {
        return this.spineresfemale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSolarSchoolBehavior(t, i)
    {
        return (i || new SolarSchoolBehavior).__init(t.readInt32(t.position()) + t.position(), t)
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
    behaviorid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    behaviortype()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    category()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    executeconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    location()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAvailabletimeslotAt(t)
    {
        return this.availabletimeslot(t)
    }
    availabletimeslot(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    availabletimeslotLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    availabletimeslotArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAttrlowerAt(t, i)
    {
        return this.attrlower(t)
    }
    attrlower(t, i)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    attrlowerLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetAttrupperAt(t, i)
    {
        return this.attrupper(t)
    }
    attrupper(t, i)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    attrupperLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetAttrweightAt(t, i)
    {
        return this.attrweight(t)
    }
    attrweight(t, i)
    {
        var s = this.J7.__offset(this.z7, 30);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    attrweightLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSucattrchangeAt(t, i)
    {
        return this.sucattrchange(t)
    }
    sucattrchange(t, i)
    {
        var s = this.J7.__offset(this.z7, 32);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    sucattrchangeLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFailattrchangeAt(t, i)
    {
        return this.failattrchange(t)
    }
    failattrchange(t, i)
    {
        var s = this.J7.__offset(this.z7, 34);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    failattrchangeLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardsuccess()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardfail()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardfinish()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    requirecount()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isworkday()
    {
        var t = this.J7.__offset(this.z7, 44);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    isrecommend()
    {
        var t = this.J7.__offset(this.z7, 46);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    firstaction()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPreactionlistAt(t)
    {
        return this.preactionlist(t)
    }
    preactionlist(t)
    {
        var i = this.J7.__offset(this.z7, 50);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    preactionlistLength()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    preactionlistArray()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    optionicon(t)
    {
        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetAttrrequireAt(t, i)
    {
        return this.attrrequire(t)
    }
    attrrequire(t, i)
    {
        var s = this.J7.__offset(this.z7, 54);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    attrrequireLength()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    finishcount()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bindroleid()
    {
        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    starlevel()
    {
        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    deliverentry()
    {
        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetOccupydayofweekAt(t)
    {
        return this.occupydayofweek(t)
    }
    occupydayofweek(t)
    {
        var i = this.J7.__offset(this.z7, 64);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    occupydayofweekLength()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    occupydayofweekArray()
    {
        var t = this.J7.__offset(this.z7, 64);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    appearday()
    {
        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    acceptdeadline()
    {
        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishvalidweek()
    {
        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishdeadline()
    {
        var t = this.J7.__offset(this.z7, 72);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinmap()
    {
        var t = this.J7.__offset(this.z7, 74);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    acceptaction()
    {
        var t = this.J7.__offset(this.z7, 76);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    failaction()
    {
        var t = this.J7.__offset(this.z7, 78);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishaction()
    {
        var t = this.J7.__offset(this.z7, 80);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    inviteaction()
    {
        var t = this.J7.__offset(this.z7, 82);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    occupytext(t)
    {
        var i = this.J7.__offset(this.z7, 84);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 86);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    targettext(t)
    {
        var i = this.J7.__offset(this.z7, 88);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desctext(t)
    {
        var i = this.J7.__offset(this.z7, 90);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shortdesctext(t)
    {
        var i = this.J7.__offset(this.z7, 92);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    excutedesctext(t)
    {
        var i = this.J7.__offset(this.z7, 94);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    needsucshow()
    {
        var t = this.J7.__offset(this.z7, 96);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    behaviouricon(t)
    {
        var i = this.J7.__offset(this.z7, 98);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    occupyicon(t)
    {
        var i = this.J7.__offset(this.z7, 100);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    spineresmale(t)
    {
        var i = this.J7.__offset(this.z7, 102);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    spineresfemale(t)
    {
        var i = this.J7.__offset(this.z7, 104);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.SolarSchoolBehavior = SolarSchoolBehavior;
//# sourceMappingURL=SolarSchoolBehavior.js.map
