"use strict";
var FlowerPollutionComponent_1, __decorate = this && this.__decorate || function(t, o, e, i) {
    var n, s = arguments.length,
        r = s < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, e) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, o, e, i);
    else
        for (var l = t.length - 1; 0 <= l; l--)(n = t[l]) && (r = (s < 3 ? n(r) : 3 < s ? n(o, e, r) : n(o, e)) || r);
    return 3 < s && r && Object.defineProperty(o, e, r), r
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
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    IUtil_1 = require("../../../../../UniverseEditor/Interface/IUtil"),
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
        return this.Radius === t.Radius && this.IsLit === t.IsLit && this.Position.Equals(t.Position, MathCommon_1.MathCommon.ThreshPointOnPlane)
    }
    ToUe() {
        return new UE.KuroLevelPlayPointLight(this.Radius, this.IsLit, this.Position.ToUeVector())
    }
}
let FlowerPollutionComponent = FlowerPollutionComponent_1 = class FlowerPollutionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this._jC = void 0, this.ujC = void 0, this.cjC = void 0, this.djC = [], this.mjC = [], this.gjC = void 0, this.fjC = void 0, this.CjC = [], this.pjC = void 0, this.u1t = void 0, this.n$t = void 0, this.vjC = void 0, this.yjC = "", this.SjC = void 0, this.MjC = void 0, this.EjC = !1, this.TDe = void 0, this.NC = t => {
            if (this.EjC && this.Active)
                if (this.MjC?.IsValid()) {
                    let t = !1;
                    for (const r of this.CjC) ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r)?.IsInit ? this.pjC && !this.pjC.has(r) && (this.pjC.add(r), t = !0) : t ||= !!this.pjC?.delete(r);
                    if (t) {
                        var o = UE.NewArray(UE.BuiltinInt);
                        if (this.pjC)
                            for (const l of this.pjC.values()) o.Add(l);
                        this.MjC.ObstaclePbDataIds = o
                    }
                    if (this.gjC) {
                        let o = !1;
                        for (const h of this.djC) {
                            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(h),
                                i = e?.Entity?.CheckGetComponent(146);
                            if (i) {
                                var n = e?.Entity?.CheckGetComponent(1);
                                if (n) {
                                    e = e?.Entity?.GetComponent(93);
                                    if (e) {
                                        let t = 200;
                                        var s = e.GetShapeConfig();
                                        if (s) {
                                            switch (s.Type) {
                                                case "Cylinder":
                                                case "Sphere":
                                                    t = s.Radius;
                                                    break;
                                                default:
                                                    Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: ShapeConfig 没支持", ["PbDataId", h], ["ShapeType", s.Type]);
                                                    continue
                                            }
                                            e = new TsKuroLevelPlayPointLight(t, 2 === i.State, n.ActorLocationProxy);
                                            this.gjC.has(h) && this.gjC.get(h)?.Equals(e) || (this.gjC.set(h, e), o = !0, this.fjC?.Set(h, e.ToUe()))
                                        }
                                    }
                                }
                            }
                        }
                        o && this.fjC && (this.MjC.PointLights = this.fjC)
                    }
                    this.MjC.Update()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: Component is not valid", ["EntityId", this.Entity.Id])
        }, this.IjC = (o, e) => {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)?.Entity?.CheckGetComponent(0)?.GetBaseInfo(),
                i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(e),
                n = this.u1t?.GetCreatureDataId();
            if (i && n && t) {
                for (const r of this.mjC)
                    if ((0, IUtil_1.isMatchCategory)(t.Category, r.Match)) {
                        var s = Protocol_1.Aki.Protocol.M6C.create();
                        s.oHC = i, s.b6C = n, s.L6C = r.SwitchToTargetState, Net_1.Net.Call(23743, s, t => {
                            t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight: Failed", ["ErrorCode", t?.Q4n], ["EntityId", this.Entity.Id], ["SourcePbDataId", o], ["TargetPbDataId", e])
                        });
                        break
                    } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight", ["PbDataId", this.u1t?.GetPbDataId()], ["SourcePbDataId", o], ["TargetPbDataId", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight: 实体信息缺失", ["EntityId", this.Entity.Id], ["SourcePbDataId", o], ["TargetPbDataId", e])
        }, this.TjC = (t, o) => {
            var e = Protocol_1.Aki.Protocol.I6C.create();
            e.b6C = this.Entity.Id, e.eKn = t, this.cjC?.has(t) ? this.cjC?.set(t, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnSplinePollutionStateChanged: SplinePbDataId not found", ["EntityId", this.Entity.Id], ["SplinePbDataId", t]), Net_1.Net.Send(21596, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 72, "[FlowerPollutionComponent]: OnSplinePollutionStateChanged", ["PbDataId", this.u1t?.GetPbDataId()], ["SplinePbDataId", t], ["bAllPolluted", o])
        }
    }
    OnInitData(t) {
        this.u1t = this.Entity.CheckGetComponent(0);
        var o = this.u1t?.GetPbEntityInitData()?.ComponentsData;
        return !!o && !!(o = (0, IComponent_1.getComponent)(o, "FlowerPollutionComponent")) && (this.djC = o.PointLightConfig.PointLightEntityIds, this.mjC = o.PointLightConfig.PointLightConfig, this.CjC = o.ObstacleEntityIds, this.cjC = new Map(o.SplineConfigs.SplineEntityIds.map(t => [t, !0])), this.yjC = o.BakeData, this._jC = new CustomPromise_1.CustomPromise, this.ujC = new CustomPromise_1.CustomPromise, this.EjC = !1, this.RjC().Run(), !0)
    }
    OnStart() {
        return this.n$t = this.Entity.CheckGetComponent(1), this.pjC = new Set, this.gjC = new Map, this.fjC = UE.NewMap(UE.BuiltinInt, UE.KuroLevelPlayPointLight), this.u1t?.UnpollutedSplinePbDataIds && this.cjC && this.u1t.UnpollutedSplinePbDataIds.forEach(t => {
            this.cjC?.set(t, !1)
        }), WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("FlowerPollutionComponent: " + this.Entity.Id, this.djC, t => {
            this._jC?.SetResult(t)
        }), this.ujC?.SetResult(!0), this.TDe = TimerSystem_1.TimerSystem.Forever(this.NC, 50), !0
    }
    OnEnd() {
        return this._jC?.SetResult(void 0), this._jC = void 0, this.pjC?.clear(), this.pjC = void 0, this.gjC?.clear(), this.gjC = void 0, this.fjC?.Empty(), this.fjC = void 0, this.cjC?.clear(), this.cjC = void 0, this.n$t = void 0, this.MjC?.IsValid() && (this.MjC.OnLightUpPointLight.Remove(this.IjC), this.MjC.OnSplinePollutionStateChanged.Remove(this.TjC), this.MjC = void 0), this.SjC?.IsValid() && this.SjC.RenderTarget?.IsValid() && (this.SjC.RenderTarget.SizeX = 1, this.SjC.RenderTarget.SizeY = 1), this.SjC = void 0, this.vjC?.IsValid() && (this.vjC.ClearRT(), ActorSystem_1.ActorSystem.Put(`FlowerPollutionComponent_${this.u1t?.GetPbDataId()}_OnEnd`, this.vjC), this.vjC = void 0), this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), !0
    }
    async LjC(t, e) {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, o) => {
            t?.IsValid() ? i.SetResult(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: LoadResource failed", ["EntityId", this.Entity.Id], ["Path", o], ["Type", e]), i.SetResult(void 0))
        }), await i.Promise
    }
    RjC() {
        var t = new Map([
                [FlowerPollutionComponent_1.bjC, {
                    Run: async () => {
                        var t = await this.LjC(this.yjC, UE.KuroLevelPlayCircularPackingAlongSplinePrimaryDataAsset);
                        if (!t?.IsValid()) throw new Error(this.u1t?.GetPbDataId() + " LoadCircularPackingAlongSplinePrimaryDataAsset failed");
                        this.SjC = t
                    }
                }],
                [FlowerPollutionComponent_1._jC, {
                    Run: async () => {
                        await this._jC?.Promise
                    }
                }],
                [FlowerPollutionComponent_1.ujC, {
                    Run: async () => {
                        await this.ujC?.Promise
                    }
                }],
                [FlowerPollutionComponent_1.wjC, {
                    Run: async () => {
                        if (!this.wjC()) throw new Error(this.u1t?.GetPbDataId() + " AddFlowerPollutionComponent failed")
                    }
                }],
                [FlowerPollutionComponent_1.EjC, {
                    Run: async () => {
                        this.EjC = !0
                    }
                }]
            ]),
            o = [
                [FlowerPollutionComponent_1.bjC, FlowerPollutionComponent_1.wjC],
                [FlowerPollutionComponent_1.ujC, FlowerPollutionComponent_1.wjC],
                [FlowerPollutionComponent_1.wjC, FlowerPollutionComponent_1.EjC],
                [FlowerPollutionComponent_1._jC, FlowerPollutionComponent_1.EjC]
            ];
        return new TaskGraph_1.TaskGraph(t, o)
    }
    wjC() {
        if (!this.n$t?.Owner?.IsValid() || !this.SjC?.IsValid()) return !1;
        if (this.MjC = this.n$t.Owner.D_AddComponentByClass(UE.KuroLevelPlayFlowerPollutionComponent.StaticClass(), !1, void 0, !0), !this.MjC?.IsValid()) return !1;
        if (this.MjC.CircularPackingAlongSplinePrimaryDataAsset = this.SjC, !this.SjC.RenderTarget?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: AddFlowerPollutionComponent RenderTarget is not valid", ["EntityId", this.Entity.Id], ["PbDataId", this.u1t?.GetPbDataId()]), !1;
        this.SjC.RenderTarget.SizeX = this.SjC.RenderTargetSizeX, this.SjC.RenderTarget.SizeY = this.SjC.RenderTargetSizeY;
        var t = UE.GameplayStatics.D_BeginDeferredActorSpawnFromClass(this.n$t.Owner, UE.CircleStampConsumer.StaticClass(), this.n$t.ActorTransform, 1, this.n$t.Owner);
        if (!t?.IsValid() || !UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.KuroRenderingStampConsumer.StaticClass())) return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: AddFlowerPollutionComponent Get Consumer failed", ["EntityId", this.Entity.Id], ["PbDataId", this.u1t?.GetPbDataId()]), !1;
        var o = this.n$t.Owner.K2_GetActorLocation(),
            e = (t.SetRenderTarget(this.SjC.RenderTarget), t.SetClearColor(new UE.LinearColor(0, 0, 0, 1)), t.SetRenderTargetWorldCenter(new UE.VectorDouble(o)), t.SetRenderTargetWorldRadius(this.SjC.RenderTargetWorldRadius), UE.KismetMaterialLibrary.SetVectorParameterValue(this.n$t.Owner, RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection(), pollutionCenterSizeName, new UE.LinearColor(o.X, o.Y, 0, this.SjC.RenderTargetWorldRadius)), UE.GameplayStatics.D_FinishSpawningActor(t, this.n$t.ActorTransform), this.MjC.Consumer = t, UE.NewMap(UE.BuiltinInt, UE.BuiltinBool));
        if (this.cjC && 0 < this.cjC.size)
            for (var [i, n] of this.cjC) e.Set(i, n);
        return this.MjC.SplineValues = e, this.n$t.Owner.FinishAddComponent(this.MjC, !1, void 0), this.MjC.OnLightUpPointLight.Add(this.IjC), this.MjC.OnSplinePollutionStateChanged.Add(this.TjC), !0
    }
};
FlowerPollutionComponent.bjC = "LoadCircularPackingAlongSplinePrimaryDataAsset", FlowerPollutionComponent._jC = "WaitEntitiesActivate", FlowerPollutionComponent.wjC = "AddFlowerPollutionComponent", FlowerPollutionComponent.EjC = "AsyncTasksDone", FlowerPollutionComponent.ujC = "WaitSelfEntityStart", FlowerPollutionComponent = FlowerPollutionComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(351)], FlowerPollutionComponent), exports.FlowerPollutionComponent = FlowerPollutionComponent;
//# sourceMappingURL=FlowerPollutionComponent.js.map