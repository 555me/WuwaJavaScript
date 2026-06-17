"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopRoleLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CoopRoleLevel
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
    get CoopRoleId()
    {

        return this.cooproleid()
    }
    get CoopLevel()
    {

        return this.cooplevel()
    }
    get TaskGroupId()
    {

        return this.taskgroupid()
    }
    get PreUnLockCondition()
    {

        return this.preunlockcondition()
    }
    get UnLockCondition()
    {

        return this.unlockcondition()
    }
    get Reward()
    {

        return this.reward()
    }
    get EventTitle()
    {

        return this.eventtitle()
    }
    get LevelUpTitleText()
    {

        return this.leveluptitletext()
    }
    get LevelUpText()
    {

        return this.leveluptext()
    }
    get JumpId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.jumpidLength(); this.jumpid, this)
    }
    get JumpMessageId()
    {

        return this.jumpmessageid()
    }
    get GuideText1()
    {

        return this.guidetext1()
    }
    get FinishGuideTextCondition1()
    {

        return this.finishguidetextcondition1()
    }
    get FinishGuideTextConditionValue1()
    {

        return this.finishguidetextconditionvalue1()
    }
    get FinishGuideText1()
    {

        return this.finishguidetext1()
    }
    get FinishGuideTextCondition2()
    {

        return this.finishguidetextcondition2()
    }
    get FinishGuideTextConditionValue2()
    {

        return this.finishguidetextconditionvalue2()
    }
    get FinishGuideText2()
    {

        return this.finishguidetext2()
    }
    get FinishGuideTextCondition3()
    {

        return this.finishguidetextcondition3()
    }
    get FinishGuideTextConditionValue3()
    {

        return this.finishguidetextconditionvalue3()
    }
    get FinishGuideText3()
    {

        return this.finishguidetext3()
    }
    get InterRewardText()
    {

        return this.interrewardtext()
    }
    get GuideText2()
    {

        return this.guidetext2()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCoopRoleLevel(t, i)
    {

        return (i || new CoopRoleLevel).__init(t.readInt32(t.position()) + t.position(), t)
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
    cooproleid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cooplevel()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    taskgroupid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preunlockcondition()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    eventtitle(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leveluptitletext(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leveluptext(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetJumpidAt(t)
    {

        return this.jumpid(t)
    }
    jumpid(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    jumpidLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    jumpidArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    jumpmessageid()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    guidetext1(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextcondition1(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextconditionvalue1()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishguidetext1(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextcondition2(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextconditionvalue2()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishguidetext2(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextcondition3(t)
    {

        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    finishguidetextconditionvalue3()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finishguidetext3(t)
    {

        var i = this.J7.__offset(this.z7, 48);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    interrewardtext(t)
    {

        var i = this.J7.__offset(this.z7, 50);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    guidetext2(t)
    {

        var i = this.J7.__offset(this.z7, 52);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.CoopRoleLevel = CoopRoleLevel;
//# sourceMappingURL=CoopRoleLevel.js.map
