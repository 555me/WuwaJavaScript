"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillJiabeilina = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    SpecialSkillBase_1 = require("./SpecialSkillBase");
class SpecialSkillJiabeilina extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Hte = void 0, this.oRe = void 0, this.cBe = void 0, this.zym = void 0, this.xIm = void 0, this.tTu = (e, t) => {
            this.xIm || (this.xIm = new Map);
            let i = void 0;
            if (this.xIm.has(e)) i = this.xIm.get(e);
            else {
                var s = this.cBe?.GetSkill(e)?.GetLoadedMontages();
                if (!s) return void this.xIm.set(e, void 0);
                i = new Set;
                for (const r of s) {
                    var h = r.Notifies,
                        a = h.Num();
                    for (let e = 0; e < a; e++) {
                        var n = h.Get(e);
                        n.NotifyStateClass?.IsValid() && n.NotifyStateClass.IsA(UE.TsAnimNotifyStateHideMesh_C.StaticClass()) && (n = n.NotifyStateClass.ChildMeshName) && i.add(n)
                    }
                }
                if (!(0 < i.size)) return void this.xIm.set(e, void 0);
                this.xIm.set(e, i)
            }
            i && 0 < i.size && this.BIm(i, !1)
        }, this.bJe = (e, t) => {
            t = this.xIm?.get(t);
            t && 0 < t.size && this.BIm(t, !0)
        }
    }
    OnStart() {
        var e = this.SpecialSkillComponent.Entity;
        this.Hte = e.GetComponent(3), this.cBe = e.GetComponent(40), this.Hte?.IsRoleAndCtrlByMe && SpecialSkillJiabeilina.Zym && (this.xIm = new Map, this.Jym(), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd, this.bJe))
    }
    OnEnd() {
        this.zym?.clear();
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnSkillEnd, this.bJe) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnSkillEnd, this.bJe)
    }
    OnActivate() {
        var e = this.SpecialSkillComponent.Entity;
        this.oRe = e.GetComponent(186), this.zym && this.oRe?.SetNoUpdateMeshes(this.zym)
    }
    Jym() {
        if (this.Hte) {
            var t = ["OtherCase1", "OtherCase2", "OtherCase3", "OtherCase4", "OtherCase5", "OtherCase6", "OtherCase9", "OtherCase10"],
                i = (this.zym || (this.zym = new Set), this.Hte.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()));
            for (let e = 0; e < i.Num(); e++) {
                var s = i.Get(e),
                    h = s.GetName();
                t.includes(h) && (s.AnimClass ? this.zym.add(s) : s.bNoSkeletonUpdate = !0)
            }
        }
    }
    BIm(i, s) {
        if (this.Hte && this.zym) {
            var h = this.Hte.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
            let t = !1;
            for (let e = 0; e < h.Num(); e++) {
                var a = h.Get(e),
                    n = a.GetName();
                i.has(n) && (s && !this.zym.has(a) ? (this.zym.add(a), t = !0) : !s && this.zym.has(a) && (this.zym.delete(a), t = !0))
            }
            t && this.oRe?.SetNoUpdateMeshes(this.zym)
        }
    }
    static SetOptimizeEnable(e) {
        SpecialSkillJiabeilina.Zym = e
    }
}(exports.SpecialSkillJiabeilina = SpecialSkillJiabeilina).Zym = !0;
//# sourceMappingURL=SpecialSkillJiabeilina.js.map