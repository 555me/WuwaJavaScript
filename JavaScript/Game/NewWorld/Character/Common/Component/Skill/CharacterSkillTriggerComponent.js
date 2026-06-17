"use strict";
var __decorate = this && this.__decorate || function (e, t, r, i) {
    var o, n = arguments.length,
        s = n < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, i);
    else
        for (var g = e.length - 1; 0 <= g; g--)(o = e[g]) && (s = (n < 3 ? o(s) : 3 < n ? o(t, r, s) : o(t, r)) ||
            s);
    return 3 < n && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSkillTriggerComponent = void 0;
const Entity_1 = require("../../../../../../Core/Entity/Entity"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    TriggerType_1 = require("../Abilities/Trigger/TriggerType");
let CharacterSkillTriggerComponent = class CharacterSkillTriggerComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.cBe = void 0, this.dHs = void 0
    }
    OnInit() {
        return this.cBe = this.Entity.CheckGetComponent(44), this.dHs = this.Entity.CheckGetComponent(30), !0
    }
    OnStart() {
        return !0
    }
    OnActivate() {
        for (const t of this.cBe.GetAllSkillId()) {
            var e = this.cBe.GetSkillInfo(t);
            this.pVs(t, e)
        }
        return !0
    }
    OnEnd() {
        return !0
    }
    pVs(o, t) {
        if (t)
            for (let e = 0; e < t.SkillTriggers.Num(); e++) {
                const n = t.SkillTriggers.Get(e);
                if (n.TriggerType in TriggerType_1.ETriggerEvent) {
                    var r, i = [];
                    if (n.TriggerPreset)
                        for (let e = 0; e < n.TriggerPreset.Num(); e++) i.push(n.TriggerPreset.Get(e));
                    TriggerType_1.ETriggerEvent[n.TriggerType] === TriggerType_1.ETriggerEvent
                        .GlobalDamageTrigger ? CombatLog_1.CombatLog.Error("Skill", this.Entity,
                            "禁止白名单之外的技能使用全局伤害监听", ["skillId", o]) : (r = this.dHs.AddTrigger({
                            Type: n.TriggerType,
                            Preset: i,
                            Params: n.TriggerParams || "{}",
                            Formula: n.TriggerFormula || "TRUE",
                            ExecuteType: TriggerType_1.EExecuteType.Default
                        }, (e, t) => {
                            var r = n.TriggerTarget,
                                r = r ? t?.[r] : void 0,
                                i = n.TriggerTargetSocket,
                                t = i ? t?.[i] : void 0;
                            void 0 === r || r instanceof Entity_1.Entity ? this.cBe.BeginSkill(o, {
                                Reason: "技能触发器触发",
                                Target: r,
                                SocketName: t
                            }) : CombatLog_1.CombatLog.Error("Skill", this.Entity,
                                "技能触发器配的技能目标不正确或不存在")
                        }), this.dHs.SetTriggerActive(r, !0))
                } else CombatLog_1.CombatLog.Error("Skill", this.Entity, "技能触发器类型不合法", ["技能Id", o], ["触发器类型", n
                    .TriggerType
                ])
            }
    }
    AddSkillTriggerDebug(e, t) {
        this.pVs(e, t)
    }
};
CharacterSkillTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(225)],
    CharacterSkillTriggerComponent), exports.CharacterSkillTriggerComponent = CharacterSkillTriggerComponent;
//# sourceMappingURL=CharacterSkillTriggerComponent.js.map
