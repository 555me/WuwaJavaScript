"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
CombatLog_1 = require("../Utils/CombatLog");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateConcomitantInherit extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.技能打断 = !0;
        this.受击打断 = !0;
        this.其他打断 = !1;
        this.技能Id = void 0;
        this.开始特效 = 0n;
        this.结束特效 = 0n;
        this.持续时间类型 = 0;
        this.持续时间 = 0;
        this.伴生物编号 = 0;
        this.BuffId = 0n
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, i)
    {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {
            t = t?.CharacterActorComponent?.Entity;
            if (!t) return !1;
            if (CombatLog_1.CombatLog.Info("Skill", t, "TsAnimNotifyStateConcomitantInherit K2_NotifyBegin"); t.GetComponent(0)?.GetSummonerId()) return !1;
            var r = t.GetComponent(64);
            t = t.GetComponent(192)?.CreateAnimNotifyContent(e.GetName(); this.exportIndex);
            s = [];
            if (s)
                for (let t = 0; t < this.技能Id.Num(); t++) s.push(Number(this.技能Id.Get(t)));
            r?.ListenConcomitantInherit(
            {
                SkillInterrupt: this.技能打断,
                HitInterrupt: this.受击打断,
                OtherInterrupt: this.其他打断,
                NewSkillIds: s,
                ConcomitantDurationType: this.持续时间类型,
                Duration: this.持续时间,
                StartCue: Number(this.开始特效),
                EndCue: Number(this.结束特效),
                SummonIndex: this.伴生物编号,
                BuffId: Number(this.BuffId),
                PreMessage: t
            })
        }
        return !0
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        let i = void 0;
        t instanceof TsBaseCharacter_1.default && (i = t?.CharacterActorComponent?.Entity), CombatLog_1.CombatLog.Info("Skill", i, "TsAnimNotifyStateConcomitantInherit K2_NotifyEnd");
        t = i?.GetComponent(0)?.GetSummonerId();
        return t ? 3 === this.持续时间类型 && ((ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity)?.GetComponent(64))?.EndConcomitantInherit(this.伴生物编号) : (i?.GetComponent(64))?.RemoveListenConcomitantInherit(), !0
    }
    GetNotifyName()
    {
        return "技能打断时召唤伴生物继承技能"
    }
}
exports.default = TsAnimNotifyStateConcomitantInherit;
//# sourceMappingURL=TsAnimNotifyStateConcomitantInherit.js.map
