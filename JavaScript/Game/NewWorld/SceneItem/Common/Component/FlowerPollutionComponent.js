"use strict";
var FlowerPollutionComponent_1, __decorate = this && this.__decorate || function(t, o, e, i) {
    var n, r = arguments.length,
        l = r < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, e) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(t, o, e, i);
    else
        for (var s = t.length - 1; 0 <= s; s--)(n = t[s]) && (l = (r < 3 ? n(l) : 3 < r ? n(o, e, l) : n(o, e)) || l);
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
        return this.Radius === t.Radius && this.IsLit === t.IsLit && this.Position.Equals(t.Position, MathCommon_1.MathCommon.ThreshPointOnPlane)
    }
    ToUe() {
        return new UE.KuroLevelPlayPointLight(this.Radius, this.IsLit, this.Position.ToUeVector())
    }
}
let FlowerPollutionComponent = FlowerPollutionComponent_1 = class FlowerPollutionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this._jC = void 0, this.ujC = void 0, this.cjC = void 0, this.djC = [], this.mjC = [], this.gjC = void 0, this.fjC = void 0, this.CjC = [], this.pjC = void 0, this.u1t = void 0, this.n$t = void 0, this.vjC = void 0, this.yjC = "", this.SjC = void 0, this.MjC = void 0, this.EjC = !1, this.OnEnterPollutionRangeActions = [], this.OnLeavePollutionRangeActions = [], this.oop = !1, this.IjC = (o, e) => {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o)?.Entity?.CheckGetComponent(0)?.GetBaseInfo(),
                i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(o),
                n = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataIdByPbDataId(e),
                r = this.u1t?.GetCreatureDataId();
            if (i && n && r && t) {
                for (const s of this.mjC)
                    if ((0, IUtil_1.isMatchCategory)(t.Category, s.Match)) {
                        var l = Protocol_1.Aki.Protocol.M6C.create();
                        l.oHC = i, l.TVn = n, l.b6C = r, l.L6C = s.SwitchToTargetState, Net_1.Net.Call(23743, l, t => {
                            t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight: Failed", ["ErrorCode", t?.Q4n], ["EntityId", this.Entity.Id], ["SourcePbDataId", o], ["TargetPbDataId", e])
                        });
                        break
                    } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight", ["PbDataId", this.u1t?.GetPbDataId()], ["SourcePbDataId", o], ["TargetPbDataId", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnLightUpPointLight: 实体信息缺失", ["EntityId", this.Entity.Id], ["SourcePbDataId", o], ["TargetPbDataId", e])
        }, this.TjC = (t, o) => {
            var e;
            this.u1t && ((e = Protocol_1.Aki.Protocol.I6C.create()).b6C = this.u1t.GetCreatureDataId(), e.eKn = t, e.BVC = !o, this.cjC?.has(t) ? this.cjC?.set(t, o) : Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: OnSplinePollutionStateChanged: SplinePbDataId not found", ["PbDataId", this.u1t.GetPbDataId()], ["SplinePbDataId", t], ["IsRemovePollution", !o]), Net_1.Net.Send(21596, e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Level", 72, "[FlowerPollutionComponent]: OnSplinePollutionStateChanged", ["PbDataId", this.u1t.GetPbDataId()], ["SplinePbDataId", t], ["IsRemovePollution", !o])
        }
    }
    OnInitData(t) {
        this.u1t = this.Entity.CheckGetComponent(0);
        var o = this.u1t?.GetPbEntityInitData()?.ComponentsData;
        return !!o && !!(o = (0, IComponent_1.getComponent)(o, "FlowerPollutionComponent")) && (this.djC = [...o.PointLightConfig.PointLightEntityIds], this.mjC = [...o.PointLightConfig.PointLightConfig], this.CjC = [...o.ObstacleEntityIds], this.OnEnterPollutionRangeActions = o.OnEnterPollutionRangeActions ? [...o.OnEnterPollutionRangeActions] : [], this.OnLeavePollutionRangeActions = o.OnLeavePollutionRangeActions ? [...o.OnLeavePollutionRangeActions] : [], this.cjC = new Map(o.SplineConfigs.SplineEntityIds.map(t => [t, !0])), this.yjC = o.BakeData, this._jC = new CustomPromise_1.CustomPromise, this.ujC = new CustomPromise_1.CustomPromise, this.EjC = !1, this.RjC().Run(), !0)
    }
    OnStart() {
        return this.n$t = this.Entity.CheckGetComponent(1), this.pjC = new Set, this.gjC = new Map, this.fjC = UE.NewMap(UE.BuiltinInt, UE.KuroLevelPlayPointLight), this.u1t?.UnpollutedSplinePbDataIds && this.cjC && this.u1t.UnpollutedSplinePbDataIds.forEach(t => {
            this.cjC?.set(t, !1)
        }), WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("FlowerPollutionComponent: " + this.Entity.Id, this.djC, t => {
            this._jC?.SetResult(t)
        }), this.ujC?.SetResult(!0), !0
    }
    OnEnd() {
        return this._jC?.SetResult(void 0), this._jC = void 0, this.pjC?.clear(), this.pjC = void 0, this.gjC?.clear(), this.gjC = void 0, this.fjC?.Empty(), this.fjC = void 0, this.cjC?.clear(), this.cjC = void 0, this.n$t = void 0, this.SjC = void 0, ControllerHolder_1.ControllerHolder.LevelGamePlayController.UnregisterFollowerPollution(this), !0
    }
    nop() {
        var t;
        Global_1.Global.BaseCharacter && this.u1t && (t = this.oop, this.oop = this.MjC.IsPositionPolluted(this.MjC.MaxFlowerRadius, Global_1.Global.BaseCharacter.D_K2_GetActorLocation()), this.oop !== t) && ((t = Protocol_1.Aki.Protocol.xzC.create()).b6C = this.u1t.GetCreatureDataId(), t.qzC = this.oop ? Protocol_1.Aki.Protocol.OzC.Proto_EnterAction : Protocol_1.Aki.Protocol.OzC.Proto_ExitAction, Net_1.Net.Call(29298, t, t => {
            t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrStateIsRunning && t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: CheckPlayerInPollutionRange: Failed", ["ErrorCode", t?.Q4n], ["EntityId", this.Entity.Id])
        }))
    }
    UpdateFlowerPollution(t) {
        if (this.EjC && this.Active)
            if (this.MjC?.IsValid()) {
                let t = !1;
                for (const l of this.CjC) ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l)?.IsInit ? this.pjC && !this.pjC.has(l) && (this.pjC.add(l), t = !0) : t ||= !!this.pjC?.delete(l);
                if (t) {
                    var o = UE.NewArray(UE.BuiltinInt);
                    if (this.pjC)
                        for (const s of this.pjC.values()) o.Add(s);
                    this.MjC.ObstaclePbDataIds = o
                }
                if (this.gjC) {
                    let o = !1;
                    for (const a of this.djC) {
                        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a),
                            i = e?.Entity?.CheckGetComponent(146);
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
                                                Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: ShapeConfig 没支持", ["PbDataId", a], ["ShapeType", r.Type]);
                                                continue
                                        }
                                        e = new TsKuroLevelPlayPointLight(t, 2 === i.State, n.ActorLocationProxy);
                                        this.gjC.has(a) && this.gjC.get(a)?.Equals(e) || (this.gjC.set(a, e), o = !0, this.fjC?.Set(a, e.ToUe()))
                                    }
                                }
                            }
                        }
                    }
                    o && this.fjC && (this.MjC.PointLights = this.fjC)
                }
                this.MjC.Update(), this.nop()
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: Component is not valid", ["EntityId", this.Entity.Id])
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
        var t = UE.GameplayStatics.D_BeginDeferredActorSpawnFromClass(this.n$t.Owner, UE.CircleStampConsumer.StaticClass(), this.n$t.ActorTransform, 1, this.n$t.Owner);
        if (!t?.IsValid() || !UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.KuroRenderingStampConsumer.StaticClass())) return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 72, "[FlowerPollutionComponent]: AddFlowerPollutionComponent Get Consumer failed", ["EntityId", this.Entity.Id], ["PbDataId", this.u1t?.GetPbDataId()]), !1;
        ControllerHolder_1.ControllerHolder.LevelGamePlayController.RegisterFollowerPollution(this);
        t.SetRenderTarget(this.SjC.RenderTarget), t.SetRenderTargetSize(this.SjC.RenderTargetSizeX, this.SjC.RenderTargetSizeY), t.SetClearColor(new UE.LinearColor(0, 0, 0, 1)), t.SetRenderTargetWorldCenter(this.n$t.ActorLocation), t.SetRenderTargetWorldRadius(this.SjC.RenderTargetWorldRadius), UE.KismetMaterialLibrary.SetVectorParameterValue(this.n$t.Owner, RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection(), pollutionCenterSizeName, new UE.LinearColor(this.n$t.ActorLocation.X, this.n$t.ActorLocation.Y, 0, this.SjC.RenderTargetWorldRadius)), UE.GameplayStatics.D_FinishSpawningActor(t, this.n$t.ActorTransform), this.vjC = t, this.MjC.Consumer = t;
        var o = UE.NewMap(UE.BuiltinInt, UE.BuiltinBool);
        if (this.cjC && 0 < this.cjC.size)
            for (var [e, i] of this.cjC) o.Set(e, i);
        return this.MjC.SplineValues = o, this.n$t.Owner.FinishAddComponent(this.MjC, !1, void 0), this.MjC.OnLightUpPointLight.Add(this.IjC), this.MjC.OnSplinePollutionStateChanged.Add(this.TjC), !0
    }
    Qup() {
        this.MjC?.IsValid() && (this.MjC.OnLightUpPointLight.Remove(this.IjC), this.MjC.OnSplinePollutionStateChanged.Remove(this.TjC), this.MjC.K2_DestroyComponent(this.MjC), this.MjC = void 0), this.vjC?.IsValid() && (ActorSystem_1.ActorSystem.Put(`FlowerPollutionComponent_${this.u1t?.GetPbDataId()}_OnEnd`, this.vjC), this.vjC = void 0)
    }
    ClearFlowerPollution() {
        this.Qup();
        var t = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        t?.IsValid() && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, t, pollutionCenterSizeName, new UE.LinearColor(0, 0, 1, 2e3))
    }
};
FlowerPollutionComponent.bjC = "LoadCircularPackingAlongSplinePrimaryDataAsset", FlowerPollutionComponent._jC = "WaitEntitiesActivate", FlowerPollutionComponent.wjC = "AddFlowerPollutionComponent", FlowerPollutionComponent.EjC = "AsyncTasksDone", FlowerPollutionComponent.ujC = "WaitSelfEntityStart", FlowerPollutionComponent = FlowerPollutionComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(353)], FlowerPollutionComponent), exports.FlowerPollutionComponent = FlowerPollutionComponent;
//# sourceMappingURL=FlowerPollutionComponent.js.map