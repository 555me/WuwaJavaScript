"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Burst02Alter = void 0;
const CodeSkillBase_1 = require("../CodeSkillBase");
STACK_BUFF_ID = 1108101301;
CLEAR_STACK_BUFF_ID = 1108101302;
FULL_STACK_DAMAGE_BUFF_ID = 1108101304;
BURST_MONTAGE_INDEX = 0;
FULL_STACK_COUNT = 3;
class CodeSkill_Feixue_Burst02Alter extends CodeSkillBase_1.CodeSkillBase
{
    OnBegin(_)
    {
        (this.Entity.GetComponent(232)?.GetBuffTotalStackById(STACK_BUFF_ID) ?? 0) >= FULL_STACK_COUNT && (this.NEn(_, CLEAR_STACK_BUFF_ID); this.NEn(_, FULL_STACK_DAMAGE_BUFF_ID, FULL_STACK_COUNT));
        this.xzv(_)
    }
    NEn(_, e; t = 1)
    {
        var s = this.Entity.GetComponent(193);
        i = this.Entity.GetComponent(0)?.GetCreatureDataId();
        s && i && s.AddBuff(e,
        {
            InstigatorId: i,
            OuterStackCount: t,
            PreMessageId: _.MNc,
            Reason: `技能${_.SkillId}GA${_.AbilityClass?.GetName()}的buff添加`
        })
    }
    xzv(_)
    {
        this.SkillComp.PlaySkillMontage(BURST_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(_)
        }, () =>
        {
            this.EndSelf(_)
        }) || this.EndSelf(_)
    }
}
exports.CodeSkill_Feixue_Burst02Alter = CodeSkill_Feixue_Burst02Alter;
//# sourceMappingURL=CodeSkill_Feixue_Burst02Alter.js.map
