"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ContinuousEffectController = void 0;
const Info_1 = require("../../Core/Common/Info"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    SkeletalMeshEffectContext_1 = require("./EffectContext/SkeletalMeshEffectContext"),
    EffectSystem_1 = require("./EffectSystem"),
    MAX_WAIT_CONTINUOUS_EFFECT_FRAME = 3;
class ContinuousEffectController {
    constructor() {
        this.zQ1 = new Map, this.JQ1 = new Map, this.ZQ1 = new Set, this.eK1 = new Set
    }
    OnBeforeSpawnEffect(t) {
        var e, s;
        Info_1.Info.IsGameRunning && (e = t.AnsSlotName, FNameUtil_1.FNameUtil.IsNothing(e) ||
            t instanceof SkeletalMeshEffectContext_1.SkeletalMeshEffectContext && ((t = t.SkeletalMeshComp)
                ?.IsValid() ? this.zQ1.has(t) && (s = this.zQ1.get(t))
                ?.has(e) && (s = s.get(e)) && this.JQ1.has(s) && this.JQ1.set(s,
                    MAX_WAIT_CONTINUOUS_EFFECT_FRAME - 1) : t && this.zQ1.delete(t)))
    }
    OnAfterSpawnEffect(t) {
        var e, s;
        Info_1.Info.IsGameRunning && t && (s = t.GetContext()) && (e = s.AnsSlotName, FNameUtil_1.FNameUtil
            .IsNothing(e) || s instanceof SkeletalMeshEffectContext_1.SkeletalMeshEffectContext && (s = s
                .SkeletalMeshComp)
            ?.IsValid() && (this.zQ1.has(s) || this.zQ1.set(s, new Map), this.zQ1.get(s)
                ?.has(e) || EffectSystem_1.EffectSystem.IsValid(t.Id) && this.zQ1.get(s)
                ?.set(e, t.Id)))
    }
    OnStopEffect(t) {
        if (Info_1.Info.IsGameRunning && t) {
            var e = t.GetContext();
            if (e) {
                var s = e.AnsSlotName;
                if (!FNameUtil_1.FNameUtil.IsNothing(s) && !this.JQ1.has(t.Id) &&
                    e instanceof SkeletalMeshEffectContext_1.SkeletalMeshEffectContext) {
                    e = e.SkeletalMeshComp;
                    if (e?.IsValid() && this.zQ1.has(e)) {
                        e = this.zQ1.get(e);
                        if (e?.has(s))
                            if (e.get(s) === t.Id) return this.JQ1.has(t.Id) || this.JQ1.set(t.Id, 0), !0
                    }
                }
            }
        }
        return !1
    }
    OnPostTick(t) {
        for (const s of this.JQ1) {
            var e = s[1];
            ++e > MAX_WAIT_CONTINUOUS_EFFECT_FRAME ? this.ZQ1.add(s[0]) : this.JQ1.set(s[0], e)
        }
        for (const f of this.ZQ1) EffectSystem_1.EffectSystem.StopEffectById(f,
            "[FContinuousEffectController]Wait Time Over", !0);
        this.ZQ1.clear();
        for (const o of this.zQ1.keys()) o.IsValid() || this.eK1.add(o);
        for (const i of this.eK1) this.zQ1.delete(i);
        this.eK1.clear()
    }
    Clear() {
        for (const t of this.JQ1) this.ZQ1.add(t[0]);
        for (const e of this.ZQ1) EffectSystem_1.EffectSystem.StopEffectById(e,
            "[FContinuousEffectController]Clear", !0);
        this.zQ1.clear(), this.JQ1.clear(), this.ZQ1.clear()
    }
}
exports.ContinuousEffectController = ContinuousEffectController;
//# sourceMappingURL=ContinuousEffectController.js.map
