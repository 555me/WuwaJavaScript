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
            super(...arguments), this.Hte = void 0, this.oRe = void 0, this.cBe = void 0, this.rSm = void 0, this
                .YIm = void 0, this.tTu = (e, t) => {
                    this.YIm || (this.YIm = new Map);
                    let i = void 0;
                    if (this.YIm.has(e)) i = this.YIm.get(e);
                    else {
                        var s = this.cBe?.GetSkill(e)
                            ?.GetLoadedMontages();
                        if (!s) return void this.YIm.set(e, void 0);
                        i = new Set;
                        for (const r of s) {
                            var h = r.Notifies,
                                a = h.Num();
                            for (let e = 0; e < a; e++) {
                                var n = h.Get(e);
                                n.NotifyStateClass?.IsValid() && n.NotifyStateClass.IsA(UE
                                    .TsAnimNotifyStateHideMesh_C.StaticClass()) && (n = n.NotifyStateClass
                                    .ChildMeshName) && i.add(n)
                            }
                        }
                        if (!(0 < i.size)) return void this.YIm.set(e, void 0);
                        this.YIm.set(e, i)
                    }
                    i && 0 < i.size && this.zIm(i, !1)
                }, this.bJe = (e, t) => {
                    t = this.YIm?.get(t);
                    t && 0 < t.size && this.zIm(t, !0)
                }
        }
        OnStart() {
            var e = this.SpecialSkillComponent.Entity;
            this.Hte = e.GetComponent(3), this.cBe = e.GetComponent(44), this.Hte?.IsRoleAndCtrlByMe &&
                SpecialSkillJiabeilina.nSm && (this.YIm = new Map, this.oSm(), EventSystem_1.EventSystem
                    .AddWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu), EventSystem_1
                    .EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd, this.bJe))
        }
        OnEnd() {
            this.rSm?.clear();
            var e = this.SpecialSkillComponent.Entity;
            EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this
                .tTu) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                    .CharBeforeSkillWithTarget, this.tTu), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1
                    .EEventName.OnSkillEnd, this.bJe) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1
                    .EEventName.OnSkillEnd, this.bJe)
        }
        OnActivate() {
            var e = this.SpecialSkillComponent.Entity;
            this.oRe = e.GetComponent(191), this.rSm && this.oRe?.SetNoUpdateMeshes(this.rSm)
        }
        oSm() {
            if (this.Hte) {
                var t = ["OtherCase1", "OtherCase2", "OtherCase3", "OtherCase4", "OtherCase5", "OtherCase6",
                        "OtherCase9", "OtherCase10"
                    ],
                    i = (this.rSm || (this.rSm = new Set), this.Hte.Actor.K2_GetComponentsByClass(UE
                        .SkeletalMeshComponent.StaticClass()));
                for (let e = 0; e < i.Num(); e++) {
                    var s = i.Get(e),
                        h = s.GetName();
                    t.includes(h) && (s.AnimClass ? this.rSm.add(s) : s.bNoSkeletonUpdate = !0)
                }
            }
        }
        zIm(i, s) {
            if (this.Hte && this.rSm) {
                var h = this.Hte.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                let t = !1;
                for (let e = 0; e < h.Num(); e++) {
                    var a = h.Get(e),
                        n = a.GetName();
                    i.has(n) && (s && !this.rSm.has(a) ? (this.rSm.add(a), t = !0) : !s && this.rSm.has(a) && (this
                        .rSm.delete(a), t = !0))
                }
                t && this.oRe?.SetNoUpdateMeshes(this.rSm)
            }
        }
        static SetOptimizeEnable(e) {
            SpecialSkillJiabeilina.nSm = e
        }
    }(exports.SpecialSkillJiabeilina = SpecialSkillJiabeilina)
    .nSm = !0;
//# sourceMappingURL=SpecialSkillJiabeilina.js.map
