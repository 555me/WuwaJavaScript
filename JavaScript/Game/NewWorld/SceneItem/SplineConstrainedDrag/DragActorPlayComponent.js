"use strict";
var DragActorPlayComponent_1, __decorate = this && this.__decorate || function (e, t, r, o) {
    var i, n = arguments.length,
        a = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, r, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (a = (n < 3 ? i(a) : 3 < n ? i(t, r, a) : i(t, r)) ||
            a);
    return 3 < n && a && Object.defineProperty(t, r, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DragActorPlayComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    DragPlayEffectVisibilityProvider_1 = require("./DragPlayEffectVisibilityProvider"),
    KuroSplineConstrainedDragFactory_1 = require("./KuroSplineConstrainedDragFactory");
let DragActorPlayComponent = DragActorPlayComponent_1 = class DragActorPlayComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.R0n = void 0, this.M4p = void 0, this.Hi_ = void 0, this
                .Qzp = new Map, this.Yev = new Map, this.zev = void 0, this.Jev = () => (this.zev || (this.zev =
                    LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id)), this.zev), this.Xzp = (e,
                t) => {
                    var r, o, i = this.M4p?.get(e);
                    i ? (o = this.EIe.GetPbDataId(), r = this.EIe.GetCreatureDataId(), o = ModelManager_1
                            .ModelManager.GameSplineModel.LoadAndGetSplineComponent(i.SplineEntityId, o), o =
                            KuroSplineConstrainedDragFactory_1.KuroSplineConstrainedDragFactory.Create({
                                ActorKey: e,
                                ConstraintSpline: o,
                                Actor: t,
                                SequenceProgressController: this.Yzp(e, i),
                                KeyPoints: i.KeyPoints,
                                CreatureDataId: r,
                                MaxPlaySpeed: i.MaxPlaySpeed,
                                Stiffness: i.Stiffness,
                                Damping: i.Damping,
                                DraggableActorEffectDa: i.DraggableActorEffectDa,
                                Condition: i.Condition
                            }), ModelManager_1.ModelManager.SplineConstrainedDragModel
                            .RegisterKuroSplineConstrainedDrag(e, o), ControllerHolder_1.ControllerHolder
                            .SplineConstrainedDragController.OnDraggableRegistered(o)) : Log_1.Log.CheckError() &&
                        Log_1.Log.Error("LevelPlay", 72,
                            "[DragActorPlayComponent] OnRefActorReady: Invalid DraggableActor PathName", [
                                "PathName", e
                            ], ["ActorKeyToConfig", this.M4p])
                }
        }
        static get Dependencies() {
            return [0, 177]
        }
        OnInitData(e) {
            this.EIe = this.Entity.GetComponent(0);
            e = e?.GetParam(DragActorPlayComponent_1)
                ?.[0];
            if (this.R0n = e, !this.R0n) return !1;
            this.M4p = new Map;
            for (const r of this.R0n.Configs) {
                var t = r.DraggableActor.PathName.split(".");
                t.length < CommonDefine_1.PATH_SPLIT_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay",
                    72, "[DragActorPlayComponent] OnInitData: Invalid DraggableActor PathName", ["PathName", r
                        .DraggableActor.PathName
                    ]) : (t = t[1] + "." + t[2], this.M4p.set(t, r))
            }
            e = this.R0n.Configs.map(e => e.DraggableActorEffectDa);
            return ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.PreloadSelectionMaterials(
                this.EIe.GetPbDataId(), e), !0
        }
        OnInit() {
            if (this.Hi_ = this.Entity.GetComponent(177), !this.Hi_) return !1;
            for (const e of this.R0n.Configs) this.Hi_.RegisterCustomRefActor(e.DraggableActor);
            return !0
        }
        OnStart() {
            var e = this.EIe.GetPbDataId(),
                t = this.EIe.GetCreatureDataId(),
                r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .KuroActorSubsystem.StaticClass());
            this.Hi_ && this.Hi_.AddOnRefActorReadyCallback(this.Xzp);
            for (const a of this.R0n.Configs) {
                var o, i, n = a.DraggableActor.PathName.split(".");
                n.length < CommonDefine_1.PATH_SPLIT_LENGTH || (n = n[1] + "." + n[2], (o = r?.GetActor(FNameUtil_1
                    .FNameUtil.GetDynamicFName(n))) && (i = ModelManager_1.ModelManager.GameSplineModel
                    .LoadAndGetSplineComponent(a.SplineEntityId, e), i = KuroSplineConstrainedDragFactory_1
                    .KuroSplineConstrainedDragFactory.Create({
                        ActorKey: n,
                        ConstraintSpline: i,
                        Actor: o,
                        SequenceProgressController: this.Yzp(n, a),
                        KeyPoints: a.KeyPoints,
                        CreatureDataId: t,
                        MaxPlaySpeed: a.MaxPlaySpeed,
                        Stiffness: a.Stiffness,
                        Damping: a.Damping,
                        DraggableActorEffectDa: a.DraggableActorEffectDa,
                        Condition: a.Condition
                    }), ModelManager_1.ModelManager.SplineConstrainedDragModel
                    .RegisterKuroSplineConstrainedDrag(n, i), ControllerHolder_1.ControllerHolder
                    .SplineConstrainedDragController.OnDraggableRegistered(i)))
            }
            return this.Zev(), !0
        }
        OnClear() {
            this.Hi_ && this.Hi_.RemoveOnRefActorReadyCallback(this.Xzp), this.Hi_ = void 0, this.etv();
            for (var [, e] of this.Qzp) e.Destroy();
            return this.Qzp.clear(), this.EIe && ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                .ReleaseSelectionMaterialsByHolder(this.EIe.GetPbDataId()), !(this.zev = void 0)
        }
        Zev() {
            if (this.R0n)
                for (const t of this.R0n.Configs) {
                    const r = t.EffectSplineEntityId ?? 0;
                    if (!(r <= 0) && !this.Yev.has(r)) {
                        const o = new DragPlayEffectVisibilityProvider_1.DragPlayEffectVisibilityProvider(t
                                .Condition, this.Jev),
                            i = {
                                Provider: o
                            };
                        this.Yev.set(r, i);
                        var e = ModelManager_1.ModelManager.LevelGamePlayModel.RegisterPendingGuidePathHandler(r,
                            e => {
                                this.Yev.get(r) && (i.Attached = e, i.CancelPending = void 0, e
                                    .SetExternalVisibilityProvider(o, "RestoreDefault"), o.AttachTo(e))
                            });
                        void 0 !== e && (i.CancelPending = e)
                    }
                }
        }
        etv() {
            for (var [, e] of this.Yev) e.CancelPending && (e.CancelPending(), e.CancelPending = void 0), e
                .Attached && (e.Attached.ClearExternalVisibilityProvider(e.Provider), e.Attached = void 0);
            this.Yev.clear()
        }
        Yzp(e, t) {
            if (this.Hi_) {
                var r = this.Qzp.get(e),
                    r = (r && r.Destroy(), this.Hi_.CreateSequenceProgressController(t.Sequence));
                if (r) return this.Qzp.set(e, r), r
            }
        }
    };
DragActorPlayComponent = DragActorPlayComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(294)],
    DragActorPlayComponent), exports.DragActorPlayComponent = DragActorPlayComponent;
//# sourceMappingURL=DragActorPlayComponent.js.map
