"use strict";
var MotorcycleFreezeWaterComponent_1, __decorate = this && this.__decorate || function(t, e, i, r) {
    var o, s = arguments.length,
        n = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (n = (s < 3 ? o(n) : 3 < s ? o(e, i, n) : o(e, i)) || n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleFreezeWaterComponent = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../../Game/GlobalData"),
    CustomPriorityManager_1 = require("../../../../Game/Utils/Priority/CustomPriorityManager"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../Module/Phantom/PhantomUtil"),
    RenderDataManager_1 = require("../../../Render/Data/RenderDataManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    TaskGraph_1 = require("../../../World/Task/TaskGraph"),
    MotorcycleTraceWaterCapability_1 = require("./MotorcycleTraceWaterCapability"),
    MovementTrialCollisionCapability_1 = require("./MovementTrialCollisionCapability"),
    LOAD_BP_TYPE = "LoadBPType",
    LOAD_KURO_TRAIL_COLLISION_ASSET = "LoadKuroTrailCollisionAsset",
    CREATE_DEPENDENCY = "CreateDependency",
    freezeWaterEffectTag = -1310530631,
    freezeMotorSlideEffectTag = -394903781,
    freezeRunningWaterTag = -92495207,
    ICE_MESH_SCALE = 40.96;
let MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent_1 = class MotorcycleFreezeWaterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.h1C = void 0, this.l1C = void 0, this._1C = [], this.Hte = void 0, this.Gce = void 0, this.Lie = void 0, this.Y8e = void 0, this.Vcg = !1, this.Hcg = void 0, this.$cg = void 0, this.KuroTrailCollisionAsset = void 0, this.PYg = !1, this.AYg = !1, this.DYg = void 0, this.UYg = void 0, this.bHa = !1, this.xYg = "", this.BYg = new Map, this.Zii = [], this.ziC = void 0, this.kYg = void 0, this.ZiC = void 0, this.erC = void 0, this.UcC = void 0, this.GYg = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "MovementTrailCollisionHandler 调用", ["value", t]), this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.Y8e?.IsValid() && (t ? (this.Kcg(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedStart2), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedStart(this.Y8e)) : (EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedEnd2), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedEnd(this.Y8e)))
        }, this.FYg = (t, e, i) => {
            this.Y8e?.IsValid() && (this.Hcg?.IsValid() && this.Hcg.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0, !1), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedTick2, t, e, i), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedTick(this.Y8e, t, e.Z, e.ToUeVector()))
        }, this.NYg = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "SetPositionByMaterialParameterCollectionHandler 调用", ["value", t]), t || this.Hte?.VehicleOwner?.IsValid() && this.bHa && UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearClear)
        }, this.VYg = (t, e, i) => {
            var r;
            this.Hte?.VehicleOwner?.IsValid() && this.bHa && (r = this.Hte.VehicleOwner.K2_GetActorLocation(), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, new UE.LinearColor(r.X, r.Y, r.Z, 2)))
        }, this.HYg = (t, e) => {
            this.IW_() && (e ? this.jYg(t) : this.$Yg(t))
        }, this.WYg = t => {
            this.KYg = t
        }, this.IVf = t => {
            t.IsDriver && (this.MGg(), this.KYg = !1, this.QYg = !1, this.ziC?.EndTask(), this.ziC = void 0, this.kYg?.TryExitAll())
        }, this.ntg = t => {
            t.IsDriver && (t = t.PassengerEntity?.CheckGetComponent(0)?.GetPlayerId()) === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.CheckGetComponent(213)) && (this.ziC = t.ListenForTagAddOrRemove(freezeRunningWaterTag, this.XYg))
        }, this.XYg = (t, e) => {
            t === freezeRunningWaterTag && this.IW_() && (e ? this.kYg?.TryEnter(0, "OnFreezeRunningWaterTagChanged") : (this.kYg?.TryExit(0, "OnFreezeRunningWaterTagChanged"), this.kYg?.TryEnter(1, "OnFreezeRunningWaterTagChanged")))
        }, this.trC = t => (this.IW_() && this.QYg && this.GYg(!0), this.ZiC = this.GYg, this.erC = this.FYg, !0), this.irC = t => (this.GYg(!1), this.ZiC = void 0, !(this.erC = void 0)), this.rrC = t => (this.IW_() && ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) && this.QYg && this.NYg(!0), this.ZiC = this.NYg, this.erC = this.VYg, !0), this.orC = t => (this.NYg(!1), this.ZiC = void 0, !(this.erC = void 0))
    }
    get KYg() {
        return this.PYg
    }
    set KYg(t) {
        this.PYg !== t && (this.PYg = t, this.IW_()) && (t ? (this.$cg = this.Gce?.VehicleMovement?.UpdatedPrimitive?.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater), 2 !== this.$cg ? (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, 2), this.Gce?.VehicleMovement?.InitVehicleShapes()) : this.$cg = void 0) : this.$cg && (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, this.$cg), this.Gce?.VehicleMovement?.InitVehicleShapes(), this.$cg = void 0))
    }
    get QYg() {
        return this.AYg
    }
    set QYg(t) {
        var e;
        this.AYg !== t && (this.AYg = t, this.IW_()) && ((e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle))?.Valid && e.Entity?.Valid && e.Entity.GetComponent(236)?.SetEnable(t, 0), t ? (this.Lie?.HasTag(freezeWaterEffectTag) || this.Lie?.AddTag(freezeWaterEffectTag), ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) ? this.kYg?.TryEnter(0, "DetectedWater") : this.kYg?.TryEnter(1, "DetectedWater"), this.ZiC?.(t)) : (this.Lie?.RemoveTag(freezeWaterEffectTag), this.kYg?.TryExitAll("Not DetectedWater")))
    }
    static get Dependencies() {
        return [0, 248, 218, 266, 267]
    }
    OnInitData() {
        this.xYg = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "";
        var t, e, i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("FreezeWaterEffectComponentNames") ?? [];
        this.BYg.clear();
        for (const r of i)
            for ([t, e] of StringUtils_1.StringUtils.ParseCSVStringToMap(r))
                if (StringUtils_1.StringUtils.IsBlank(t) || StringUtils_1.StringUtils.IsBlank(e)) Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "FreezeWaterEffectComponentNames 配置错误, 格式为 ComponentName:SocketName", ["Content", r]);
                else
                    for (const o of MotorcycleFreezeWaterComponent_1.YYg) void 0 === o.EffectPath && (o.EffectPath = CommonParamById_1.configCommonParamById.GetStringConfig(o.Config) ?? ""), this.BYg.has(o.TagId) || this.BYg.set(o.TagId, []), this.BYg.get(o.TagId).push({
                        AssetPath: o.EffectPath,
                        ComponentName: t,
                        Socket: FNameUtil_1.FNameUtil.GetDynamicFName(e)
                    });
        return !0
    }
    OnStart() {
        var t = this.Entity.CheckGetComponent(0),
            t = (this.Hte = this.Entity.CheckGetComponent(264), this.Lie = this.Entity.CheckGetComponent(218), this.Gce = this.Entity.CheckGetComponent(266), t?.GetPlayerId() ?? 0);
        this.bHa = t === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), this.h1C = this.Entity.CheckGetComponent(267)?.TraceWaterCapability, this.DYg = new UE.HitResult, this.UYg = new Map([
            [0, void 0],
            [1, void 0]
        ]);
        for (const i of this.BYg.keys()) {
            var e = this.Lie?.ListenForTagAddOrRemove(i, this.HYg);
            e && this.Zii.push(e)
        }
        return this.UcC = new EffectContext_1.EffectContext(this.Entity.Id), this.Y8e = this.Qcg(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.WYg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), this.kYg = new CustomPriorityManager_1.CustomPriorityManager("MotorcycleFreezeWaterComponent " + this.Entity.Id), this.kYg.Register(1, {
            Enable: !1,
            EnterCallback: this.trC,
            ExitCallback: this.irC
        }), this.kYg.Register(0, {
            Enable: !1,
            EnterCallback: this.rrC,
            ExitCallback: this.orC
        }), !0
    }
    OnEnd() {
        this.ZiC = void 0, this.erC = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.WYg), this.UcC = void 0;
        for (const t of this.Zii) t.EndTask();
        this.Zii.length = 0, this.KYg = !1, this.QYg = !1, this.h1C = void 0, this.Gce = void 0, this.Lie = void 0, this.Hte = void 0, this.Y8e = void 0, this.DYg = void 0, this.UYg?.clear(), this.UYg = void 0, this.MGg();
        for (const e of this._1C) e.Deactivate();
        return this._1C.length = 0, this.Hcg?.IsValid() && ActorSystem_1.ActorSystem.Put("MotorcycleFreezeWaterComponent.OnEnd", this.Hcg), this.Hcg = void 0, this.kYg?.TryExitAll("OnEnd"), this.kYg?.ClearObject(), !(this.kYg = void 0)
    }
    OnTick(t) {
        if (this.IW_() && this.KYg && this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.h1C) {
            let e = !1,
                i = void 0;
            if (this.bHa) {
                if (!this.UYg) return;
                for (const o of this.UYg.keys()) e = this.JYg(o) || e;
                let t = 0;
                MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, 0), MathUtils_1.MathUtils.CommonTempVector2.Set(0, 0, 0);
                for (const s of this.UYg.values()) s && (t++, this.h1C.ImpactPoint.FromUeVector(s.ImpactPoint), this.h1C.ImpactNormal.FromUeVector(s.ImpactNormal), 1 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel("MotorcycleFreezeWaterComponent") && UE.KismetSystemLibrary.DrawDebugArrow(this.Hte.VehicleOwner, s.ImpactPoint, s.ImpactPoint.op_Addition(s.ImpactPoint.op_Multiply(MotorcycleTraceWaterCapability_1.ONE_HUNDRED)), MotorcycleTraceWaterCapability_1.ONE_HUNDRED, void 0), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(this.h1C.ImpactPoint), MathUtils_1.MathUtils.CommonTempVector2.AdditionEqual(this.h1C.ImpactNormal));
                var r;
                0 < t && (MathUtils_1.MathUtils.CommonTempVector.DivisionEqual(t), MathUtils_1.MathUtils.CommonTempVector2.DivisionEqual(t), r = Vector_1.Vector.Create(UE.GameplayStatics.GetWorldOriginLocation(this.Hte.VehicleOwner)), i = {
                    FoundWater: !0,
                    MinWaterHeight: MathUtils_1.MathUtils.CommonTempVector.Z,
                    ImpactPoint: MathUtils_1.MathUtils.CommonTempVector.Addition(r, Vector_1.Vector.Create()),
                    ImpactNormal: Vector_1.Vector.Create(MathUtils_1.MathUtils.CommonTempVector2)
                })
            } else !(i = this.h1C.TraceWater(MotorcycleTraceWaterCapability_1.ONE_HUNDRED, -MotorcycleTraceWaterCapability_1.ONE_HUNDRED)).FoundWater || this.h1C.CeilingCheck(i.MinWaterHeight) || (e = !0);
            this.QYg = e, this.QYg && i?.ImpactNormal && i?.ImpactPoint && this.erC?.(t, i.ImpactPoint, i.ImpactNormal)
        }
    }
    IW_() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10143)
    }
    JYg(t) {
        if (this.UYg.set(t, void 0), !this.DYg) return !1;
        if (!this.Gce?.VehicleMovement?.IsValid()) return !1;
        var e, i = (0, puerts_1.$ref)(this.DYg);
        let r = !1;
        switch (t) {
            case 0:
                r = this.Gce.VehicleMovement.GetFrontMotorHitResult(i);
                break;
            case 1:
                r = this.Gce.VehicleMovement.GetBackMotorHitResult(i);
                break;
            default:
                return !1
        }
        return !!r && !(!(e = (0, puerts_1.$unref)(i)).bBlockingHit || !e.Component?.IsValid() || !UE.KuroCollisionLibrary.GetCollisionProfileName(e.Component, e.Item).op_Equality(MotorcycleTraceWaterCapability_1.waterCollisionProfileName) || (this.UYg.set(t, e), 0))
    }
    jYg(t) {
        var e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle);
        if (e?.Valid && e.Entity?.Valid && e.Entity.CheckGetComponent(3)?.IsAutonomousProxy) {
            var i = e.Entity.GetComponent(1);
            if (i?.Owner?.IsValid()) {
                var r = i.Owner.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()),
                    o = new Map;
                for (let t = 0; t < r.Num(); t++) {
                    var s = r.Get(t);
                    o.set(s.GetName(), s)
                }
                e = this.BYg.get(t);
                if (e?.length)
                    for (const h of e) {
                        var n, a = o.get(h.ComponentName);
                        a?.IsValid() && (n = EffectSystem_1.EffectSystem.SpawnEffect(i.Owner, MathUtils_1.MathUtils.DefaultTransformDouble, h.AssetPath, "[OnMotorcycleWaterDetectedStart]", this.UcC, 0), h.EffectHandleId = n, EffectSystem_1.EffectSystem.GetEffectActor(n)?.K2_AttachToComponent(a, h.Socket, 2, 2, 2, !1))
                    }
            }
        }
    }
    $Yg(t) {
        var e = this.BYg.get(t);
        if (e?.length)
            for (const r of e) {
                var i = r.EffectHandleId;
                i && (EffectSystem_1.EffectSystem.StopEffectById(i, "EndSummonedEntityFreezeWaterEffect:" + t, !1), r.EffectHandleId = void 0)
            }
    }
    AddCollisionComponent() {
        if (this.Hcg?.IsValid() && this.Hte?.Owner?.IsValid()) {
            var t = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "",
                e = ResourceSystem_1.ResourceSystem.Load(t, UE.KuroTrailCollisionAsset);
            if (e?.IsValid()) {
                var i = this.Hcg.D_AddComponentByClass(UE.KuroLevelPlayMovementTrailCollisionComponent.StaticClass(), !1, void 0, !0);
                if (i?.IsValid()) return i.KuroTrailCollisionAsset = e, i.Invoker = this.Hte.Owner, this.Hcg.FinishAddComponent(i, !1, void 0), i;
                Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddCollisionComponent: collisionComp is invalid")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddCollisionComponent: kuroTrailCollisionAsset is invalid", ["path", t])
        }
    }
    Zcg() {
        if (this.Hcg?.IsValid() && this.Hte?.Owner?.IsValid()) {
            var t = this.Hcg.D_AddComponentByClass(UE.BP_KuroMotorcycleFreezeWaterComponent_C.StaticClass(), !1, void 0, !0);
            if (t?.IsValid()) return t.Invoker = this.Hte.Owner, this.Hcg.FinishAddComponent(t, !1, void 0), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddWaterInteractionComponent: materialComp is invalid")
        }
    }
    async CreateFreezeWaterDependencyByTaskGraph() {
        var t = new Map([
                [LOAD_BP_TYPE, {
                    Run: MotorcycleFreezeWaterComponent_1.edg
                }],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, {
                    Run: this.tdg.bind(this, this.xYg, UE.KuroTrailCollisionAsset)
                }],
                [CREATE_DEPENDENCY, {
                    Run: async () => {
                        this.Kcg()
                    }
                }]
            ]),
            e = [
                [LOAD_KURO_TRAIL_COLLISION_ASSET, LOAD_BP_TYPE],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, CREATE_DEPENDENCY]
            ];
        return new TaskGraph_1.TaskGraph(t, e).Run()
    }
    async tdg(t, e) {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, e) => {
            i.SetResult(t), this.KuroTrailCollisionAsset = t
        }), await i.Promise
    }
    Kcg() {
        var t;
        this.IW_() && !this.Vcg && this.Hte?.Owner?.IsValid() && (this.Hcg = ActorSystem_1.ActorSystem.Spawn(UE.Actor.StaticClass(), this.Hte.ActorTransform, this.Hte.Owner), GlobalData_1.GlobalData.IsPlayInEditor && this.Hcg.SetActorLabel("MotorcycleFreezeWaterComponent: " + this.Entity.Id), this.Hcg?.IsValid() ? (this.Hcg.D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, void 0, !1), (t = this.Zcg())?.IsValid() && t.Config?.IsValid() && (t.SetRelativeScale3D(new UE.Vector(ICE_MESH_SCALE)), this.l1C = new MovementTrialCollisionCapability_1.MovementTrailCollisionCapability(this.Hte.Owner, this.Hcg, t.Config), this.l1C.Activate(), this._1C.push(this.l1C), this.Vcg = !0)) : ActorSystem_1.ActorSystem.Put("MotorcycleFreezeWaterComponent.CreateFreezeWaterDependency fail", this.Hcg))
    }
    Qcg() {
        if (this.Hte?.Owner?.IsValid()) {
            var t = this.Hte.Owner.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            if (t?.IsValid() && UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.KuroWaterDetectedInterface.StaticClass())) return t
        }
    }
    MGg() {
        for (const t of this.BYg.keys()) this.$Yg(t)
    }
};
MotorcycleFreezeWaterComponent.YYg = [{
    Config: "FreezeWaterEffect",
    TagId: freezeWaterEffectTag
}, {
    Config: "FreezeMotorSlideEffect",
    TagId: freezeMotorSlideEffectTag
}], MotorcycleFreezeWaterComponent.edg = async () => {
    const t = new CustomPromise_1.CustomPromise;
    ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_KuroMotorcycleFreezeWaterComponent_C", () => {
        t.SetResult()
    }), await t.Promise
}, MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(268)], MotorcycleFreezeWaterComponent), exports.MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent;
//# sourceMappingURL=MotorcycleFreezeWaterComponent.js.map