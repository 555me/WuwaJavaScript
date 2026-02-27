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
        super(...arguments), this.c$g = void 0, this.d$g = void 0, this.m$g = [], this.Hte = void 0, this.Gce = void 0, this.Lie = void 0, this.Y8e = void 0, this.Ncg = !1, this.Vcg = void 0, this.jcg = void 0, this.KuroTrailCollisionAsset = void 0, this.Q9g = !1, this.K9g = !1, this.X9g = void 0, this.Y9g = void 0, this.bHa = !1, this.J9g = "", this.z9g = new Map, this.Zii = [], this.Djg = void 0, this.Z9g = void 0, this.Ujg = void 0, this.xjg = void 0, this.N$g = void 0, this.iHg = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "MovementTrailCollisionHandler 调用", ["value", t]), this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.Y8e?.IsValid() && (t ? (this.Qcg(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedStart2), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedStart(this.Y8e)) : (EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedEnd2), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedEnd(this.Y8e)))
        }, this.rHg = (t, e, i) => {
            this.Y8e?.IsValid() && (this.Vcg?.IsValid() && this.Vcg.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0, !1), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterDetectedTick2, t, e, i), cpp_1.FKuroWaterDetectedInterfaceHelper.Execute_BroadcastWaterDetectedTick(this.Y8e, t, e.Z, e.ToUeVector()))
        }, this.oHg = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 72, "SetPositionByMaterialParameterCollectionHandler 调用", ["value", t]), t || this.Hte?.VehicleOwner?.IsValid() && this.bHa && UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, ColorUtils_1.ColorUtils.LinearClear)
        }, this.nHg = (t, e, i) => {
            var r;
            this.Hte?.VehicleOwner?.IsValid() && this.bHa && (r = this.Hte.VehicleOwner.K2_GetActorLocation(), UE.KismetMaterialLibrary.SetVectorParameterValue(this.Hte.VehicleOwner, RenderDataManager_1.RenderDataManager.Get().GetGlobalShaderParameters(), MovementTrialCollisionCapability_1.iceRiderPositionName, new UE.LinearColor(r.X, r.Y, r.Z, 2)))
        }, this.sHg = (t, e) => {
            this.IW_() && (e ? this.aHg(t) : this.hHg(t))
        }, this.lHg = t => {
            this._Hg = t
        }, this.E8f = t => {
            t.IsDriver && (this.VOg(), this._Hg = !1, this.uHg = !1, this.Djg?.EndTask(), this.Djg = void 0, this.Z9g?.TryExitAll())
        }, this.otg = t => {
            t.IsDriver && (t = t.PassengerEntity?.CheckGetComponent(0)?.GetPlayerId()) === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.CheckGetComponent(212)) && (this.Djg = t.ListenForTagAddOrRemove(freezeRunningWaterTag, this.cHg))
        }, this.cHg = (t, e) => {
            t === freezeRunningWaterTag && this.IW_() && (e ? this.Z9g?.TryEnter(0, "OnFreezeRunningWaterTagChanged") : (this.Z9g?.TryExit(0, "OnFreezeRunningWaterTagChanged"), this.Z9g?.TryEnter(1, "OnFreezeRunningWaterTagChanged")))
        }, this.Bjg = t => (this.IW_() && this.uHg && this.iHg(!0), this.Ujg = this.iHg, this.xjg = this.rHg, !0), this.kjg = t => (this.iHg(!1), this.Ujg = void 0, !(this.xjg = void 0)), this.qjg = t => (this.IW_() && ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) && this.uHg && this.oHg(!0), this.Ujg = this.oHg, this.xjg = this.nHg, !0), this.Ojg = t => (this.oHg(!1), this.Ujg = void 0, !(this.xjg = void 0))
    }
    get _Hg() {
        return this.Q9g
    }
    set _Hg(t) {
        this.Q9g !== t && (this.Q9g = t, this.IW_()) && (t ? (this.jcg = this.Gce?.VehicleMovement?.UpdatedPrimitive?.GetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater), 2 !== this.jcg ? (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, 2), this.Gce?.VehicleMovement?.InitVehicleShapes()) : this.jcg = void 0) : this.jcg && (this.Gce?.VehicleMovement?.UpdatedPrimitive?.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.KuroWater, this.jcg), this.Gce?.VehicleMovement?.InitVehicleShapes(), this.jcg = void 0))
    }
    get uHg() {
        return this.K9g
    }
    set uHg(t) {
        var e;
        this.K9g !== t && (this.K9g = t, this.IW_()) && ((e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantMotorcycle))?.Valid && e.Entity?.Valid && e.Entity.GetComponent(235)?.SetEnable(t, 0), t ? (this.Lie?.HasTag(freezeWaterEffectTag) || this.Lie?.AddTag(freezeWaterEffectTag), ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), freezeRunningWaterTag) ? this.Z9g?.TryEnter(0, "DetectedWater") : this.Z9g?.TryEnter(1, "DetectedWater"), this.Ujg?.(t)) : (this.Lie?.RemoveTag(freezeWaterEffectTag), this.Z9g?.TryExitAll("Not DetectedWater")))
    }
    static get Dependencies() {
        return [0, 247, 217, 265, 266]
    }
    OnInitData() {
        this.J9g = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "";
        var t, e, i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("FreezeWaterEffectComponentNames") ?? [];
        this.z9g.clear();
        for (const r of i)
            for ([t, e] of StringUtils_1.StringUtils.ParseCSVStringToMap(r))
                if (StringUtils_1.StringUtils.IsBlank(t) || StringUtils_1.StringUtils.IsBlank(e)) Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "FreezeWaterEffectComponentNames 配置错误, 格式为 ComponentName:SocketName", ["Content", r]);
                else
                    for (const o of MotorcycleFreezeWaterComponent_1.dHg) void 0 === o.EffectPath && (o.EffectPath = CommonParamById_1.configCommonParamById.GetStringConfig(o.Config) ?? ""), this.z9g.has(o.TagId) || this.z9g.set(o.TagId, []), this.z9g.get(o.TagId).push({
                        AssetPath: o.EffectPath,
                        ComponentName: t,
                        Socket: FNameUtil_1.FNameUtil.GetDynamicFName(e)
                    });
        return !0
    }
    OnStart() {
        var t = this.Entity.CheckGetComponent(0),
            t = (this.Hte = this.Entity.CheckGetComponent(263), this.Lie = this.Entity.CheckGetComponent(217), this.Gce = this.Entity.CheckGetComponent(265), t?.GetPlayerId() ?? 0);
        this.bHa = t === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), this.c$g = this.Entity.CheckGetComponent(266)?.TraceWaterCapability, this.X9g = new UE.HitResult, this.Y9g = new Map([
            [0, void 0],
            [1, void 0]
        ]);
        for (const i of this.z9g.keys()) {
            var e = this.Lie?.ListenForTagAddOrRemove(i, this.sHg);
            e && this.Zii.push(e)
        }
        return this.N$g = new EffectContext_1.EffectContext(this.Entity.Id), this.Y8e = this.Wcg(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.lHg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.otg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), this.Z9g = new CustomPriorityManager_1.CustomPriorityManager("MotorcycleFreezeWaterComponent " + this.Entity.Id), this.Z9g.Register(1, {
            Enable: !1,
            EnterCallback: this.Bjg,
            ExitCallback: this.kjg
        }), this.Z9g.Register(0, {
            Enable: !1,
            EnterCallback: this.qjg,
            ExitCallback: this.Ojg
        }), !0
    }
    OnEnd() {
        this.Ujg = void 0, this.xjg = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.otg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleWaterAreaChange, this.lHg), this.N$g = void 0;
        for (const t of this.Zii) t.EndTask();
        this.Zii.length = 0, this._Hg = !1, this.uHg = !1, this.c$g = void 0, this.Gce = void 0, this.Lie = void 0, this.Hte = void 0, this.Y8e = void 0, this.X9g = void 0, this.Y9g?.clear(), this.Y9g = void 0, this.VOg();
        for (const e of this.m$g) e.Deactivate();
        return this.m$g.length = 0, this.Vcg?.IsValid() && ActorSystem_1.ActorSystem.Put("MotorcycleFreezeWaterComponent.OnEnd", this.Vcg), this.Vcg = void 0, this.Z9g?.TryExitAll("OnEnd"), this.Z9g?.ClearObject(), !(this.Z9g = void 0)
    }
    OnTick(t) {
        if (this.IW_() && this._Hg && this.Hte?.Valid && this.Hte.VehicleOwner?.IsValid() && this.c$g) {
            let e = !1,
                i = void 0;
            if (this.bHa) {
                if (!this.Y9g) return;
                for (const o of this.Y9g.keys()) e = this.mHg(o) || e;
                let t = 0;
                MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, 0), MathUtils_1.MathUtils.CommonTempVector2.Set(0, 0, 0);
                for (const s of this.Y9g.values()) s && (t++, this.c$g.ImpactPoint.FromUeVector(s.ImpactPoint), this.c$g.ImpactNormal.FromUeVector(s.ImpactNormal), 1 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel("MotorcycleFreezeWaterComponent") && UE.KismetSystemLibrary.DrawDebugArrow(this.Hte.VehicleOwner, s.ImpactPoint, s.ImpactPoint.op_Addition(s.ImpactPoint.op_Multiply(MotorcycleTraceWaterCapability_1.ONE_HUNDRED)), MotorcycleTraceWaterCapability_1.ONE_HUNDRED, void 0), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(this.c$g.ImpactPoint), MathUtils_1.MathUtils.CommonTempVector2.AdditionEqual(this.c$g.ImpactNormal));
                var r;
                0 < t && (MathUtils_1.MathUtils.CommonTempVector.DivisionEqual(t), MathUtils_1.MathUtils.CommonTempVector2.DivisionEqual(t), r = Vector_1.Vector.Create(UE.GameplayStatics.GetWorldOriginLocation(this.Hte.VehicleOwner)), i = {
                    FoundWater: !0,
                    MinWaterHeight: MathUtils_1.MathUtils.CommonTempVector.Z,
                    ImpactPoint: MathUtils_1.MathUtils.CommonTempVector.Addition(r, Vector_1.Vector.Create()),
                    ImpactNormal: Vector_1.Vector.Create(MathUtils_1.MathUtils.CommonTempVector2)
                })
            } else !(i = this.c$g.TraceWater(MotorcycleTraceWaterCapability_1.ONE_HUNDRED, -MotorcycleTraceWaterCapability_1.ONE_HUNDRED)).FoundWater || this.c$g.CeilingCheck(i.MinWaterHeight) || (e = !0);
            this.uHg = e, this.uHg && i?.ImpactNormal && i?.ImpactPoint && this.xjg?.(t, i.ImpactPoint, i.ImpactNormal)
        }
    }
    IW_() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10143)
    }
    mHg(t) {
        if (this.Y9g.set(t, void 0), !this.X9g) return !1;
        if (!this.Gce?.VehicleMovement?.IsValid()) return !1;
        var e, i = (0, puerts_1.$ref)(this.X9g);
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
        return !!r && !(!(e = (0, puerts_1.$unref)(i)).bBlockingHit || !e.Component?.IsValid() || !UE.KuroCollisionLibrary.GetCollisionProfileName(e.Component, e.Item).op_Equality(MotorcycleTraceWaterCapability_1.waterCollisionProfileName) || (this.Y9g.set(t, e), 0))
    }
    aHg(t) {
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
                e = this.z9g.get(t);
                if (e?.length)
                    for (const h of e) {
                        var n, a = o.get(h.ComponentName);
                        a?.IsValid() && (n = EffectSystem_1.EffectSystem.SpawnEffect(i.Owner, MathUtils_1.MathUtils.DefaultTransformDouble, h.AssetPath, "[OnMotorcycleWaterDetectedStart]", this.N$g, 0), h.EffectHandleId = n, EffectSystem_1.EffectSystem.GetEffectActor(n)?.K2_AttachToComponent(a, h.Socket, 2, 2, 2, !1))
                    }
            }
        }
    }
    hHg(t) {
        var e = this.z9g.get(t);
        if (e?.length)
            for (const r of e) {
                var i = r.EffectHandleId;
                i && (EffectSystem_1.EffectSystem.StopEffectById(i, "EndSummonedEntityFreezeWaterEffect:" + t, !1), r.EffectHandleId = void 0)
            }
    }
    AddCollisionComponent() {
        if (this.Vcg?.IsValid() && this.Hte?.Owner?.IsValid()) {
            var t = CommonParamById_1.configCommonParamById.GetStringConfig("KuroTrailCollisionAsset") ?? "",
                e = ResourceSystem_1.ResourceSystem.Load(t, UE.KuroTrailCollisionAsset);
            if (e?.IsValid()) {
                var i = this.Vcg.D_AddComponentByClass(UE.KuroLevelPlayMovementTrailCollisionComponent.StaticClass(), !1, void 0, !0);
                if (i?.IsValid()) return i.KuroTrailCollisionAsset = e, i.Invoker = this.Hte.Owner, this.Vcg.FinishAddComponent(i, !1, void 0), i;
                Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddCollisionComponent: collisionComp is invalid")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddCollisionComponent: kuroTrailCollisionAsset is invalid", ["path", t])
        }
    }
    Jcg() {
        if (this.Vcg?.IsValid() && this.Hte?.Owner?.IsValid()) {
            var t = this.Vcg.D_AddComponentByClass(UE.BP_KuroMotorcycleFreezeWaterComponent_C.StaticClass(), !1, void 0, !0);
            if (t?.IsValid()) return t.Invoker = this.Hte.Owner, this.Vcg.FinishAddComponent(t, !1, void 0), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72, "MotorcycleFreezeWaterComponent.AddWaterInteractionComponent: materialComp is invalid")
        }
    }
    async CreateFreezeWaterDependencyByTaskGraph() {
        var t = new Map([
                [LOAD_BP_TYPE, {
                    Run: MotorcycleFreezeWaterComponent_1.Zcg
                }],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, {
                    Run: this.edg.bind(this, this.J9g, UE.KuroTrailCollisionAsset)
                }],
                [CREATE_DEPENDENCY, {
                    Run: async () => {
                        this.Qcg()
                    }
                }]
            ]),
            e = [
                [LOAD_KURO_TRAIL_COLLISION_ASSET, LOAD_BP_TYPE],
                [LOAD_KURO_TRAIL_COLLISION_ASSET, CREATE_DEPENDENCY]
            ];
        return new TaskGraph_1.TaskGraph(t, e).Run()
    }
    async edg(t, e) {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, e) => {
            i.SetResult(t), this.KuroTrailCollisionAsset = t
        }), await i.Promise
    }
    Qcg() {
        var t;
        this.IW_() && !this.Ncg && this.Hte?.Owner?.IsValid() && (this.Vcg = ActorSystem_1.ActorSystem.Spawn(UE.Actor.StaticClass(), this.Hte.ActorTransform, this.Hte.Owner), GlobalData_1.GlobalData.IsPlayInEditor && this.Vcg.SetActorLabel("MotorcycleFreezeWaterComponent: " + this.Entity.Id), this.Vcg?.IsValid() ? (this.Vcg.D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, void 0, !1), (t = this.Jcg())?.IsValid() && t.Config?.IsValid() && (t.SetRelativeScale3D(new UE.Vector(ICE_MESH_SCALE)), this.d$g = new MovementTrialCollisionCapability_1.MovementTrailCollisionCapability(this.Hte.Owner, this.Vcg, t.Config), this.d$g.Activate(), this.m$g.push(this.d$g), this.Ncg = !0)) : ActorSystem_1.ActorSystem.Put("MotorcycleFreezeWaterComponent.CreateFreezeWaterDependency fail", this.Vcg))
    }
    Wcg() {
        if (this.Hte?.Owner?.IsValid()) {
            var t = this.Hte.Owner.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            if (t?.IsValid() && UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.KuroWaterDetectedInterface.StaticClass())) return t
        }
    }
    VOg() {
        for (const t of this.z9g.keys()) this.hHg(t)
    }
};
MotorcycleFreezeWaterComponent.dHg = [{
    Config: "FreezeWaterEffect",
    TagId: freezeWaterEffectTag
}, {
    Config: "FreezeMotorSlideEffect",
    TagId: freezeMotorSlideEffectTag
}], MotorcycleFreezeWaterComponent.Zcg = async () => {
    const t = new CustomPromise_1.CustomPromise;
    ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_KuroMotorcycleFreezeWaterComponent_C", () => {
        t.SetResult()
    }), await t.Promise
}, MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(267)], MotorcycleFreezeWaterComponent), exports.MotorcycleFreezeWaterComponent = MotorcycleFreezeWaterComponent;
//# sourceMappingURL=MotorcycleFreezeWaterComponent.js.map