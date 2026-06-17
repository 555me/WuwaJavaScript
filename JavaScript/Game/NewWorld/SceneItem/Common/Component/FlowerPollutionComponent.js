"use strict";
var FlowerPollutionComponent_1, __decorate = this && this.__decorate || function (t, o, e, i) {
    var n, r = arguments.length,
        l = r < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, e) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(t, o, e, i);
    else
        for (var s = t.length - 1; 0 <= s; s--)(n = t[s]) && (l = (r < 3 ? n(l) : 3 < r ? n(o, e, l) : n(o, e)) ||
            l);
    return 3 < r && l && Object.defineProperty(o, e, l), l
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowerPollutionComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    IUtil_1 = require("../../../../../UniverseEditor/Interface/IUtil"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RenderDataManager_1 = require("../../../../Render/Data/RenderDataManager"),
    WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask"),
    TaskGraph_1 = require("../../../../World/Task/TaskGraph"),
    pollutionCenterSizeName = FNameUtil_1.FNameUtil.GetDynamicFName("PollutionCenterSize");
class TsKuroLevelPlayPointLight {
    constructor(t, o, e) {
        this.Radius = t, this.IsLit = o, this.Position = Vector_1.Vector.Create(), this.Position.FromUeVector(e)
    }
    Equals(t) {
        return this.Radius === t.Radius && this.IsLit === t.IsLit && this.Position.Equals(t.Position, MathCommon_1
            .MathCommon.ThreshPointOnPlane)
    }
    ToUe() {
        return new UE.KuroLevelPlayPointLight(this.Radius, this.IsLit, this.Position.ToUeVector())
    }
}
let FlowerPollutionComponent = FlowerPollutionComponent_1 = class FlowerPollutionComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.uYC = void 0, this.cYC = void 0, this.dYC = void 0, this.mYC = [], this
                .gYC = [], this.fYC = void 0, this.CYC = void 0, this.pYC = [], this.vYC = void 0, this.u1t =
                void 0, this.n$t = void 0, this.yYC = void 0, this.SYC = "", this.MYC = void 0, this.EYC = void 0,
                this.IYC = !1, this.OnEnterPollutionRangeActions = [], this.OnLeavePollutionRangeActions = [], this
                .Hdp = !1, this.TYC = (o, e) => {
                    var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)
                        ?.Entity?.CheckGetComponent(0)
                        ?.GetBaseInfo(),
                        i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(o),
                        n = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(e),
                        r = this.u1t?.GetCreatureDataId();
                    if (i && n && r && t) {
                        for (const s of this.gYC)
                            if ((0, IUtil_1.isMatchCategory)(t.Category, s.Match)) {
                                var l = Protocol_1.Aki.Protocol.a$C.create();
                                l._XC = i, l.TVn = n, l.d$C = r, l.c$C = s.SwitchToTargetState, Net_1.Net.Call(
                                    28686, l, t => {
                                        t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() &&
                                            Log_1.Log.Error("Level", 72,
                                                "[FlowerPollutionComponent]: OnLightUpPointLight: Failed", [
                                                    "ErrorCode", t?.Q4n
                                                ], ["EntityId", this.Entity.Id], ["SourcePbDataId", o], [
                                                    "TargetPbDataId", e
                                                ])
                                    });
                                break
                            } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 72,
                            "[FlowerPollutionComponent]: OnLightUpPointLight", ["PbDataId", this.u1t
                                ?.GetPbDataId()
                            ], ["SourcePbDataId", o], ["TargetPbDataId", e])
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                        "[FlowerPollutionComponent]: OnLightUpPointLight: 实体信息缺失", ["EntityId", this.Entity.Id],
                        ["SourcePbDataId", o], ["TargetPbDataId", e])
                }, this.RYC = (t, o) => {
                    var e;
                    this.u1t && ((e = Protocol_1.Aki.Protocol.l$C.create())
                        .d$C = this.u1t.GetCreatureDataId(), e.eKn = t, e.kWC = !o, this.dYC?.has(t) ? this.dYC
                        ?.set(t, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                            "[FlowerPollutionComponent]: OnSplinePollutionStateChanged: SplinePbDataId not found",
                            ["PbDataId", this.u1t.GetPbDataId()], ["SplinePbDataId", t], ["IsRemovePollution", !
                                o
                            ]), Net_1.Net.Send(28938, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Level",
                        72, "[FlowerPollutionComponent]: OnSplinePollutionStateChanged", ["PbDataId", this.u1t
                            .GetPbDataId()
                        ], ["SplinePbDataId", t], ["IsRemovePollution", !o])
                }
        }
        OnInitData(t) {
            this.u1t = this.Entity.CheckGetComponent(0);
            var o = this.u1t?.GetPbEntityInitData()
                ?.ComponentsData;
            return !!o && !!(o = (0, IComponent_1.getComponent)(o, "FlowerPollutionComponent")) && (this.mYC = [...o
                    .PointLightConfig.PointLightEntityIds
                ], this.gYC = [...o.PointLightConfig.PointLightConfig], this.pYC = [...o.ObstacleEntityIds],
                this.OnEnterPollutionRangeActions = o.OnEnterPollutionRangeActions ? [...o
                    .OnEnterPollutionRangeActions
                ] : [], this.OnLeavePollutionRangeActions = o.OnLeavePollutionRangeActions ? [...o
                    .OnLeavePollutionRangeActions
                ] : [], this.dYC = new Map(o.SplineConfigs.SplineEntityIds.map(t => [t, !0])), this.SYC = o
                .BakeData, this.uYC = new CustomPromise_1.CustomPromise, this.cYC = new CustomPromise_1
                .CustomPromise, this.IYC = !1, this.LYC()
                .Run(), !0)
        }
        OnStart() {
            return this.n$t = this.Entity.CheckGetComponent(1), this.vYC = new Set, this.fYC = new Map, this.CYC =
                UE.NewMap(UE.BuiltinInt, UE.KuroLevelPlayPointLight), this.u1t?.UnpollutedSplinePbDataIds && this
                .dYC && this.u1t.UnpollutedSplinePbDataIds.forEach(t => {
                    this.dYC?.set(t, !1)
                }), WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("FlowerPollutionComponent: " + this.Entity
                    .Id, this.mYC, t => {
                        this.uYC?.SetResult(t)
                    }), this.cYC?.SetResult(!0), !0
        }
        OnEnd() {
            return this.uYC?.SetResult(void 0), this.uYC = void 0, this.vYC?.clear(), this.vYC = void 0, this.fYC
                ?.clear(), this.fYC = void 0, this.CYC?.Empty(), this.CYC = void 0, this.dYC?.clear(), this.dYC =
                void 0, this.n$t = void 0, this.MYC = void 0, ControllerHolder_1.ControllerHolder
                .LevelGamePlayController.UnregisterFollowerPollution(this), !0
        }
        jdp() {
            var t;
            Global_1.Global.BaseCharacter && this.u1t && (t = this.Hdp, this.Hdp = this.EYC.IsPositionPolluted(this
                    .EYC.MaxFlowerRadius, Global_1.Global.BaseCharacter.D_K2_GetActorLocation()), this.Hdp !==
                t) && ((t = Protocol_1.Aki.Protocol.Zsp.create())
                .d$C = this.u1t.GetCreatureDataId(), t.rap = this.Hdp ? Protocol_1.Aki.Protocol.sap
                .Proto_EnterAction : Protocol_1.Aki.Protocol.sap.Proto_ExitAction, Net_1.Net.Call(24358, t,
                t => {
                    t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrStateIsRunning && t?.Q4n !== Protocol_1
                        .Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                            "[FlowerPollutionComponent]: CheckPlayerInPollutionRange: Failed", ["ErrorCode",
                                t?.Q4n
                            ], ["EntityId", this.Entity.Id])
                }))
        }
        UpdateFlowerPollution(t) {
            if (this.IYC && this.Active)
                if (this.EYC?.IsValid()) {
                    let t = !1;
                    for (const l of this.pYC) ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l)
                        ?.IsInit ? this.vYC && !this.vYC.has(l) && (this.vYC.add(l), t = !0) : t ||= !!this.vYC
                        ?.delete(l);
                    if (t) {
                        var o = UE.NewArray(UE.BuiltinInt);
                        if (this.vYC)
                            for (const s of this.vYC.values()) o.Add(s);
                        this.EYC.ObstaclePbDataIds = o
                    }
                    if (this.fYC) {
                        let o = !1;
                        for (const a of this.mYC) {
                            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a);
                            if (e?.Valid && e?.Entity?.Valid) {
                                var i = e?.Entity?.CheckGetComponent(147);
                                if (i) {
                                    var n = e?.Entity?.CheckGetComponent(1);
                                    if (n) {
                                        e = e?.Entity?.GetComponent(93);
                                        if (e) {
                                            let t = 200;
                                            var r = e.GetShapeConfig();
                                            if (r) {
                                                switch (r.Type) {
                                                    case "Cylinder":
                                                    case "Sphere":
                                                        t = r.Radius;
                                                        break;
                                                    default:
                                                        Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                                                            "[FlowerPollutionComponent]: ShapeConfig 没支持", [
                                                                "PbDataId", a
                                                            ], ["ShapeType", r.Type]);
                                                        continue
                                                }
                                                e = new TsKuroLevelPlayPointLight(t, 2 === i.State, n
                                                    .ActorLocationProxy);
                                                this.fYC.has(a) && this.fYC.get(a)
                                                    ?.Equals(e) || (this.fYC.set(a, e), o = !0, this.CYC?.Set(a, e
                                                        .ToUe()))
                                            }
                                        }
                                    }
                                }
                            } else this.fYC.delete(a) && (o = !0, this.CYC?.Remove(a))
                        }
                        o && this.CYC && (this.EYC.PointLights = this.CYC)
                    }
                    this.EYC.Update(), this.jdp()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                    "[FlowerPollutionComponent]: Component is not valid", ["EntityId", this.Entity.Id])
        }
        async bYC(t, e) {
            const i = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, o) => {
                t?.IsValid() ? i.SetResult(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                    "[FlowerPollutionComponent]: LoadResource failed", ["EntityId", this.Entity.Id],
                    ["Path", o], ["Type", e]), i.SetResult(void 0))
            }), await i.Promise
        }
        LYC() {
            var t = new Map([
                    [FlowerPollutionComponent_1.wYC, {
                        Run: async () => {
                            var t = await this.bYC(this.SYC, UE
                                .KuroLevelPlayCircularPackingAlongSplinePrimaryDataAsset);
                            if (!t?.IsValid()) throw new Error(this.u1t?.GetPbDataId() +
                                " LoadCircularPackingAlongSplinePrimaryDataAsset failed");
                            this.MYC = t
                        }
                    }],
                    [FlowerPollutionComponent_1.uYC, {
                        Run: async () => {
                            await this.uYC?.Promise
                        }
                    }],
                    [FlowerPollutionComponent_1.cYC, {
                        Run: async () => {
                            await this.cYC?.Promise
                        }
                    }],
                    [FlowerPollutionComponent_1.PYC, {
                        Run: async () => {
                            if (!this.PYC()) throw new Error(this.u1t?.GetPbDataId() +
                                " AddFlowerPollutionComponent failed")
                        }
                    }],
                    [FlowerPollutionComponent_1.IYC, {
                        Run: async () => {
                            this.IYC = !0
                        }
                    }]
                ]),
                o = [
                    [FlowerPollutionComponent_1.wYC, FlowerPollutionComponent_1.PYC],
                    [FlowerPollutionComponent_1.cYC, FlowerPollutionComponent_1.PYC],
                    [FlowerPollutionComponent_1.PYC, FlowerPollutionComponent_1.IYC],
                    [FlowerPollutionComponent_1.uYC, FlowerPollutionComponent_1.IYC]
                ];
            return new TaskGraph_1.TaskGraph(t, o)
        }
        PYC() {
            if (!this.n$t?.Owner?.IsValid() || !this.MYC?.IsValid()) return !1;
            if (this.EYC = this.n$t.Owner.D_AddComponentByClass(UE.KuroLevelPlayFlowerPollutionComponent
                    .StaticClass(), !1, void 0, !0), !this.EYC?.IsValid()) return !1;
            if (this.EYC.CircularPackingAlongSplinePrimaryDataAsset = this.MYC, !this.MYC.RenderTarget?.IsValid())
                return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72,
                    "[FlowerPollutionComponent]: AddFlowerPollutionComponent RenderTarget is not valid", [
                        "EntityId", this.Entity.Id
                    ], ["PbDataId", this.u1t?.GetPbDataId()]), !1;
            var t = UE.GameplayStatics.D_BeginDeferredActorSpawnFromClass(this.n$t.Owner, UE.CircleStampConsumer
                .StaticClass(), this.n$t.ActorTransform, 1, this.n$t.Owner);
            if (!t?.IsValid() || !UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE
                    .KuroRenderingStampConsumer.StaticClass())) return Log_1.Log.CheckError() && Log_1.Log.Error(
                "Level", 72, "[FlowerPollutionComponent]: AddFlowerPollutionComponent Get Consumer failed",
                ["EntityId", this.Entity.Id], ["PbDataId", this.u1t?.GetPbDataId()]), !1;
            ControllerHolder_1.ControllerHolder.LevelGamePlayController.RegisterFollowerPollution(this);
            t.SetRenderTarget(this.MYC.RenderTarget), t.SetRenderTargetSize(this.MYC.RenderTargetSizeX, this.MYC
                    .RenderTargetSizeY), t.SetClearColor(new UE.LinearColor(0, 0, 0, 1)), t
                .SetRenderTargetWorldCenter(this.n$t.ActorLocation), t.SetRenderTargetWorldRadius(this.MYC
                    .RenderTargetWorldRadius), UE.KismetMaterialLibrary.SetVectorParameterValue(this.n$t.Owner,
                    RenderDataManager_1.RenderDataManager.Get()
                    .GetSceneInteractionMaterialParameterCollection(), pollutionCenterSizeName, new UE.LinearColor(
                        this.n$t.ActorLocation.X, this.n$t.ActorLocation.Y, 0, this.MYC.RenderTargetWorldRadius)),
                UE.GameplayStatics.D_FinishSpawningActor(t, this.n$t.ActorTransform), this.yYC = t, this.EYC
                .Consumer = t;
            var o = UE.NewMap(UE.BuiltinInt, UE.BuiltinBool);
            if (this.dYC && 0 < this.dYC.size)
                for (var [e, i] of this.dYC) o.Set(e, i);
            return this.EYC.SplineValues = o, this.n$t.Owner.FinishAddComponent(this.EYC, !1, void 0), this.EYC
                .OnLightUpPointLight.Add(this.TYC), this.EYC.OnSplinePollutionStateChanged.Add(this.RYC), !0
        }
        KPp() {
            this.EYC?.IsValid() && (this.EYC.OnLightUpPointLight.Remove(this.TYC), this.EYC
                .OnSplinePollutionStateChanged.Remove(this.RYC), this.EYC.K2_DestroyComponent(this.EYC), this
                .EYC = void 0), this.yYC?.IsValid() && (ActorSystem_1.ActorSystem.Put(
                `FlowerPollutionComponent_${this.u1t?.GetPbDataId()}_OnEnd`, this.yYC), this.yYC = void 0)
        }
        ClearFlowerPollution() {
            this.KPp();
            var t = RenderDataManager_1.RenderDataManager.Get()
                .GetSceneInteractionMaterialParameterCollection();
            t?.IsValid() && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, t,
                pollutionCenterSizeName, new UE.LinearColor(0, 0, 1, 2e3))
        }
    };
FlowerPollutionComponent.wYC = "LoadCircularPackingAlongSplinePrimaryDataAsset", FlowerPollutionComponent.uYC =
    "WaitEntitiesActivate", FlowerPollutionComponent.PYC = "AddFlowerPollutionComponent", FlowerPollutionComponent.IYC =
    "AsyncTasksDone", FlowerPollutionComponent.cYC = "WaitSelfEntityStart", FlowerPollutionComponent =
    FlowerPollutionComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(358)],
    FlowerPollutionComponent), exports.FlowerPollutionComponent = FlowerPollutionComponent;
//# sourceMappingURL=FlowerPollutionComponent.js.map
