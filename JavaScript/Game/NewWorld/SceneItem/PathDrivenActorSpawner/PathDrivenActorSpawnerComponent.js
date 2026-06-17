"use strict";
var PathDrivenActorSpawnerComponent_1, __decorate = this && this.__decorate || function (t, e, i, r) {
    var s, h = arguments.length,
        n = h < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (n = (h < 3 ? s(n) : 3 < h ? s(e, i, n) : s(e, i)) ||
            n);
    return 3 < h && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PathDrivenActorSpawnerComponent = void 0;
const UE = require("ue"),
    cpp_1 = require("cpp"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    PathDrivenActorRuntimeController_1 = require("./PathDrivenActorRuntimeController"),
    PathDrivenTrackRuntimeBuilder_1 = require("./PathDrivenTrackRuntimeBuilder");
let PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent_1 =
    class PathDrivenActorSpawnerComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.mBe = void 0, this.Lo = void 0, this.F8p = void 0, this.m7p = void 0, this
                .O8p = void 0, this.g7p = ResourceSystem_1.ResourceSystem.InvalidId, this.f7p = 0, this.C7p = !1,
                this.ac = 0, this.p7p = !1, this.v7p = void 0, this.y7p = new PathDrivenTrackRuntimeBuilder_1
                .PathDrivenTrackRuntimeBuilder, this.S7p = void 0, this.oFe = () => {
                    this.mBe?.IsInState(2) ? this.M7p() : this.E7p(
                        "[PathDrivenActorSpawnerComponent] StateInactive")
                }
        }
        static get Dependencies() {
            return [0, 147]
        }
        OnInitData(t) {
            t = t.GetParam(PathDrivenActorSpawnerComponent_1)
                ?.[0];
            return this.Lo = t, this.F8p = this.Lo?.SpawnRule, !!this.Lo && !!this.F8p
        }
        OnStart() {
            return this.mBe = this.Entity.GetComponent(147), this.F8p?.Type !== IComponent_1
                .EPathDrivenActorSpawnType.IntervalSplineSpawn ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "PathDrivenActor", 100, "[PathDrivenActorSpawnerComponent] 不支持的生成规则类型", ["PbDataId", this
                        .I7p()
                    ], ["SpawnType", this.F8p?.Type]), !1) : this.F8p.MoveMode.Type !== IComponent_1
                .EPathDrivenActorMoveType.Spline ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                    "[PathDrivenActorSpawnerComponent] 当前仅支持样条运动模式", ["PbDataId", this.I7p()], ["MoveType", this
                        .F8p.MoveMode.Type
                    ]), !1) : (this.m7p = this.T7p(this.F8p.ActorBlueprintPath), !!this.m7p)
        }
        OnActivate() {
            EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                .OnSceneItemStateChange, this.oFe), this.mBe?.IsInState(0) || this.oFe()
        }
        OnTick(t) {
            3 !== this.ac || (t = Math.max(t, 0) * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || this.S7p
                ?.Tick(t)
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.R7p(
                "[PathDrivenActorSpawnerComponent] OnEnd"), this.L7p(), !0
        }
        OnClear() {
            return this.R7p("[PathDrivenActorSpawnerComponent] OnClear"), this.L7p(), this.Lo = void 0, this.F8p =
                void 0, this.m7p = void 0, this.O8p = void 0, !(this.mBe = void 0)
        }
        M7p() {
            this.C7p = !0, 3 === this.ac ? this.w7p() : this.b7p()
        }
        b7p() {
            this.C7p && this.mBe?.IsInState(2) && (this.O8p ? this.v7p?.TrackList.length ? (this.P7p(), this.S7p ?
                this.ouu(3) : (this.C7p = !1, this.ouu(0))) : this.U7p() : (this.ouu(1), this.A7p()))
        }
        U7p() {
            var t, e;
            2 !== this.ac && this.F8p && (this.D7p(), this.ouu(2), t = this.I7p(), e = this.F8p.MoveMode
                .SplineEntityIds, this.x7p(t, e))
        }
        async x7p(t, e) {
            let i;
            try {
                i = await this.y7p.BuildTrackSetAsync(this.Entity.Id, t, e)
            } catch {
                return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                    "[PathDrivenActorSpawnerComponent] 构建轨道时异常", ["PbDataId", t]), void(2 === this.ac && (this
                    .C7p = !1, this.ouu(0)))
            }
            i ? 2 === this.ac && this.Entity?.Valid && this.C7p && this.mBe?.IsInState(2) ? (this.v7p = i, this
            .b7p()) : (i.Release(), 2 === this.ac && this.ouu(0)) : 2 === this.ac && (this.C7p = !1, this.ouu(
                0))
        }
        E7p(t) {
            (this.C7p || 0 !== this.ac || this.v7p || this.S7p) && this.R7p(t)
        }
        R7p(t) {
            this.C7p = !1, this.ouu(0), this.S7p?.ClearAllActors(t), this.S7p = void 0, this.y7p.CancelBuild(), this
                .D7p()
        }
        ouu(t) {
            3 === (this.ac = t) ? this.w7p() : this.B7p()
        }
        D7p() {
            this.v7p?.Release(), this.v7p = void 0
        }
        P7p() {
            !this.S7p && this.O8p && this.F8p && this.v7p?.TrackList.length && (this.S7p =
                new PathDrivenActorRuntimeController_1.PathDrivenActorRuntimeController(this.Entity, this.I7p(),
                    this.O8p, this.F8p, this.v7p.TrackList))
        }
        w7p() {
            var t;
            this.p7p || (t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))
                ?.IsValid() && (cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(t), this.p7p = !0)
        }
        B7p() {
            var t;
            this.p7p && ((t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))
                ?.IsValid() && cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(t), this.p7p = !1)
        }
        T7p(e) {
            if (e) {
                let t = e;
                return t.endsWith("_C") || (t += "_C"), t
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                "[PathDrivenActorSpawnerComponent] ActorBlueprintPath为空", ["PbDataId", this.I7p()])
        }
        A7p() {
            if (!this.O8p && this.m7p && this.g7p === ResourceSystem_1.ResourceSystem.InvalidId) {
                const e = ++this.f7p;
                var t = ResourceSystem_1.ResourceSystem.LoadAsync(this.m7p, UE.Class, t => {
                    e === this.f7p && (this.g7p = ResourceSystem_1.ResourceSystem.InvalidId, this.Entity
                        ?.Valid) && (t?.IsValid() ? UE.KuroStaticLibrary.GetDefaultObject(t)
                        ?.IsA(UE.Actor.StaticClass()) ? (this.O8p = t, this.C7p && this.mBe?.IsInState(
                            2) && this.b7p()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                                "PathDrivenActor", 100,
                                "[PathDrivenActorSpawnerComponent] 异步加载结果不是Actor类", ["PbDataId", this
                                    .I7p()
                                ], ["ActorBlueprintPath", this.F8p?.ActorBlueprintPath]), this.C7p = !1,
                            this.ouu(0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor",
                                100, "[PathDrivenActorSpawnerComponent] Actor类异步加载失败", ["PbDataId", this
                                    .I7p()
                                ], ["ActorBlueprintPath", this.F8p?.ActorBlueprintPath]), this.C7p = !1,
                            this.ouu(0)))
                });
                t === ResourceSystem_1.ResourceSystem.InvalidId ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                        "PathDrivenActor", 100, "[PathDrivenActorSpawnerComponent] Actor类异步加载请求失败", ["PbDataId",
                            this.I7p()
                        ], ["ActorBlueprintPath", this.F8p?.ActorBlueprintPath]), this.C7p = !1, this.ouu(0)) : this
                    .g7p = t
            }
        }
        L7p() {
            this.g7p !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                    .CancelAsyncLoad(this.g7p), this.g7p = ResourceSystem_1.ResourceSystem.InvalidId), this.f7p++,
                this.C7p = !1
        }
        I7p() {
            return this.Entity?.GetComponent(0)
                ?.GetPbDataId()
        }
    };
PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(373)], PathDrivenActorSpawnerComponent), exports.PathDrivenActorSpawnerComponent =
    PathDrivenActorSpawnerComponent;
//# sourceMappingURL=PathDrivenActorSpawnerComponent.js.map
