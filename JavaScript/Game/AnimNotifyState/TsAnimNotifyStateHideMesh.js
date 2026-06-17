"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class HideMeshParams {
    constructor(e) {
        this.MeshComp = e, this.Children = new Array, this.HideKey = 0
    }
}
const actorAnsMap = new Map;
class TsAnimNotifyStateHideMesh extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.ChildMeshName = "", this.HideChildren = !0, this.HideChildrenActors = !0, this
            .EndEffect = void 0, this.Hide = !0
    }
    Constructor() {}
    K2_NotifyBegin(e, t, i) {
        var s = e.GetOwner();
        if (!s) return !1;
        let r = void 0;
        if (this.ChildMeshName) {
            var a = s.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
            for (let e = a.Num() - 1; 0 <= e; --e) {
                var o = a.Get(e);
                if (o.GetName() === this.ChildMeshName) {
                    r = o;
                    break
                }
            }
        } else r = e;
        if (!r) return !1;
        let h = actorAnsMap.get(s);
        h || (h = new Map, actorAnsMap.set(s, h));
        var n = h.get(this);
        if (n) return Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "TsAnimNotifyStateHideMesh Error.", [
            "Mesh", e?.GetName()
        ], ["Anim", t?.GetName()]), !1;
        if (n = new HideMeshParams(r), h.set(this, n), s instanceof TsBaseCharacter_1.default ||
            s instanceof TsBaseVehicle_1.default) {
            e = s.GetEntityNoBlueprint()
                ?.GetComponent(49), e = (e ? e.StartForceDisableAnimOptimization(2, !1) : (s
                        .GetEntityNoBlueprint()
                        ?.GetComponent(252))
                    ?.StartForceDisableAnimOptimization(2, !1), s.GetEntityNoBlueprint()
                    ?.GetComponent(240));
            if (e) return n.HideKey = e.SetHideMesh(n.MeshComp, !this.Hide, this.HideChildren, this
                .HideChildrenActors, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6,
                "HideMesh Begin", ["Animation", t?.GetName()], ["Hide", this.Hide], ["HideKey", n
                    .HideKey
                ]), !0
        }
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "HideMesh Begin2", ["Animation", t?.GetName()],
                ["Hide", this.Hide], ["HideKey", n.HideKey]), r.SetVisibility(!this.Hide, this.HideChildren),
            this.HideChildrenActors) {
            if (this.ChildMeshName) {
                var f = r.AttachChildren;
                for (let e = f.Num() - 1; 0 <= e; --e) {
                    var c = f.Get(e)
                        .GetOwner();
                    c.bHidden || n.Children.push(c)
                }
            } else {
                var e = (0, puerts_1.$ref)(void 0),
                    u = (s.GetAllChildActors(e, !0), (0, puerts_1.$unref)(e));
                for (let e = u.Num() - 1; 0 <= e; --e) {
                    var d = u.Get(e);
                    d.bHidden || n.Children.push(d)
                }
            }
            for (const _ of n.Children) _.SetActorHiddenInGame(this.Hide)
        }
        return !0
    }
    K2_NotifyEnd(e, t) {
        e = e.GetOwner();
        if (!e) return !1;
        var i = actorAnsMap.get(e);
        if (!i) return !1;
        var s = i.get(this);
        if (!s) return !1;
        if (i.delete(this), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "HideMesh End", ["Animation", t
                ?.GetName()
            ], ["Hide", this.Hide], ["HideKey", s.HideKey]), e instanceof TsBaseCharacter_1.default ||
            e instanceof TsBaseVehicle_1.default) {
            t = e.GetEntityNoBlueprint()
                ?.GetComponent(49);
            if (t ? t.CancelForceDisableAnimOptimization(2) : (e.GetEntityNoBlueprint()
                    ?.GetComponent(252))
                ?.CancelForceDisableAnimOptimization(2), s.HideKey) {
                t = e.GetEntityNoBlueprint()
                    ?.GetComponent(240);
                if (t) return t.SetHideMesh(s.MeshComp, this.Hide, this.HideChildren, this.HideChildrenActors, s
                    .HideKey), !0
            }
        }
        if (s.MeshComp.SetVisibility(this.Hide, this.HideChildren), this.HideChildrenActors)
            for (const r of s.Children) r.SetActorHiddenInGame(!this.Hide);
        return 0 === i.size && actorAnsMap.delete(e), this.EndEffect && e.GetComponentByClass(UE
                .CharRenderingComponent_C.StaticClass())
            ?.AddMaterialControllerData(this.EndEffect), !0
    }
    GetNotifyName() {
        return "隐藏网格体"
    }
}
exports.default = TsAnimNotifyStateHideMesh;
//# sourceMappingURL=TsAnimNotifyStateHideMesh.js.map
