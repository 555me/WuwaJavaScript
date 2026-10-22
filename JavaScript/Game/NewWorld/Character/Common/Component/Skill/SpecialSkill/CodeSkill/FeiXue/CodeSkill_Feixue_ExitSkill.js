"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_ExitSkill = void 0;
const CodeSkillBase_1 = require("../CodeSkillBase");
EXIT_SKILL_BUFF_ID = 2002204701;
class CodeSkill_Feixue_ExitSkill extends CodeSkillBase_1.CodeSkillBase
{
    OnBegin(e)
    {
        this.Qzv(e);
        this.EndSelf(e)
    }
    Qzv(e)
    {
        var i, s;
        t = ((this.Entity.GetComponent(111)?.GoBattleActor)?.CharacterActorComponent?.Entity)?.GetComponent(193);
        t && (i = this.Entity.GetComponent(0)?.GetCreatureDataId()) && (s = e.SkillId.toString(), t.AddBuff(EXIT_SKILL_BUFF_ID,
        {
            InstigatorId: i,
            Reason: `技能${s}GA${e.AbilityClass?.GetName()}的buff添加`,
            PreMessageId: e.MNc,
            OuterStackCount: 1
        }))
    }
}
exports.CodeSkill_Feixue_ExitSkill = CodeSkill_Feixue_ExitSkill;
//# sourceMappingURL=CodeSkill_Feixue_ExitSkill.js.map
