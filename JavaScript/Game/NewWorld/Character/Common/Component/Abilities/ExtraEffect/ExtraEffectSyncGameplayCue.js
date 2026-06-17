"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SyncGameplayCue = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    GameplayCueMagnitude_1 = require("../GameplayCueSFX/GameplayCueMagnitude"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class SyncGameplayCue extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.f$o = void 0, this.koC = void 0, this.qoC = void 0, this.H_C = [], this.j_C =
            (e, t) => {
                this.tnC(t) && (e ? this.$_C(t, !0) : this.vag(t))
            }
    }
    OnExecute() {}
    InitParameters(e) {
        e = e.ExtraEffectParameters;
        e && (this.H_C = e[0]?.split("#")
            ?.map(e => Number(e)) ?? [])
    }
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this
                .InstigatorEntity, this.koC = this.OwnerEntity?.GetComponent(242), this.qoC = this.f$o?.Entity
                ?.GetComponent(242), this.qoC && this.koC && this.W_C(this.qoC), EventSystem_1.EventSystem
                .AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.j_C)) :
            CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this
                .BuffId
            ])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName
            .CharGameplayCueChanged, this.j_C)
    }
    W_C(e) {
        var t = this.koC;
        if (t) {
            var i = new Set;
            for (const a of e.GetAllCurrentCueRef()) i.add(a.CueConfig.Id);
            var s = new Set;
            for (const n of t.GetAllCurrentCueRef()) s.add(n.CueConfig.Id);
            for (const h of i) this.tnC(h) && (s.has(h) ? this.FoC(h) : this.$_C(h, !0));
            for (const r of s) i.has(r) && this.tnC(r) || this.vag(r)
        }
    }
    $_C(e, t) {
        this.koC?.AddCue(e), t && this.FoC(e)
    }
    vag(e) {
        this.koC?.RemoveCue(e)
    }
    FoC(e) {
        var t;
        this.koC && this.qoC && (t = this.koC.GetCueByCueId(e), e = this.qoC.GetCueByCueId(e),
                t instanceof GameplayCueMagnitude_1.GameplayCueMagnitude) && e instanceof GameplayCueMagnitude_1
            .GameplayCueMagnitude && t.SyncMagnitude(e)
    }
    tnC(e) {
        return 0 !== this.H_C.length && this.H_C.includes(e)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map
