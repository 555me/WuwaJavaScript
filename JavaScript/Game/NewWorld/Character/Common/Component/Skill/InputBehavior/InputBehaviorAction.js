"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputBehaviorAction = void 0;
const EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
class InputBehaviorAction
{
    static ExecuteGroup(e, i)
    {
        for (let t = 0; t < e.Num(); t++)
        {
            var a = e.Get(t);
            try
            {
                this.m8(a, i)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Skill", i.Entity, "InputBehaviorAction行为执行异常", t, ["技能Id", i.Skill.SkillId], ["技能名", i.Skill.SkillName], ["行为类型", a.ActionType])
            }
        }
    }
    static m8(t, e)
    {
        switch (t.ActionType)
        {
            case 0:
                this.Kpl(t, e);
                break;
            case 1:
                this.SxS(t, e);
                break;
            case 2:
                this.QKg(t, e)
        }
    }
    static Kpl(t, e)
    {
        var i = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 45);
        i?.Valid && i.PlaySkillMontageWithEndAbility(e.Skill, t.MontageIndex, t.StartSection, t.StartTime)
    }
    static SxS(e, t)
    {
        var i = EntitySystem_1.EntitySystem.GetComponent(t.Entity.Id, 227);
        a = e.Tags.GameplayTags;
        if (i?.Valid)
            for (let t = 0; t < a.Num(); t++)
            {
                var s = a.Get(t);
                "None" !== s.TagName && (e.bAdd ? i.AddTag(s.TagId) : i.RemoveTag(s.TagId))
            }
    }
    static QKg(t, e)
    {
        var i = EntitySystem_1.EntitySystem.GetComponent(e.Entity.Id, 45);
        i?.Valid && i.CurrentSkill === e.Skill && i.EndSkill(e.Skill.SkillId, "InputBehaviorAction.EndSkill")
    }
}
exports.InputBehaviorAction = InputBehaviorAction;
//# sourceMappingURL=InputBehaviorAction.js.map
