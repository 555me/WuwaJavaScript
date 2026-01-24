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
        super(...arguments), this.f$o = void 0, this.o5g = void 0, this.n5g = void 0, this.s5g = [], this.Mvm = (t, e) => {
            this.a5g(e) && (t ? this.h5g(e) : this.o5g?.RemoveCue(e))
        }
    }
    OnExecute() {}
    InitParameters(t) {
        t = t.ExtraEffectParameters;
        t && (this.s5g = t[0]?.split("#")?.map(t => Number(t)) ?? [])
    }
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this.InstigatorEntity, this.o5g = this.OwnerEntity?.GetComponent(237), this.n5g = this.f$o?.Entity?.GetComponent(237), this.n5g && this.o5g && this.l5g(this.n5g), EventSystem_1.EventSystem.AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.Mvm)) : CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this.BuffId])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.Mvm)
    }
    l5g(t) {
        var e = this.o5g;
        if (e) {
            var i = new Set;
            for (const n of t.GetAllCurrentCueRef()) i.add(n.CueConfig.Id);
            var s = new Set;
            for (const a of e.GetAllCurrentCueRef()) s.add(a.CueConfig.Id);
            for (const h of i) this.a5g(h) && (s.has(h) ? this._5g(h) : this.h5g(h));
            for (const r of s) !this.a5g(r) || i.has(r) || e.RemoveCue(r)
        }
    }
    h5g(t) {
        this.o5g?.AddCue(t), this._5g(t)
    }
    _5g(t) {
        var e;
        this.o5g && this.n5g && (e = this.o5g.GetCueByCueId(t), t = this.n5g.GetCueByCueId(t), e instanceof GameplayCueMagnitude_1.GameplayCueMagnitude) && t instanceof GameplayCueMagnitude_1.GameplayCueMagnitude && e.SyncMagnitude(t)
    }
    a5g(t) {
        return 0 !== this.s5g.length && !!(t = this.n5g?.GetCueByCueId(t)) && this.s5g.includes(t.CueConfig.CueType)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map