"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConvertShieldAttribute = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    AbilityUtils_1 = require("../AbilityUtils"),
    BaseBuffComponent_1 = require("../BaseBuffComponent"),
    CharacterAttributeTypes_1 = require("../CharacterAttributeTypes"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class ConvertShieldAttribute extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.UXo = void 0, this.AXo = 0, this.ine = CharacterAttributeTypes_1.EAttributeId
            .Proto_EAttributeType_None, this.PXo = 0, this.xXo = 0, this.wXo = 0, this.BXo = 0, this.bXo = 0,
            this.ijg = new Map, this.rjg = new Map, this.u$e = (t, e) => {
                this.qXo(t), this.GXo(t)
            }, this.yvi = () => {
                var t = Array.from(this.rjg.keys())
                    .map(t => t.Id);
                for (const r of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !0)) {
                    var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(r)
                        ?.Entity;
                    e && this.ojg(e)
                }
                for (const h of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !1)) {
                    var i, s = ModelManager_1.ModelManager.CharacterModel?.GetHandle(h)
                        ?.Entity;
                    s && ((i = this.rjg.get(s)) && EventSystem_1.EventSystem.RemoveWithTarget(s, EventDefine_1
                        .EEventName.CharShieldChange, i), this.qXo(s), this.rjg.delete(s))
                }
            }
    }
    InitParameters(t) {
        var e = t.ExtraEffectParameters;
        this.UXo = Number(e[0]), this.AXo = Number(e[1]), this.ine = Number(e[2]), this.PXo = Number(e[3]), this
            .xXo = Number(e[4]), this.wXo = Number(e[5]), this.BXo = AbilityUtils_1.AbilityUtils.GetLevelValue(t
                .ExtraEffectGrowParameters1, this.Level, 0), this.bXo = AbilityUtils_1.AbilityUtils
            .GetLevelValue(t.ExtraEffectGrowParameters2, this.Level, 0)
    }
    OnExecute() {}
    OnCreated() {
        var t = this.ExactOwnerEntity.CheckGetComponent(226);
        for (const e of t?.GetTargetComponents(82) ?? []) this.ojg(e.Entity);
        t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam,
            this.yvi)
    }
    ojg(e) {
        var t = t => {
            this.u$e(e, t)
        };
        EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharShieldChange, t), this.rjg.set(
            e, t), this.GXo(e)
    }
    GXo(i) {
        var s = this.UXo ? this.InstigatorEntity?.Entity : i;
        if (s) {
            var s = s.CheckGetComponent(82),
                r = i?.CheckGetComponent(186),
                s = s?.GetShieldValue(this.AXo) ?? 0;
            let t = s >= this.xXo,
                e = s;
            0 < this.wXo && (e = Math.min(e, this.wXo));
            var h, s = (e = 0 < this.PXo && (h = r?.GetCurrentValue(this.PXo) ?? 0, t = s >= h * this.xXo *
                    CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, 0 < this.wXo) ? Math.min(s, h * this
                    .wXo * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND) : e) * this.bXo *
                CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + this.BXo;
            t && 0 !== s && (h = r?.AddModifier(this.ine ?? 0, {
                Type: 0,
                Value1: s
            }) ?? 0, this.ijg.set(i, h))
        }
    }
    qXo(t) {
        var e = this.ijg.get(t);
        e && t && (t.CheckGetComponent(186)
            ?.RemoveModifier(this.ine ?? 0, e), this.ijg.delete(t))
    }
    OnRemoved() {
        var t = this.ExactOwnerEntity.CheckGetComponent(226);
        for (const h of t?.GetTargetComponents(82) ?? []) {
            var e = h.Entity,
                i = this.rjg.get(e);
            i && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharShieldChange, i),
                this.qXo(e), this.rjg.delete(e)
        }
        if (0 < this.rjg.size) {
            CombatLog_1.CombatLog.Error("Buff", t?.Entity, "额外效果ConvertShieldAttribute有遗留的监听未释放");
            for (var [s, r] of this.rjg) r && EventSystem_1.EventSystem.RemoveWithTarget(s, EventDefine_1
                .EEventName.CharShieldChange, r)
        }
        this.rjg.clear(), this.ijg.clear(), t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnUpdateSceneTeam, this.yvi)
    }
}
exports.ConvertShieldAttribute = ConvertShieldAttribute;
//# sourceMappingURL=ExtraEffectShieldToAttribute.js.map
