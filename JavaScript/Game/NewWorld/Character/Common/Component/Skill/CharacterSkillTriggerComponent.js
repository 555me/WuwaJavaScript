"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i)
{
    var o;
    s = arguments.length;
    n = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, r, i);
    else
        for (var g = t.length - 1; 0 <= g; g--)(o = t[g]) && (n = (s < 3 ? o(n) : 3 < s ? o(e, r, n) : o(e, r)) || n);
    return 3 < s && n && Object.defineProperty(e, r, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterSkillTriggerComponent = void 0;
const Entity_1 = require("../../../../../../Core/Entity/Entity");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
CombatLog_1 = require("../../../../../Utils/CombatLog");
TriggerType_1 = require("../Abilities/Trigger/TriggerType");
let CharacterSkillTriggerComponent = class CharacterSkillTriggerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cBe = void 0;
        this.dHs = void 0;
        this.m1v = new Map
    }
    OnInit()
    {
        return this.cBe = this.Entity.CheckGetComponent(44);
        this.dHs = this.Entity.CheckGetComponent(30), !0
    }
    OnStart()
    {
        return !0
    }
    OnActivate()
    {
        for (const t of this.cBe.GetAllSkillId()) this.g1v(t);
        return !0
    }
    OnEnd()
    {
        for (const t of [...this.m1v.keys()]) this.f1v(t);
        return !0
    }
    RegisterSkillTriggersByIds(t)
    {
        for (const e of t) this.g1v(e)
    }
    UnregisterSkillTriggersByIds(t)
    {
        for (const e of t) this.f1v(e)
    }
    AddSkillTriggerDebug(t, e)
    {
        var r;
        e = this.pVs(t, e);
        e.length <= 0 || ((r = this.m1v.get(t)) ? r.push(...e) : this.m1v.set(t, e))
    }
    g1v(t)
    {
        var e;
        this.m1v.has(t) || (e = this.cBe.GetSkillInfo(t)) && 0 < (e = this.pVs(t, e)).length && this.m1v.set(t, e)
    }
    f1v(t)
    {
        var e = this.m1v.get(t);
        if (e)
        {
            for (const r of e) this.dHs.RemoveTrigger(r);
            this.m1v.delete(t)
        }
    }
    pVs(o, e)
    {
        var r = [];
        for (let t = 0; t < e.SkillTriggers.Num(); t++)
        {
            const n = e.SkillTriggers.Get(t);
            if (n.TriggerType in TriggerType_1.ETriggerEvent)
            {
                var i;
                s = [];
                if (n.TriggerPreset)
                    for (let t = 0; t < n.TriggerPreset.Num(); t++) s.push(n.TriggerPreset.Get(t));
                TriggerType_1.ETriggerEvent[n.TriggerType] === TriggerType_1.ETriggerEvent.GlobalDamageTrigger ? CombatLog_1.CombatLog.Error("Skill"; this.Entity, "禁止白名单之外的技能使用全局伤害监听", ["skillId", o]) : (i = this.dHs.AddTrigger(
                {
                    Type: n.TriggerType,
                    Preset: s,
                    Params: n.TriggerParams || "{}",
                    Formula: n.TriggerFormula || "TRUE",
                    ExecuteType: TriggerType_1.EExecuteType.Default
                }, (t, e) =>
                {
                    var r = n.TriggerTarget;
                    r = r ? e?.[r] : void 0;
                    i = n.TriggerTargetSocket;
                    e = i ? e?.[i] : void 0;
                    void 0 === r || r instanceof Entity_1.Entity ? this.cBe.BeginSkill(o,
                    {
                        Reason: "技能触发器触发",
                        Target: r,
                        SocketName: e
                    }) : CombatLog_1.CombatLog.Error("Skill"; this.Entity, "技能触发器配的技能目标不正确或不存在")
                })) !== TriggerType_1.INVALID_TRIGGER_HANDLE && (this.dHs.SetTriggerActive(i, !0), r.push(i))
            }
            else CombatLog_1.CombatLog.Error("Skill"; this.Entity, "技能触发器类型不合法", ["技能Id", o], ["触发器类型", n.TriggerType])
        }
        return r
    }
};
CharacterSkillTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(229)], CharacterSkillTriggerComponent);
exports.CharacterSkillTriggerComponent = CharacterSkillTriggerComponent;
//# sourceMappingURL=CharacterSkillTriggerComponent.js.map
