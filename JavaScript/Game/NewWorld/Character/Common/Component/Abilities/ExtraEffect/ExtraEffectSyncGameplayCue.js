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
        super(...arguments), this.f$o = void 0, this.jiC = void 0, this.$iC = void 0, this.BlC = [], this.klC = (e, t) => {
            this.grC(t) && (e ? this.qlC(t, !0) : this.vag(t))
        }
    }
    OnExecute() {}
    InitParameters(e) {
        e = e.ExtraEffectParameters;
        e && (this.BlC = e[0]?.split("#")?.map(e => Number(e)) ?? [])
    }
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this.InstigatorEntity, this.jiC = this.OwnerEntity?.GetComponent(239), this.$iC = this.f$o?.Entity?.GetComponent(239), this.$iC && this.jiC && this.OlC(this.$iC), EventSystem_1.EventSystem.AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.klC)) : CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this.BuffId])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.klC)
    }
    OlC(e) {
        var t = this.jiC;
        if (t) {
            var i = new Set;
            for (const a of e.GetAllCurrentCueRef()) i.add(a.CueConfig.Id);
            var s = new Set;
            for (const n of t.GetAllCurrentCueRef()) s.add(n.CueConfig.Id);
            for (const h of i) this.grC(h) && (s.has(h) ? this.QiC(h) : this.qlC(h, !0));
            for (const r of s) i.has(r) && this.grC(r) || this.vag(r)
        }
    }
    qlC(e, t) {
        this.jiC?.AddCue(e), t && this.QiC(e)
    }
    vag(e) {
        this.jiC?.RemoveCue(e)
    }
    QiC(e) {
        var t;
        this.jiC && this.$iC && (t = this.jiC.GetCueByCueId(e), e = this.$iC.GetCueByCueId(e), t instanceof GameplayCueMagnitude_1.GameplayCueMagnitude) && e instanceof GameplayCueMagnitude_1.GameplayCueMagnitude && t.SyncMagnitude(e)
    }
    grC(e) {
        return 0 !== this.BlC.length && this.BlC.includes(e)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map