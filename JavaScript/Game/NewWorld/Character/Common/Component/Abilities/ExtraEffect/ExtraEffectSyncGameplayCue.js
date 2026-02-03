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
        super(...arguments), this.f$o = void 0, this.Rjg = void 0, this.bjg = void 0, this.s$g = [], this.a$g = (e, t) => {
            this.Wjg(t) && (e ? this.h$g(t, !0) : this.Sag(t))
        }
    }
    OnExecute() {}
    InitParameters(e) {
        e = e.ExtraEffectParameters;
        e && (this.s$g = e[0]?.split("#")?.map(e => Number(e)) ?? [])
    }
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this.InstigatorEntity, this.Rjg = this.OwnerEntity?.GetComponent(238), this.bjg = this.f$o?.Entity?.GetComponent(238), this.bjg && this.Rjg && this.l$g(this.bjg), EventSystem_1.EventSystem.AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.a$g)) : CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this.BuffId])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.a$g)
    }
    l$g(e) {
        var t = this.Rjg;
        if (t) {
            var i = new Set;
            for (const a of e.GetAllCurrentCueRef()) i.add(a.CueConfig.Id);
            var s = new Set;
            for (const n of t.GetAllCurrentCueRef()) s.add(n.CueConfig.Id);
            for (const h of i) this.Wjg(h) && (s.has(h) ? this.Pjg(h) : this.h$g(h, !0));
            for (const r of s) i.has(r) && this.Wjg(r) || this.Sag(r)
        }
    }
    h$g(e, t) {
        this.Rjg?.AddCue(e), t && this.Pjg(e)
    }
    Sag(e) {
        this.Rjg?.RemoveCue(e)
    }
    Pjg(e) {
        var t;
        this.Rjg && this.bjg && (t = this.Rjg.GetCueByCueId(e), e = this.bjg.GetCueByCueId(e), t instanceof GameplayCueMagnitude_1.GameplayCueMagnitude) && e instanceof GameplayCueMagnitude_1.GameplayCueMagnitude && t.SyncMagnitude(e)
    }
    Wjg(e) {
        return 0 !== this.s$g.length && this.s$g.includes(e)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map