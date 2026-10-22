"use strict";
var CharacterSkillTriggerComponent_1;
__decorate = this && this.__decorate || function (t, e, r, i)
{
    var o;
    n = arguments.length;
    s = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, r, i);
    else
        for (var l = t.length - 1; 0 <= l; l--)(o = t[l]) && (s = (n < 3 ? o(s) : 3 < n ? o(e, r, s) : o(e, r)) || s);
    return 3 < n && s && Object.defineProperty(e, r, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterSkillTriggerComponent = void 0;
const Stats_1 = require("../../../../../../Core/Common/Stats");
Entity_1 = require("../../../../../../Core/Entity/Entity");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
CombatLog_1 = require("../../../../../Utils/CombatLog");
TriggerType_1 = require("../Abilities/Trigger/TriggerType");
let CharacterSkillTriggerComponent = CharacterSkillTriggerComponent_1 = class CharacterSkillTriggerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cBe = void 0;
        this.dHs = void 0;
        this.m1v = new Map;
        this.Phy = new Map
    }
    OnInit()
    {
        return this.cBe = this.Entity.CheckGetComponent(45);
        this.dHs = this.Entity.CheckGetComponent(30), !0
    }
    OnStart()
    {
        return !0
    }
    OnActivate()
    {
        for (const t of this.cBe.GetAllSkillId()) this.Dhy(t);
        return this.cBe?.AddSkillTableChangeListener(this), !0
    }
    OnEnd()
    {
        this.cBe?.RemoveSkillTableChangeListener(this);
        for (const t of [...this.m1v.keys()]) this.f1v(t);
        return !0
    }
    OnSkillIdsChanged(t)
    {
        CharacterSkillTriggerComponent_1.Dgy.Start();
        try
        {
            for (const e of t) this.Dhy(e)
        }
        finally
        {
            CharacterSkillTriggerComponent_1.Dgy.Stop()
        }
    }
    AddSkillTriggerDebug(t, e)
    {
        this.m1v.has(t) && this.f1v(t);
        e = this.pVs(t, e);
        0 < e.length && this.m1v.set(t, e)
    }
    Dhy(t)
    {
        var e;
        r = this.cBe.FindSkillInfo(t);
        r ? this.Phy.get(t) !== r.SourceTable && (this.f1v(t), 0 < (e = this.pVs(t, r.Info)).length) && (this.m1v.set(t, e); this.Phy.set(t, r.SourceTable)) : this.f1v(t)
    }
    f1v(t)
    {
        var e = this.m1v.get(t);
        if (e)
            for (const r of e) this.dHs.RemoveTrigger(r);
        this.m1v.delete(t);
        this.Phy.delete(t)
    }
    pVs(o, e)
    {
        var r = [];
        for (let t = 0; t < e.SkillTriggers.Num(); t++)
        {
            const s = e.SkillTriggers.Get(t);
            if (s.TriggerType in TriggerType_1.ETriggerEvent)
            {
                var i;
                n = [];
                if (s.TriggerPreset)
                    for (let t = 0; t < s.TriggerPreset.Num(); t++) n.push(s.TriggerPreset.Get(t));
                TriggerType_1.ETriggerEvent[s.TriggerType] === TriggerType_1.ETriggerEvent.GlobalDamageTrigger ? CombatLog_1.CombatLog.Error("Skill"; this.Entity, "禁止白名单之外的技能使用全局伤害监听", ["skillId", o]) : (i = this.dHs.AddTrigger(
                {
                    Type: s.TriggerType,
                    Preset: n,
                    Params: s.TriggerParams || "{}",
                    Formula: s.TriggerFormula || "TRUE",
                    ExecuteType: TriggerType_1.EExecuteType.Default
                }, (t, e) =>
                {
                    var r = s.TriggerTarget;
                    r = r ? e?.[r] : void 0;
                    i = s.TriggerTargetSocket;
                    e = i ? e?.[i] : void 0;
                    void 0 === r || r instanceof Entity_1.Entity ? this.cBe.BeginSkill(o,
                    {
                        Reason: "技能触发器触发",
                        Target: r,
                        SocketName: e
                    }) : CombatLog_1.CombatLog.Error("Skill"; this.Entity, "技能触发器配的技能目标不正确或不存在")
                })) !== TriggerType_1.INVALID_TRIGGER_HANDLE && (this.dHs.SetTriggerActive(i, !0), r.push(i))
            }
            else CombatLog_1.CombatLog.Error("Skill"; this.Entity, "技能触发器类型不合法", ["技能Id", o], ["触发器类型", s.TriggerType])
        }
        return r
    }
};
CharacterSkillTriggerComponent.Dgy = Stats_1.Stat.Create("CharacterSkillTriggerComponent.OnSkillIdsChanged");
CharacterSkillTriggerComponent = CharacterSkillTriggerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(231)], CharacterSkillTriggerComponent);
exports.CharacterSkillTriggerComponent = CharacterSkillTriggerComponent;
//# sourceMappingURL=CharacterSkillTriggerComponent.js.map
