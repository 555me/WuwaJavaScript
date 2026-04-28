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
        super(...arguments), this.f$o = void 0, this.RrC = void 0, this.brC = void 0, this.U1C = [], this.x1C = (e, t) => {
            this.$rC(t) && (e ? this.B1C(t, !0) : this.vag(t))
        }
    }
    OnExecute() {}
    InitParameters(e) {
        e = e.ExtraEffectParameters;
        e && (this.U1C = e[0]?.split("#")?.map(e => Number(e)) ?? [])
    }
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this.InstigatorEntity, this.RrC = this.OwnerEntity?.GetComponent(241), this.brC = this.f$o?.Entity?.GetComponent(241), this.brC && this.RrC && this.k1C(this.brC), EventSystem_1.EventSystem.AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.x1C)) : CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this.BuffId])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.x1C)
    }
    k1C(e) {
        var t = this.RrC;
        if (t) {
            var i = new Set;
            for (const a of e.GetAllCurrentCueRef()) i.add(a.CueConfig.Id);
            var s = new Set;
            for (const n of t.GetAllCurrentCueRef()) s.add(n.CueConfig.Id);
            for (const h of i) this.$rC(h) && (s.has(h) ? this.PrC(h) : this.B1C(h, !0));
            for (const r of s) i.has(r) && this.$rC(r) || this.vag(r)
        }
    }
    B1C(e, t) {
        this.RrC?.AddCue(e), t && this.PrC(e)
    }
    vag(e) {
        this.RrC?.RemoveCue(e)
    }
    PrC(e) {
        var t;
        this.RrC && this.brC && (t = this.RrC.GetCueByCueId(e), e = this.brC.GetCueByCueId(e), t instanceof GameplayCueMagnitude_1.GameplayCueMagnitude) && e instanceof GameplayCueMagnitude_1.GameplayCueMagnitude && t.SyncMagnitude(e)
    }
    $rC(e) {
        return 0 !== this.U1C.length && this.U1C.includes(e)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map