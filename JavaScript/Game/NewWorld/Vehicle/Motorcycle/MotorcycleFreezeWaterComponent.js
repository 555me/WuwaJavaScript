"use strict";
var MotorcycleFreezeWaterComponent_1, __decorate = this && this.__decorate || function(e, t, i, r) {
    var o, s = arguments.length,
        a = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, r);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (a = (s < 3 ? o(a) : 3 < s ? o(t, i, a) : o(t, i)) || a);
    return 3 < s && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleFreezeWaterComponent = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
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
    FreezeWaterRenderCapability_1 = require("../../Character/Common/Capability/FreezeWaterRenderCapability"),
    MotorcycleTraceWaterCapability_1 = require("./MotorcycleTraceWaterCapability"),
    MovementTrialCollisionCapability_1 = require("./MovementTrialCollisionCapability"),
    LOAD_BP_TYPE = "LoadBPType",
    LOAD_KURO_TRAIL_COLLISION_ASSET = "LoadKuroTrailCollisionAsset",
    CREATE_DEPENDENCY = "CreateDependency",
    freezeWaterEffectTag = -1310530631,
    freezeMotorSlideEffectTag = -394903781,
    freezeRunningWaterTag = -92495207;
let MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent_1 = class MotorcycleFreezeWaterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.S_C = void 0, this.VXC = void 0, this.M_C = void 0, this.E_C = [], this.Hte = void 0, this.Gce = void 0, this.Lie = void 0, this.Y8e = void 0, this.$cg = void 0, this.KuroTrailCollisionAsset = void 0, this.BhC = !1, this.khC = !1, this.qhC = void 0, this.OhC = void 0, this.bHa = !1, this.GhC = "", this.FhC = new Map, this.Zii = [], this.J1C = void 0, this.NhC = void 0, this.z1C = void 0, this.Z1C = void 0, this.EmC = void 0, this.jhC = e => {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "MovementTrailCollisionHandler 调用", ["value", e]), this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.Y8e?.IsValid())
                if (e) {
                    this.Kcg();
                    for (const t of this.E_C) t.OnWaterDetectedStart();
                    cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedStart(this.Y8e)
                } else {
                    for (const i of this.E_C) i.OnWaterDetectedEnd();
                    cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedEnd(this.Y8e)
                }
        }, this.$hC = (e, t, i) => {
            if (this.Y8e?.IsValid()) {
                for (const r of this.E_C) r.OnWaterDetectedTick(e, t, i);
                cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedTick(this.Y8e, e, t.Z, t.ToUeVector())
            }
        }, this.WhC = e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "SetPositionByMaterialParameterCollectionHandler 调用", ["value", e]), e || this.Hte?.VehicleOwner?.IsValid() && this.bHa && UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearClear)
        }, this.KhC = (e, t, i) => {
            var r;
            this.Hte?.VehicleOwner?.IsValid() && this.bHa && (r = this.Hte.VehicleOwner.K2_GetActorLocation(), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, new UE.LinearColor(r.X, r.Y, r.Z, 2)))
        }, this.QhC = (e, t) => {
            this.IW_() && (t ? this.XhC(e) : this.YhC(e))
        }, this.JhC = e => {
            this.zhC = e
        }, this.IVf = e => {
            e.IsDriver && (this.MGg(), this.zhC = !1, this.ZhC = !1, this.J1C?.EndTask(), this.J1C = void 0, this.NhC?.TryExitAll())
        }, this.ntg = e => {
            e.IsDriver && (e = e.PassengerEntity?.CheckGetComponent(0)?.GetPlayerId()) === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.CheckGetComponent(215)) && (this.J1C = e.ListenForTagAddOrRemove(freezeRunningWaterTag, this.elC))
        }, this.elC = (e, t) => {
            e === freezeRunningWaterTag && this.IW_() && (t ? this.NhC?.TryEnter(0, "OnFreezeRunningWaterTagChanged") : (this.NhC?.TryExit(0, "OnFreezeRunningWaterTagChanged"), this.NhC?.TryEnter(1, "OnFreezeRunningWaterTagChanged")))
        }, this.e_C = e => (this.IW_() && this.ZhC && this.jhC(!0), this.z1C = this.jhC, this.Z1C = this.$hC, !0), this.t_C = e => (this.jhC(!1), this.z1C = void 0, !(this.Z1C = void 0)), this.i_C = e => (this.IW_() && ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) && this.ZhC && this.WhC(!0), this.z1C = this.WhC, this.Z1C = this.KhC, !0), this.r_C = e => (this.WhC(!1), this.z1C = void 0, !(this.Z1C = void 0))
    }
    get zhC() {
        return this.BhC
    }
    set zhC(e) {
        this.BhC !== e && (this.BhC = e, this.IW_()) && (e ? (this.$cg = this.Gce?.VehicleMovement?.UpdatedPrimitive?.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater), 2 !== this.$cg ? (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, 2), this.Gce?.VehicleMovement?.InitVehicleShapes()) : this.$cg = void 0) : this.$cg && (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, this.$cg), this.Gce?.VehicleMovement?.InitVehicleShapes(), this.$cg = void 0))
    }
    get ZhC() {
        return this.khC
    }
    set ZhC(e) {
        var t;
        this.khC !== e && (this.khC = e, this.IW_()) && ((t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle))?.Valid && t.Entity?.Valid && t.Entity.GetComponent(238)?.SetEnable(e, 0), e ? (this.Lie?.HasTag(freezeWaterEffectTag) || this.Lie?.AddTag(freezeWaterEffectTag), ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) ? this.NhC?.TryEnter(0, "DetectedWater") : this.NhC?.TryEnter(1, "DetectedWater"), this.z1C?.(e)) : (this.Lie?.RemoveTag(freezeWaterEffectTag), this.NhC?.TryExitAll("Not DetectedWater")))
    }
    static get Dependencies() {
        return [0, 250, 220, 268, 269]
    }
    OnInitData() {
        this.GhC = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "";
        var e, t, i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("FreezeWaterEffectComponentNames") ?? [];
        this.FhC.clear();
        for (const r of i)
            for ([e, t] of StringUtils_1.StringUtils.ParseCSVStringToMap(r))
                if (StringUtils_1.StringUtils.IsBlank(e) || StringUtils_1.StringUtils.IsBlank(t)) Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "FreezeWaterEffectComponentNames 配置错误, 格式为 ComponentName:SocketName", ["Content", r]);
                else
                    for (const o of MotorcycleFreezeWaterComponent_1.tlC) void 0 === o.EffectPath && (o.EffectPath = CommonParamById_1.configCommonParamById.GetStringConfig(o.Config) ?? ""), this.FhC.has(o.TagId) || this.FhC.set(o.TagId, []), this.FhC.get(o.TagId).push({
                        AssetPath: o.EffectPath,
                        ComponentName: e,
                        Socket: FNameUtil_1.FNameUtil.GetDynamicFName(t)
                    });
        return !0
    }
    OnStart() {
        var e = this.Entity.CheckGetComponent(0),
            e = (this.Hte = this.Entity.CheckGetComponent(266), this.Lie = this.Entity.CheckGetComponent(220), this.Gce = this.Entity.CheckGetComponent(268), e?.GetPlayerId() ?? 0);
        this.bHa = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), this.S_C = this.Entity.CheckGetComponent(269)?.TraceWaterCapability, this.qhC = new UE.HitResult, this.OhC = new Map([
            [0, void 0],
            [1, void 0]
        ]);
        for (const i of this.FhC.keys()) {
            var t = this.Lie?.ListenForTagAddOrRemove(i, this.QhC);
            t && this.Zii.push(t)
        }
        return this.EmC = new EffectContext_1.EffectContext(this.Entity.Id), this.Y8e = FreezeWaterRenderCapability_1.FreezeWaterRenderCapability.CheckKuroWaterDetectedInterface(this.Hte?.Owner), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.JhC), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), this.NhC = new CustomPriorityManager_1.CustomPriorityManager("MotorcycleFreezeWaterComponent " + this.Entity.Id), this.NhC.Register(1, {
            Enable: !1,
            EnterCallback: this.e_C,
            ExitCallback: this.t_C
        }), this.NhC.Register(0, {
            Enable: !1,
            EnterCallback: this.i_C,
            ExitCallback: this.r_C
        }), !0
    }
    OnEnd() {
        this.z1C = void 0, this.Z1C = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.JhC), this.EmC = void 0;
        for (const e of this.Zii) e.EndTask();
        this.Zii.length = 0, this.zhC = !1, this.ZhC = !1, this.S_C = void 0, this.Gce = void 0, this.Lie = void 0, this.Hte = void 0, this.Y8e = void 0, this.qhC = void 0, this.OhC?.clear(), this.OhC = void 0, this.MGg();
        for (const t of this.E_C) t.Deactivate();
        return this.E_C.length = 0, this.NhC?.TryExitAll("OnEnd"), this.NhC?.ClearObject(), !(this.NhC = void 0)
    }
    OnTick(e) {
        if (this.IW_() && this.zhC && this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.S_C) {
            let t = !1,
                i = void 0;
            if (this.bHa) {
                if (!this.OhC) return;
                for (const o of this.OhC.keys()) t = this.ilC(o) || t;
                let e = 0;
                MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, 0), MathUtils_1.MathUtils.CommonTempVector2.Set(0, 0, 0);
                for (const s of this.OhC.values()) s && (e++, this.S_C.ImpactPoint.FromUeVector(s.ImpactPoint), this.S_C.ImpactNormal.FromUeVector(s.ImpactNormal), 1 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel("MotorcycleFreezeWaterComponent") && UE.KismetSystemLibrary.DrawDebugArrow(this.Hte.VehicleOwner, s.ImpactPoint, s.ImpactPoint.op_Addition(s.ImpactPoint.op_Multiply(MotorcycleTraceWaterCapability_1.ONE_HUNDRED)), MotorcycleTraceWaterCapability_1.ONE_HUNDRED, void 0), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(this.S_C.ImpactPoint), MathUtils_1.MathUtils.CommonTempVector2.AdditionEqual(this.S_C.ImpactNormal));
                var r;
                0 < e && (MathUtils_1.MathUtils.CommonTempVector.DivisionEqual(e), MathUtils_1.MathUtils.CommonTempVector2.DivisionEqual(e), r = Vector_1.Vector.Create(UE.GameplayStatics.GetWorldOriginLocation(this.Hte.VehicleOwner)), i = {
                    FoundWater: !0,
                    MinWaterHeight: MathUtils_1.MathUtils.CommonTempVector.Z,
                    ImpactPoint: MathUtils_1.MathUtils.CommonTempVector.Addition(r, Vector_1.Vector.Create()),
                    ImpactNormal: Vector_1.Vector.Create(MathUtils_1.MathUtils.CommonTempVector2)
                })
            } else !(i = this.S_C.TraceWater(MotorcycleTraceWaterCapability_1.ONE_HUNDRED, -MotorcycleTraceWaterCapability_1.ONE_HUNDRED)).FoundWater || this.S_C.CeilingCheck(i.MinWaterHeight) || (t = !0);
            this.ZhC = t, this.ZhC && i?.ImpactNormal && i?.ImpactPoint && this.Z1C?.(e, i.ImpactPoint, i.ImpactNormal)
        }
    }
    IW_() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10143)
    }
    ilC(e) {
        if (this.OhC.set(e, void 0), !this.qhC) return !1;
        if (!this.Gce?.VehicleMovement?.IsValid()) return !1;
        var t, i = (0, puerts_1.$ref)(this.qhC);
        let r = !1;
        switch (e) {
            case 0:
                r = this.Gce.VehicleMovement.GetFrontMotorHitResult(i);
                break;
            case 1:
                r = this.Gce.VehicleMovement.GetBackMotorHitResult(i);
                break;
            default:
                return !1
        }
        return !!r && !(!(t = (0, puerts_1.$unref)(i)).bBlockingHit || !t.Component?.IsValid() || !UE.KuroCollisionLibrary.GetCollisionProfileName(t.Component, t.Item).op_Equality(MotorcycleTraceWaterCapability_1.waterCollisionProfileName) || (this.OhC.set(e, t), 0))
    }
    XhC(e) {
        var t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle);
        if (t?.Valid && t.Entity?.Valid && t.Entity.CheckGetComponent(3)?.IsAutonomousProxy) {
            var i = t.Entity.GetComponent(1);
            if (i?.Owner?.IsValid()) {
                var r = i.Owner.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()),
                    o = new Map;
                for (let e = 0; e < r.Num(); e++) {
                    var s = r.Get(e);
                    o.set(s.GetName(), s)
                }
                t = this.FhC.get(e);
                if (t?.length)
                    for (const h of t) {
                        var a, n = o.get(h.ComponentName);
                        n?.IsValid() && (a = EffectSystem_1.EffectSystem.SpawnEffect(i.Owner, MathUtils_1.MathUtils.DefaultTransformDouble, h.AssetPath, "[OnMotorcycleWaterDetectedStart]", this.EmC, 0), h.EffectHandleId = a, EffectSystem_1.EffectSystem.GetEffectActor(a)?.K2_AttachToComponent(n, h.Socket, 2, 2, 2, !1))
                    }
            }
        }
    }
    YhC(e) {
        var t = this.FhC.get(e);
        if (t?.length)
            for (const r of t) {
                var i = r.EffectHandleId;
                i && (EffectSystem_1.EffectSystem.StopEffectById(i, "EndSummonedEntityFreezeWaterEffect:" + e, !1), r.EffectHandleId = void 0)
            }
    }
    async CreateFreezeWaterDependencyByTaskGraph() {
        var e = new Map([
                [LOAD_BP_TYPE, {
                    Run: MotorcycleFreezeWaterComponent_1.edg
                }],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, {
                    Run: this.tdg.bind(this, this.GhC, UE.KuroTrailCollisionAsset)
                }],
                [CREATE_DEPENDENCY, {
                    Run: async () => {
                        this.Kcg()
                    }
                }]
            ]),
            t = [
                [LOAD_KURO_TRAIL_COLLISION_ASSET, LOAD_BP_TYPE],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, CREATE_DEPENDENCY]
            ];
        return new TaskGraph_1.TaskGraph(e, t).Run()
    }
    async tdg(e, t) {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(e, t, (e, t) => {
            i.SetResult(e), this.KuroTrailCollisionAsset = e
        }), await i.Promise
    }
    Kcg() {
        if (this.IW_() && !(0 < this.E_C.length) && this.Hte?.Owner?.IsValid()) {
            var e = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "",
                t = ResourceSystem_1.ResourceSystem.Load(e, UE.KuroTrailCollisionAsset);
            if (t?.IsValid()) {
                this.VXC = new FreezeWaterRenderCapability_1.FreezeWaterRenderCapability(this.Hte.Owner, t), this.M_C = new MovementTrialCollisionCapability_1.MovementTrailCollisionCapability(this.Hte.Owner, this.VXC.Actor, t), this.E_C.push(this.VXC, this.M_C);
                for (const i of this.E_C) i.Activate()
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent: kuroTrailCollisionAsset is invalid", ["path", e])
        }
    }
    MGg() {
        for (const e of this.FhC.keys()) this.YhC(e)
    }
};
MotorcycleFreezeWaterComponent.tlC = [{
    Config: "FreezeWaterEffect",
    TagId: freezeWaterEffectTag
}, {
    Config: "FreezeMotorSlideEffect",
    TagId: freezeMotorSlideEffectTag
}], MotorcycleFreezeWaterComponent.edg = async () => {
    const e = new CustomPromise_1.CustomPromise;
    ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_KuroMotorcycleFreezeWaterComponent_C", () => {
        e.SetResult()
    }), await e.Promise
}, MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(270)], MotorcycleFreezeWaterComponent), exports.MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent;
//# sourceMappingURL=MotorcycleFreezeWaterComponent.js.map