"use strict";
var SceneItemActorComponent_1;
__decorate = this && this.__decorate || function (e, t, i, n)
{
    var r;
    s = arguments.length;
    o = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (o = (s < 3 ? r(o) : 3 < s ? r(t, i, o) : r(t, i)) || o);
    return 3 < s && o && Object.defineProperty(t, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemActorComponent = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
AudioDefine_1 = require("../../../Core/Audio/AudioDefine");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
BlueprintConfigByBlueprintType_1 = require("../../../Core/Define/ConfigQuery/BlueprintConfigByBlueprintType");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
JsModelManager_1 = require("../../../Core/Model/JsModelManager");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectParameterNiagara_1 = require("../../Effect/EffectParameter/EffectParameterNiagara");
EffectSystem_1 = require("../../Effect/EffectSystem");
TsEffectActor_1 = require("../../Effect/TsEffectActor");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderConfig_1 = require("../../Render/Config/RenderConfig");
SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager");
SceneInteractionActor_1 = require("../../Render/Scene/Item/SceneInteractionActor");
ActorUtils_1 = require("../../Utils/ActorUtils");
GravityUtils_1 = require("../../Utils/GravityUtils");
CharacterNameDefines_1 = require("../Character/Common/CharacterNameDefines");
BaseActorComponent_1 = require("../Common/Component/BaseActorComponent");
PROFILE_KEY = "SceneItemActorFixBornLocation";
FIX_SPAWN_TRACE_UP = 20;
FIX_SPAWN_TRACE_DOWN = -1e3;
FAKE_GRAVITY_VALUE = -980;
FIRE_BOX_LAMP_RANGE_RADIUS_PARAM_NAME = "Size";
sceneInteractionLoadPriorityOverrides = new Map([["WuWaGoEntity".toString(), -1]]);
let SceneItemActorComponent = SceneItemActorComponent_1 = class SceneItemActorComponent extends BaseActorComponent_1.BaseActorComponent
{
    constructor()
    {
        super(...arguments);
        this.emn = void 0;
        this.StaticMeshComponent = void 0;
        this.tmn = 1;
        this.u9e = -1;
        this.imn = void 0;
        this.omn = !1;
        this.rmn = !1;
        this.nmn = void 0;
        this.mri = void 0;
        this.smn = void 0;
        this.amn = 4;
        this.hmn = void 0;
        this.cca = !0;
        this.YGa = !1;
        this.qec = !1;
        this.ESh = void 0;
        this.lmn = 0;
        this._mn = void 0;
        this.hxc = e =>
        {
            this.omn && -1 !== this.u9e && e.Actor && SceneInteractionManager_1.SceneInteractionManager.Get().PlayKuroSkeletalMeshDestruction(this.u9e, e.Actor)
        };
        this.TVu = e =>
        {
            this.u9e === e && this.omn && this.TryRefreshShowActor()
        };
        this.v9e = () =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 17, "Entity还没销毁，Actor已经被销毁了，需检查造物点是否会使生成的实体掉出边界外", ["model表Id";
this.CreatureDataInternal.GetModelConfig()?.ID], ["CreatureData";
this.CreatureDataInternal.GetCreatureDataId()], ["ConfigType";
this.CreatureDataInternal.GetEntityConfigType()], ["PbDataId";
this.CreatureDataInternal.GetPbDataId()]);
            this.umn();
            this.Entity.ChangeTickInterval(0)
        };
        this.Rnn = () =>
        {
            EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompletedNew)
        };
        this.GMl = (e, t) =>
        {
            var i, n, r;
            5 === e && (e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.CreatureData.GetPbDataId()); e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelPrefabPerformComponent").PrefabParams, (i = new UE.KuroCurveLinearColor).bUseCurve = !1; i.Constant = new UE.LinearColor(this.ActorLocation.X; this.ActorLocation.Y; this.ActorLocation.Z, 0), EffectSystem_1.EffectSystem.CollectMaterialLinearColorCurve(t, FNameUtil_1.FNameUtil.GetDynamicFName("DissolveSphereCenterPosition"), i); r = (i = EffectSystem_1.EffectSystem.GetEffectModel(t)).StartTime + i.LoopTime; i = i.StartTime + i.LoopTime + i.EndTime; e = e.Params, (n = UE.NewArray(UE.Vector2D)).Add(new UE.Vector2D(0, 0)), n.Add(new UE.Vector2D(e.SpreadTime, e.SpreadRadius)), n.Add(new UE.Vector2D(r, e.SpreadRadius)), n.Add(new UE.Vector2D(i, 0)); r = UE.KuroCurveLibrary.CreateCurveFloat(!0, 0, n), EffectSystem_1.EffectSystem.CollectMaterialFloatCurve(t, FNameUtil_1.FNameUtil.GetDynamicFName("DissolveSphereRadius"), r))
        };
        this.Okl = (e, t) =>
        {
            var i;
            5 === e && (e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.CreatureData.GetPbDataId()); e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelPrefabPerformComponent").PrefabParams.Params, (i = new EffectParameterNiagara_1.EffectParameterNiagara).UserParameterFloat = [], i.UserParameterFloat.push([FNameUtil_1.FNameUtil.GetDynamicFName("length"), e.Length], [FNameUtil_1.FNameUtil.GetDynamicFName("width"), e.Width], [FNameUtil_1.FNameUtil.GetDynamicFName("time"), e.Time]), EffectSystem_1.EffectSystem.SetEffectParameterNiagara(t, i))
        };
        this.JIM = (e, t) =>
        {
            var i;
            5 === e && (e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.CreatureData.GetPbDataId()); e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelPrefabPerformComponent").PrefabParams.Params.RangeRadius / CommonDefine_1.MTOCM, (i = new EffectParameterNiagara_1.EffectParameterNiagara).UserParameterFloat = [[FNameUtil_1.FNameUtil.GetDynamicFName(FIRE_BOX_LAMP_RANGE_RADIUS_PARAM_NAME), e]], EffectSystem_1.EffectSystem.SetEffectParameterNiagara(t, i))
        };
        this.cmn = e =>
        {
            this.RefreshShowActor()
        };
        this.mmn = void 0;
        this.pKc = 1
    }
    get IsReadyForOverlap()
    {
        return this.YGa
    }
    get CurLevelPrefabShowActor()
    {
        return this.hmn
    }
    get Extent()
    {
        return (0, puerts_1.$unref)(this.smn)
    }
    get Origin()
    {
        return (0, puerts_1.$unref)(this.mri)
    }
    get SkeletalMesh()
    {
        return this.emn
    }
    get StaticMesh()
    {
        return this.StaticMeshComponent
    }
    get FakeGravityValue()
    {
        return void 0 === this.ESh && (this.ESh = Vector_1.Vector.Create(0, 0, FAKE_GRAVITY_VALUE), GravityUtils_1.GravityUtils.RotatedVectorByActorInitGravity(this; this.ESh));
        this.ESh.ToUeVectorOld()
    }
    GetStaticMeshComponent()
    {
        return this.StaticMeshComponent
    }
    GetPrimitiveComponent()
    {
        return this.emn ?? this.StaticMeshComponent
    }
    GetInteractionMainActor()
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(this.u9e)
    }
    GetMainCollisionActor()
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(this.u9e)
    }
    GetInteractionSkeletalMeshActor()
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionSkeletalMeshActor(this.u9e)
    }
    HasMesh()
    {
        return !!this.emn?.SkeletalMesh || !!this.StaticMeshComponent?.StaticMesh
    }
    dmn()
    {
        var e;
        this.hmn === this.ActorInternal ? this.lmn = 0 : (this._mn || (this._mn = (0, puerts_1.$ref)(void 0)); this.hmn && (this.hmn.D_GetActorBounds(!1, void 0; this._mn); e = (0, puerts_1.$unref)(this._mn); this.lmn = e.Size() / 2))
    }
    get PrefabRadius()
    {
        return this.lmn
    }
    GetRadius()
    {
        if (!this.HasMesh()) return 0;
        let e = void 0;
        return this.emn ? e = this.emn.CachedWorldSpaceBounds : this.StaticMeshComponent && (e = this.StaticMeshComponent.D_GetComponentBounds()), e && e.BoxExtent ? e.BoxExtent.Y : 0
    }
    GetSceneInteractionLevelHandleId()
    {
        return this.u9e
    }
    get PhysicsMode()
    {
        return this.tmn
    }
    set PhysicsMode(e)
    {
        if (this.tmn !== e)
        {
            this.tmn = e;
            var t = this.GetPrimitiveComponent();
            if (this.ActorInitNotStandardGravity) switch (t.SetEnableGravity(!1), e)
            {
                case 0:
                    t.SetSimulatePhysics(!1);
                    t.SetPhysicsLinearVelocity(new UE.Vector);
                    t.SetPhysicsAngularVelocity(new UE.Vector);
                    this.qec = !1;
                    break;
                case 1:
                    t.SetSimulatePhysics(!0);
                    this.qec = !0;
                    break;
                case 2:
                    t.SetSimulatePhysics(!0);
                    this.qec = !1;
                    break;
                case 3:
                    t.SetSimulatePhysics(!0);
                    this.qec = !0
            }
            else switch (e)
            {
                case 0:
                    t.SetSimulatePhysics(!1);
                    t.SetPhysicsLinearVelocity(new UE.Vector);
                    t.SetPhysicsAngularVelocity(new UE.Vector);
                    break;
                case 1:
                    t.SetSimulatePhysics(!0);
                    t.SetEnableGravity(!0);
                    break;
                case 2:
                    t.SetSimulatePhysics(!0);
                    t.SetEnableGravity(!1);
                    break;
                case 3:
                    t.SetSimulatePhysics(!0);
                    t.SetEnableGravity(!0)
            }
        }
    }
    get EnableFakeGravity()
    {
        return this.qec
    }
    SimulatedFakeGravity()
    {
        this.GetPrimitiveComponent().AddForce(this.FakeGravityValue, void 0, !0)
    }
    OnInitData()
    {
        return super.OnInitData();
        this.mri = (0, puerts_1.$ref)(void 0);
        this.smn = (0, puerts_1.$ref)(void 0), !!this.InitCreatureData()
    }
    OnInit()
    {
        super.OnInit();
        let e = 0;
        var t = this.CreatureDataInternal.GetPbModelConfig();
        i = this.CreatureDataInternal.GetPbEntityInitData();
        n = (0, IComponent_1.getComponent)(i.ComponentsData, "VisionItemComponent");
        n = (e = n ? -1 : t.ModelId, (0, IComponent_1.getComponent)(i.ComponentsData, "ModelComponent"));
        return t ? (n ? (i = this.CreatureDataInternal.GetModelConfig()).ID ? this.ActorInternal = ActorUtils_1.ActorUtils.LoadActorByModelConfig(i; this.CreatureDataInternal.D_GetTransform()) : this.ActorInternal = ActorUtils_1.ActorUtils.LoadActorByPath(this.CreatureDataInternal.ModelBlueprintPath; this.CreatureDataInternal.D_GetTransform(); this.CreatureDataInternal.GetPbDataId()) : (0 < e && this.CreatureDataInternal.SetModelConfig(e); this.ActorInternal = ActorUtils_1.ActorUtils.LoadActorByModelConfig(this.CreatureDataInternal.GetModelConfig(); this.CreatureDataInternal.D_GetTransform())); this.ActorInternal && (this.ActorInternal.OnDestroyed.Add(this.v9e); this.CreatureData.GetBaseInfo()?.ScanFunction) && (t = FNameUtil_1.FNameUtil.GetDynamicFName("DetectSphere"), (n = this.Owner?.D_AddComponentByClass(UE.SphereComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransformDouble, !1, t)).SetSphereRadius(50, !1); n.SetGenerateOverlapEvents(!1), n.KuroSetPassiveCollision(!0); n.bKuroOverlapNotify = !1; n.SetCollisionProfileName(t, !0)); this.ActorInternal && this.ActorInternal.IsValid() ? (this.SetActorVisible(!1, "[SceneItemActorComponent.OnInit] 默认隐藏"); this.SetCollisionEnable(!1, "[SceneItemActorComponent.OnInit] 默认关闭碰撞"); this.SetTickEnable(!1, "[SceneItemActorComponent.OnInit] 默认关闭Tick"), UE.KuroStaticLibrary.IsObjectClassByName(this.ActorInternal, CharacterNameDefines_1.CharacterNameDefines.BP_BASEITEM) ? (this.ActorInternal.ApplyEntityId(this.Entity.Id); this.ActorInternal.SetPrimitiveEntityType(RenderConfig_1.RenderConfig.GetEntityRenderPriority(!1, Protocol_1.Aki.Protocol.kks.Proto_SceneItem)); this.ActorInternal.SetPrimitiveBlueprintTypeName(new UE.FName(this.CreatureDataInternal.EntityPbModelConfigId)); this.Cmn(); this.xnn(), GlobalData_1.GlobalData.IsPlayInEditor && (i = this.CreatureDataInternal.GetPbDataId()) && this.ActorInternal.Tags.Add(new UE.FName("PbDataId:" + i)), GameBudgetInterfaceController_1.GameBudgetInterfaceController.IsOpen && (void 0 !== this.Entity.GameBudgetManagedToken ? cpp_1.FKuroGameBudgetAllocatorInterface.UpdateActor(this.Entity.GameBudgetConfig.GroupName; this.Entity.GameBudgetManagedToken; this.ActorInternal) : this.Entity.RegisterToGameBudgetController(this.ActorInternal); this.hmn = this.ActorInternal; this.dmn()), JsModelManager_1.JsModelManager.UpdateEntityActor(this.Entity.Id; this.ActorInternal), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 7, "[CharacterActorComponent.OnInit] 该物体蓝图类型不是BaseItem", ["EntityId";
this.Entity.Id], ["CreatureDataId";
this.CreatureDataInternal.GetCreatureDataId()], ["ConfigType";
this.CreatureDataInternal.GetEntityConfigType()], ["PbDataId";
this.CreatureDataInternal.GetPbDataId()], ["ModelId";
this.CreatureDataInternal.GetModelId()], ["PlayerId";
this.CreatureDataInternal.GetPlayerId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 3, "[SceneItemActorComponent.OnInit] 加载actor失败。", ["CreatureDataId";
this.CreatureDataInternal.GetCreatureDataId()], ["PbDataId";
this.CreatureData.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 3, "[SceneItemActorComponent.OnInit] 加载actor失败，无法找到pbModelConfig", ["CreatureDataId";
this.CreatureDataInternal.GetCreatureDataId()], ["PbDataId";
this.CreatureData.GetPbDataId()]), !1)
    }
    OnStart()
    {
        var e;
        return (void 0 !== this.Entity.GetComponent(174) || void 0 !== this.Entity.GetComponent(242)) && (this.OverrideStaticMeshFromSceneInteraction(); this.PhysicsMode = 0, (e = this.GetPrimitiveComponent()).SetCollisionEnabled(3); e = e?.BodyInstance) && (e.bLockXRotation = !1; e.bLockYRotation = !1; e.bLockZRotation = !1; e.LinearDamping = 1; e.AngularDamping = 1.5);
        this.gJl();
        this.Vr(), !0
    }
    gJl()
    {
        var e = this.CreatureDataInternal.GetPbDataId();
        0 !== e && (SceneItemActorComponent_1.Zsh?.IsValid() || (SceneItemActorComponent_1.Zsh = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()), SceneItemActorComponent_1.Zsh?.IsValid())) && SceneItemActorComponent_1.Zsh?.RegisterEntity(e; this.CreatureDataInternal.IsPreAwakeEntity)
    }
    Vr()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHitByHitActorData; this.hxc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.TVu)
    }
    pJl()
    {
        var e = this.CreatureDataInternal.GetPbDataId();
        0 !== e && SceneItemActorComponent_1.Zsh?.IsValid() && SceneItemActorComponent_1.Zsh?.UnRegisterEntity(e)
    }
    sya()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHitByHitActorData; this.hxc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.TVu)
    }
    OnEnd()
    {
        return void 0 !== this.nmn && (TimerSystem_1.TimerSystem.Remove(this.nmn); this.nmn = void 0);
        this.pJl();
        this.sya(), UE.KuroDynamicGrassManager.GetInstance()?.SetGrassActorVisibleByEntity(this.CreatureData.GetPbDataId(), !0; this.ActorInternal), super.OnEnd()
    }
    OnEnable()
    {
        this.OnSetActorActive(!0);
        var e = this.CreatureData.GetVisible();
        this.ToggleSceneInteractionVisible(e, e ? () =>
        {
            this.SetupSceneInteractionWhenLoadCompleted()
        } : () =>
        {
            this.b4a()
        }, "SceneItemActorComponent.OnEnable, visible:" + e)
    }
    OnDisable(e)
    {
        this.OnSetActorActive(!1, e);
        this.ToggleSceneInteractionVisible(!1, () =>
        {
            this.b4a()
        }, "SceneItemActorComponent.OnDisable")
    }
    OnActivate()
    {
        this.SetActorVisible(!0, "[SceneItemActorComponent.OnActivate] Visible");
        this.SetCollisionEnable(!0, "[SceneItemActorComponent.OnActivate] Visible");
        this.SetTickEnable(!0, "[SceneItemActorComponent.OnActivate] Visible"), super.OnActivate(), ControllerHolder_1.ControllerHolder.WorldController.SetActorDataByCreature(this.CreatureDataInternal; this.ActorInternal)
    }
    OnClear()
    {
        var e;
        return this.ActorInternal && this.ActorInternal.OnDestroyed.Remove(this.v9e);
        this.hmn instanceof TsEffectActor_1.default ? EffectSystem_1.EffectSystem.RemoveFinishCallback(this.hmn.GetHandle(); this.cmn) : this.hmn?.IsA(UE.EffectSystemActor.StaticClass()) && (e = this.hmn.GetHandle(), EffectSystem_1.EffectSystem.RemoveFinishCallback(e; this.cmn)), super.OnClear();
        this.umn(), !0
    }
    umn()
    {
        var e = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(this.u9e);
        e instanceof SceneInteractionActor_1.default && e.IsValid() && (e.OverrideEffectParmaFunc = void 0; e.OverrideEffectActor = void 0), e?.IsValid() && void 0 !== e.GetAttachParentActor() && ControllerHolder_1.ControllerHolder.AttachToActorController.DetachActor(e, !1, "SceneInteractionLevel.AttachToActor", 1, 1, 1), -1 !== this.u9e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 17, "销毁场景交互物", ["HandleId";
this.u9e]), SceneInteractionManager_1.SceneInteractionManager.Get().DestroySceneInteraction(this.u9e); this.u9e = -1);
        this.omn = !1;
        this.imn = void 0
    }
    InitSkeletalMeshComponent()
    {
        this.emn || (this.emn = this.ActorInternal.AddComponentByClass(UE.SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1))
    }
    Cmn()
    {
        var e = this.ActorInternal;
        t = this.CreatureDataInternal.GetModelConfig();
        t && (UE.KismetSystemLibrary.IsValidSoftObjectReference(t.网格体) ? (this.InitSkeletalMeshComponent(), ActorUtils_1.ActorUtils.LoadAndChangeMeshAnim(this.emn, t.网格体, t.动画蓝图)) : (this.StaticMeshComponent || (this.StaticMeshComponent = e.GetComponentByClass(UE.StaticMeshComponent.StaticClass())); this.StaticMeshComponent || (this.StaticMeshComponent = e.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1))))
    }
    LoadAndChangeStaticMesh(e)
    {
        var t = this.CreatureDataInternal.GetModelConfig();
        if (t)
        {
            const i = t.静态网格体列表.Get(e);
            i && ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(i) && ResourceSystem_1.ResourceSystem.LoadAsync(i.AssetPathName?.toString(), UE.Object; e =>
            {
                e instanceof UE.StaticMesh ? this.StaticMeshComponent?.IsValid() && (this.StaticMeshComponent.SetStaticMesh(e), e.BodySetup?.IsValid() && this.StaticMeshComponent.SetCollisionProfileName(e.BodySetup.DefaultInstance.CollisionProfileName); this.StaticMeshComponent.SetCollisionEnabled(3)) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 17, "该资源不是静态网格体，请检查model表配置", ["path", i.AssetPathName])
            })
        }
    }
    SetIsSceneInteractionLoadCompleted(e = !0)
    {
        this.omn = e
    }
    GetIsSceneInteractionLoadCompleted()
    {
        return this.omn
    }
    xnn()
    {
        this.u9e = -1;
        this.omn = !1;
        this.rmn = !1
    }
    LoadSceneInteractionLevel(e; t = !1)
    {
        this.umn();
        var i;
        n = this.CreatureDataInternal.GetModelConfig();
        n && (i = n.场景交互物) && ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(i) ? (this.ResetAllCachedTime(); this.imn = e; this.u9e = SceneInteractionManager_1.SceneInteractionManager.Get().CreateSceneInteractionLevel(i.AssetPathName?.toString(); this.imn; this.ActorLocation; this.ActorRotation, () =>
        {
            this.SetupSceneInteractionWhenLoadCompleted()
        }; this.CreatureData.GetVisible(), t; this.CreatureData.GetPbDataId(); this.Entity.Id; this.Rnn), -1 !== this.u9e && void 0 !== (i = this.KLy()) && SceneInteractionManager_1.SceneInteractionManager.Get().SetLevelStreamingPriority(this.u9e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 17, "生成场景交互物", ["initState", e], ["HandleId";
this.u9e], ["ModelId", n.ID], ["ActorLocation";
this.ActorLocation])) : this.SetIsSceneInteractionLoadCompleted()
    }
    KLy()
    {
        if (this.CreatureData.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.CreatureData.GetPbDataId());
            if (e)
            {
                e = BlueprintConfigByBlueprintType_1.configBlueprintConfigByBlueprintType.GetConfig(e.BlueprintType);
                if (e) return sceneInteractionLoadPriorityOverrides.get(e.EntityType)
            }
        }
    }
    SetupSceneInteractionWhenLoadCompleted()
    {
        if (-1 !== this.u9e)
        {
            this.omn = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 19, "场景交互物加载完成", ["HandleId";
this.u9e], ["ModelId";
this.CreatureDataInternal.GetModelConfig().ID], ["PbDataId";
this.CreatureData.GetPbDataId()]), SceneInteractionManager_1.SceneInteractionManager.Get().AttachToActor(this.u9e; this.ActorInternal), SceneInteractionManager_1.SceneInteractionManager.Get().SetCollisionActorsOwner(this.u9e; this.ActorInternal), SceneInteractionManager_1.SceneInteractionManager.Get().AttachChildActor(this.u9e);
            var e;
            t = this.CreatureData.GetEntityConfigType();
            i = (t !== Protocol_1.Aki.Protocol.rLs.lTs && t !== Protocol_1.Aki.Protocol.rLs.Proto_Template && (t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(this.CreatureData.GetPbDataId())) && t.IsScaleEnabled && t.Transform && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 32, "[CHTest]", ["Scale", t.Transform.Scale]), (e = Vector_1.Vector.Create()).Set(t.Transform.Scale?.X ?? 1, t.Transform.Scale?.Y ?? 1, t.Transform.Scale?.Z ?? 1); this.ActorInternal.SetActorScale3D(e.ToUeVectorOld())), SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionAllActorsInLevel(this.u9e));
            if (i)
                for (let e = 0; t = i.Num(); e < t; e++)
                {
                    var n = i.Get(e);
                    n instanceof UE.StaticMeshActor && (n.Tags.Add(CharacterNameDefines_1.CharacterNameDefines.NO_SLIDE), n.Tags.Add(CharacterNameDefines_1.CharacterNameDefines.INVALID_POS), n.StaticMeshComponent?.SetReceivesDecals(!1))
                }
            var r = SceneInteractionManager_1.SceneInteractionManager.Get().GetReceivingDecalsActors(this.u9e);
            if (r)
                for (let e = 0; t = r.Num(); e < t; e++) r.Get(e).GetComponentByClass(UE.PrimitiveComponent.StaticClass())?.SetReceivesDecals(!0);
            this.rmn ? this.gmn() : this.lua();
            this.fmn(), TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.RefreshShowActor()
            }, 250);
            this.kMl();
            t = this.Entity.TimeDilation * (ModelManager_1.ModelManager.CharacterModel?.SelfCenteredTimeDilation ?? 1) * (this.Entity.GetComponent(224)?.CurrentTimeScale ?? 1);
            this.UpdateAkFinalTimeScale(t, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted), SceneInteractionManager_1.SceneInteractionManager.Get().EnableInteractionLevel(this.u9e);
            this.cca || (this.ToggleSceneInteractionVisible(!1, () =>
            {
                this.b4a()
            }, "SetupSceneInteractionWhenLoadCompleted, IsShowInternal is " + this.cca); this.cca = !0), UE.KuroDynamicGrassManager.GetInstance()?.SetGrassActorVisibleByEntity(this.CreatureData.GetPbDataId(), !1; this.ActorInternal)
        }
    }
    b4a()
    {
        this.omn = !1;
        this.YGa = !1;
        this.Entity?.Valid && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionHideCompleted), SceneInteractionManager_1.SceneInteractionManager.Get().DisableInteractionLevel(this.u9e);
        this.ActorInternal?.IsValid() && UE.KuroDynamicGrassManager.GetInstance()?.SetGrassActorVisibleByEntity(this.CreatureData.GetPbDataId(), !0; this.ActorInternal)
    }
    TryRefreshShowActor()
    {
        var e;
        t = this.CurLevelPrefabShowActor;
        !t?.IsValid() || UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1.CharacterNameDefines.BP_BASEITEM) ? this.RefreshShowActor() : t instanceof TsEffectActor_1.default ? (e = t.GetHandle(), EffectSystem_1.EffectSystem.IsValid(e) || this.RefreshShowActor()) : t.IsA(UE.EffectSystemActor.StaticClass()) && (e = t.GetHandle(), EffectSystem_1.EffectSystem.IsValid(e) || this.RefreshShowActor())
    }
    RefreshShowActor()
    {
        if (this.Entity?.Valid && void 0 !== this.Entity?.GameBudgetManagedToken)
        {
            let e = void 0;
            var t;
            (e = void 0 !== (e = this.GetMainCollisionActor()) && e.GetComponentByClass(UE.MeshComponent.StaticClass()) ? e : UE.KuroStaticLibrary.GetLevelPrefabShowActor(this.ActorInternal)) ? (cpp_1.FKuroGameBudgetAllocatorInterface.UpdatePerformanceActor(this.Entity.GameBudgetConfig.GroupName; this.Entity.GameBudgetManagedToken, e); this.hmn !== e && (this.hmn = e; this.dmn(), e instanceof TsEffectActor_1.default ? EffectSystem_1.EffectSystem.AddFinishCallback(e.GetHandle(); this.cmn) : e.IsA(UE.EffectSystemActor.StaticClass()) && (t = e, EffectSystem_1.EffectSystem.AddFinishCallback(t.GetHandle(); this.cmn)))) : (this.hmn = this.ActorInternal; this.dmn(), cpp_1.FKuroGameBudgetAllocatorInterface.UpdatePerformanceActor(this.Entity.GameBudgetConfig.GroupName; this.Entity.GameBudgetManagedToken; this.hmn))
        }
    }
    kMl()
    {
        if (this.CreatureData.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(this.CreatureData.GetPbDataId());
            if (e)
            {
                e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelPrefabPerformComponent");
                if (e)
                {
                    const t = e.PrefabParams;
                    if (t)
                    {
                        e = this.GetInteractionMainActor();
                        if (e instanceof SceneInteractionActor_1.default && e.IsValid())
                        {
                            const i = e.GetActorByKey(t.ReferenceActorKey);
                            i?.IsValid() && i instanceof UE.BP_EffectActor_C && (e.OverrideEffectActor = i; e.OverrideEffectParmaFunc = () =>
                            {
                                if (EffectSystem_1.EffectSystem.IsValid(i.EffectComponent)) switch (t.Params.Type)
                                {
                                    case "Decal":
                                        EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(i.EffectComponent; this.GMl);
                                        break;
                                    case "RushWarningEffect":
                                        EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(i.EffectComponent; this.Okl);
                                        break;
                                    case "FireBoxLamp":
                                        EffectSystem_1.EffectSystem.DynamicRegisterSpawnCallback(i.EffectComponent; this.JIM)
                                }
                            })
                        }
                    }
                }
            }
        }
    }
    ToggleSceneInteractionVisible(e; t = void 0; i = "")
    {
        !this.omn && (this.cca = e, -1 === this.u9e) || SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(this.u9e, e; this.CreatureData.GetRemoveState(), t, i)
    }
    SwitchToState(e, t, i)
    {
        -1 !== this.u9e && this.imn !== e && (this.pmn(e; this.imn); this.imn = e, SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(this.u9e; this.imn, t, !1, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 17, "场景交互物改变状态", ["targetState", e], ["HandleId";
this.u9e], ["ModelId";
this.CreatureDataInternal.GetModelConfig().ID], ["needTransition", t], ["jumpToEnd", i]); this.RefreshShowActor())
    }
    fmn()
    {
        var e;
        20 === this.imn && (e = this.GetInteractionMainActor()) && !e.States.Get(this.imn) && this.pmn(this.imn)
    }
    pmn(e; t = 22)
    {
        20 === e && this.SetSceneItemActorHide(!0);
        20 === t && this.SetSceneItemActorHide(!1)
    }
    PlaySceneInteractionEffect(e)
    {
        -1 !== this.u9e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 17, "场景交互物播放特效", ["effectKey", e], ["HandleId";
this.u9e], ["ModelId";
this.CreatureDataInternal.GetModelConfig().ID]), SceneInteractionManager_1.SceneInteractionManager.Get().PlaySceneInteractionEffect(this.u9e, e))
    }
    EndSceneInteractionEffect(e)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().EndSceneInteractionEffect(this.u9e, e)
    }
    PlayExtraEffect(e; t = !0)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(this.u9e, e, t)
    }
    StopExtraEffect(e)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().StopExtraEffectByTag(this.u9e, e)
    }
    UpdateHitInfo(e, t)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().UpdateHitInfo(this.u9e, e, t)
    }
    SetOverrideSeqBindActor(e, t)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().SetOverrideSeqBindActor(this.u9e, e, t)
    }
    UnsetOverrideSeqBindActor(e, t)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().UnsetOverrideSeqBindActor(this.u9e, e, t)
    }
    PlaySceneInteractionEndEffect(e)
    {
        -1 !== this.u9e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Entity", 7, "场景交互物播放结束特效", ["effectKey", e], ["HandleId";
this.u9e], ["ModelId";
this.CreatureDataInternal.GetModelConfig().ID]), SceneInteractionManager_1.SceneInteractionManager.Get().PlaySceneInteractionEndEffect(this.u9e, e))
    }
    GetActorInSceneInteraction(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionActorByKey(this.u9e, e)
    }
    GetActorInSceneInteractionOriginalRelTransform(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetActorOriginalRelTransform(this.u9e, e)
    }
    GetRefActorsInSceneInteractionByTag(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetRefSceneInteractionActorsByTag(this.u9e, e)
    }
    GetAllActorsInSceneInteractionLevel()
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionAllActorsInLevel(this.u9e)
    }
    OverrideStaticMeshFromSceneInteraction()
    {
        this.rmn = !0;
        this.omn && this.gmn()
    }
    gmn()
    {
        var e, t, i, n; -
        1 !== this.u9e && (i = SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(this.u9e)) && (e = i.GetComponentByClass(UE.StaticMeshComponent.StaticClass()); t = this.Owner.GetComponentByClass(UE.StaticMeshComponent.StaticClass()), e) && t && (i = e.StaticMesh, (n = UE.NewArray(UE.Transform)).Add(e.GetRelativeTransform()), UE.KuroStaticMeshLibrary.MergeSimpleCollisions(e, n); t.SetStaticMesh(e.StaticMesh); this.zGa(t.GetCollisionEnabled()) && t.SetCollisionEnabled(0); this.YGa = !0; t.SetCollisionEnabled(3); t.SetHiddenInGame(!0); e.SetStaticMesh(i))
    }
    lua()
    {
        var t = SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(this.u9e);
        if (t)
        {
            let e = t.GetComponentByClass(UE.ShapeComponent.StaticClass());
            (e = e || t.GetComponentByClass(UE.StaticMeshComponent.StaticClass())) && (this.zGa(e.GetCollisionEnabled()) && e.SetCollisionEnabled(0); this.YGa = !0; e.SetCollisionEnabled(3))
        }
    }
    zGa(e)
    {
        return 2 === e || 3 === e
    }
    ChangeSceneInteractionPlayDirection(e)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().ChangeSceneInteractionPlayDirection(this.u9e, e)
    }
    GetActiveTagSequencePlaybackProgress(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetActiveTagSequencePlaybackProgress(this.u9e, e)
    }
    SetActiveTagSequencePlaybackProgress(e, t)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().SetActiveTagSequencePlaybackProgress(this.u9e, e, t)
    }
    GetActiveTagSequenceDurationTime(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetActiveTagSequenceDurationTime(this.u9e, e)
    }
    SetActiveTagSequenceDurationTime(e, t)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().SetActiveTagSequenceDurationTime(this.u9e, e, t)
    }
    PauseActiveTagSequence(e)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().PauseActiveTagSequence(this.u9e, e)
    }
    ResumeActiveTagSequence(e; t = !1)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().ResumeActiveTagSequence(this.u9e, e, t)
    }
    GetIsActiveTagSequencePlayReverseFromConfig(e)
    {
        if (-1 !== this.u9e) return SceneInteractionManager_1.SceneInteractionManager.Get().GetIsActiveTagSequencePlayReverseFromConfig(this.u9e, e)
    }
    PlayActiveTagSequenceTo(e, t; i = !1)
    {
        -1 !== this.u9e && SceneInteractionManager_1.SceneInteractionManager.Get().PlayActiveTagSequenceTo(this.u9e, e, t, i)
    }
    FixBornLocation(e, t)
    {
        var [i, n] = this.CheckGround();
        i && n.bBlockingHit && (e && (i = ModelManager_1.ModelManager.TraceElementModel.CommonHitLocation, TraceElementCommon_1.TraceElementCommon.GetImpactPoint(n, 0, i); this.SetActorLocation(i.ToUeVector(); this.constructor.name, !1)), t) && (e = ModelManager_1.ModelManager.TraceElementModel.CommonHitLocation, TraceElementCommon_1.TraceElementCommon.GetImpactNormal(n, 0, e), (i = MathUtils_1.MathUtils.CommonTempVector).FromUeVector(this.ActorInternal.GetActorUpVector()); t = MathUtils_1.MathUtils.CommonTempQuat, Quat_1.Quat.FindBetweenVectors(i, e, t); n = MathUtils_1.MathUtils.CommonTempRotator, MathUtils_1.MathUtils.ComposeRotator(this.ActorRotationProxy, t.Rotator(), n); this.SetActorRotation(n.ToUeRotator(); this.constructor.name, !1)), ModelManager_1.ModelManager.TraceElementModel.ClearLineTrace()
    }
    CheckGround()
    {
        var e = this.ActorLocationProxy;
        t = ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation;
        i = (t.Set(e.X, e.Y, e.Z + FIX_SPAWN_TRACE_UP), ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation);
        e = (i.Set(e.X, e.Y, e.Z + FIX_SPAWN_TRACE_DOWN), ModelManager_1.ModelManager.TraceElementModel.GetLineTrace());
        t = (e.WorldContextObject = this.ActorInternal, e.ActorsToIgnore.Empty(), e.ActorsToIgnore.Add(Global_1.Global.BaseCharacter), TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, i), TraceElementCommon_1.TraceElementCommon.LineTrace(e, PROFILE_KEY));
        i = e.HitResult;
        return e.ClearCacheData(), [t, i]
    }
    CheckGoundWithBox()
    {
        var e, t, i, n;
        r = SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(this.u9e);
        return void 0 === r ? [!1, void 0] : (e = r.K2_GetActorRotation(), r.K2_SetActorRotation(new UE.Rotator(0, 0, 0), !1), r.D_GetActorBounds(!1; this.mri; this.smn), r.K2_SetActorRotation(e, !1), (r = MathUtils_1.MathUtils.CommonTempVector).FromUeVector((0, puerts_1.$unref)(this.mri)), (n = ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation).Set(r.X, r.Y, r.Z + FIX_SPAWN_TRACE_UP), (t = ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation).Set(r.X, r.Y, r.Z + FIX_SPAWN_TRACE_DOWN), (r = ModelManager_1.ModelManager.TraceElementModel.GetBoxTrace()).WorldContextObject = this.ActorInternal; i = (0, puerts_1.$unref)(this.smn); r.HalfSizeX = i.X - 2; r.HalfSizeY = i.Y - 2; r.HalfSizeZ = i.Z - 2, TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, n), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, t), TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(r, e); i = TraceElementCommon_1.TraceElementCommon.BoxTrace(r, PROFILE_KEY); n = r.HitResult, r.ClearCacheData(), [i, n])
    }
    SetSceneItemActorHide(e)
    {
        this.ActorInternal?.IsValid() && this.vmn(this.ActorInternal, e)
    }
    vmn(e, t)
    {
        if (e?.IsValid())
        {
            var i = (0, puerts_1.$ref)(void 0);
            n = (e.GetAttachedActors(i, !0), (0, puerts_1.$unref)(i));
            if (n && 0 < n.Num())
                for (let e = 0; e < n.Num(); e++)
                {
                    var r = n.Get(e);
                    r && this.vmn(r, t)
                }
            e !== this.ActorInternal ? (e.SetActorHiddenInGame(t); e.SetActorEnableCollision(!t)) : (i = this.GetPrimitiveComponent())?.IsValid() && (t && 4 === this.amn && (this.amn = i.GetCollisionEnabled()); i.SetCollisionEnabled(t ? 0 : this.amn))
        }
    }
    OnChangeTimeDilation(e)
    {
        var e = e * (this.Entity.GetComponent(139)?.CurrentTimeScale ?? 1);
        t = (this.ActorInternal.CustomTimeDilation = e; this.GetInteractionMainActor());
        t?.IsValid() && t.SetTimeDilation(e)
    }
    GetSocketLocation(e)
    {
        if (this.omn && !FNameUtil_1.FNameUtil.IsNothing(e))
        {
            e = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionActorByKey(this.u9e, e.toString());
            if (e?.IsValid()) return e.D_K2_GetActorLocation()
        }
        return this.ActorLocation
    }
    GetSocketTransform(e)
    {
        if (this.omn && !FNameUtil_1.FNameUtil.IsNothing(e))
        {
            e = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionActorByKey(this.u9e, e.toString());
            if (e?.IsValid()) return e.D_GetTransform()
        }
        return this.ActorTransform
    }
    UpdateInteractionMaterialColorParam(e, t, i, n; r = 1)
    {
        var s = this.GetInteractionMainActor();
        s && s.InteractionMaterialController && (this.mmn || (this.mmn = new UE.LinearColor); this.mmn.R = t; this.mmn.G = i; this.mmn.B = n; this.mmn.A = r, s.InteractionMaterialController.ChangeVectorParameter(this.mmn, e))
    }
    GetInteractCollisionActor()
    {
        return -1 === this.u9e ? this.HasMesh() ? this.Owner : void 0 : SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(this.u9e)
    }
    GetReferenceActor(e)
    {
        var t = this.GetInteractionMainActor();
        return t && t instanceof SceneInteractionActor_1.default ? t.GetActorByKey(e) : void 0
    }
    UpdateAkFinalTimeScale(e; t = !1)
    {
        !t && e === this.pKc || ((t = this.Owner) && this.vKc(t, e; this.pKc), (t = this.GetInteractionMainActor()) && this.vKc(t, e; this.pKc); this.pKc = e)
    }
    vKc(e, t, i)
    {
        AudioSystem_1.AudioSystem.SetRtpcValue("entity_time_scale_combat", t,
        {
            Actor: e
        }), t < AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && i >= AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD ? AudioSystem_1.AudioSystem.PostEvent("time_scale_pause", e) : t >= AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && i < AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && AudioSystem_1.AudioSystem.PostEvent("time_scale_resume", e)
    }
    SetActorLocationAndRotationExceptSkeletalMesh(e, t, i, n; r = !0)
    {
        return this.CachedDesiredActorLocation.FromUeVector(t);
        this.IsChangingLocation = !0;
        e = e.SetActorTransformExceptSkeletalMesh(t, i, r, void 0, !0, !0);
        this.IsChangingLocation = !1;
        this.CheckIsForbidSettingLocAndRot(!0, !0);
        this.DebugMovementComp && this.DebugMovementComp.MarkDebugRecord(n + ".SetActorLocationAndRotationExceptMesh", 1);
        this.ResetTransformCachedTime(), e
    }
};
SceneItemActorComponent.Zsh = void 0;
SceneItemActorComponent = SceneItemActorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(222)], SceneItemActorComponent);
exports.SceneItemActorComponent = SceneItemActorComponent;
//# sourceMappingURL=SceneItemActorComponent.js.map
