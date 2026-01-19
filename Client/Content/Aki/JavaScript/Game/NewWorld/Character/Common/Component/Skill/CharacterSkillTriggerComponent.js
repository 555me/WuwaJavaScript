"use strict";
var __decorate = this && this.__decorate || function(t, e, r, i) {
    var o, n = arguments.length,
        s = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, r, i);
    else
        for (var l = t.length - 1; 0 <= l; l--)(o = t[l]) && (s = (n < 3 ? o(s) : 3 < n ? o(e, r, s) : o(e, r)) || s);
    return 3 < n && s && Object.defineProperty(e, r, s), s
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
        return this.cBe = this.Entity.CheckGetComponent(40), this.dHs = this.Entity.CheckGetComponent(28), !0
    }
    OnStart() {
        return !0
    }
    OnActivate() {
        for (const e of this.cBe.GetAllSkillId()) {
            var t = this.cBe.GetSkillInfo(e);
            this.pVs(e, t)
        }
        return !0
    }
    OnEnd() {
        return !0
    }
    pVs(o, e) {
        if (e)
            for (let t = 0; t < e.SkillTriggers.Num(); t++) {
                const n = e.SkillTriggers.Get(t);
                if (n.TriggerType in TriggerType_1.ETriggerEvent) {
                    var r, i = [];
                    if (n.TriggerPreset)
                        for (let t = 0; t < n.TriggerPreset.Num(); t++) i.push(n.TriggerPreset.Get(t));
                    TriggerType_1.ETriggerEvent[n.TriggerType] === TriggerType_1.ETriggerEvent.GlobalDamageTrigger ? CombatLog_1.CombatLog.Error("Skill", this.Entity, "禁止白名单之外的技能使用全局伤害监听", ["skillId", o]) : (r = this.dHs.AddTrigger({
                        Type: n.TriggerType,
                        Preset: i,
                        Params: n.TriggerParams || "{}",
                        Formula: n.TriggerFormula || "TRUE"
                    }, (t, e) => {
                        var r = n.TriggerTarget,
                            r = r ? e?.[r] : void 0,
                            i = n.TriggerTargetSocket,
                            e = i ? e?.[i] : void 0;
                        void 0 === r || r instanceof Entity_1.Entity ? this.cBe.BeginSkill(o, {
                            Reason: "技能触发器触发",
                            Target: r,
                            SocketName: e
                        }) : CombatLog_1.CombatLog.Error("Skill", this.Entity, "技能触发器配的技能目标不正确或不存在")
                    }), this.dHs.SetTriggerActive(r, !0))
                } else CombatLog_1.CombatLog.Error("Skill", this.Entity, "技能触发器类型不合法", ["技能Id", o], ["触发器类型", n.TriggerType])
            }
    }
    AddSkillTriggerDebug(t, e) {
        this.pVs(t, e)
    }
};
CharacterSkillTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(219)], CharacterSkillTriggerComponent), exports.CharacterSkillTriggerComponent = CharacterSkillTriggerComponent;
//# sourceMappingURL=CharacterSkillTriggerComponent.js.map