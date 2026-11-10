"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r)
{
    var s;
    o = arguments.length;
    n = o < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (o < 3 ? s(n) : 3 < o ? s(e, i, n) : s(e, i)) || n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPerformComponent = exports.DEFUALT_DITHER_TIME = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
EnvironmentalPerceptionController_1 = require("../../../../World/Enviroment/EnvironmentalPerceptionController");
BasePerformComponent_1 = require("../../Common/Component/BasePerformComponent");
CharacterActorComponent_1 = require("../../Common/Component/CharacterActorComponent");
NpcMaterialController_1 = require("./NpcMaterialController");
DEFAULT_EXIT_SHOW_RANGE_OFFSET = (exports.DEFUALT_DITHER_TIME = 3e3, 500);
BLUEPRINT_FOOTPRINT_TRACE_PROFILE = "NpcPerformComponent_BlueprintFootprint";
DEFAULT_FOOTPRINT_HEIGHT_RADIUS_RATIO = .5;
let NpcPerformComponent = class NpcPerformComponent extends BasePerformComponent_1.BasePerformComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.Owner = void 0;
        this.IsBeingImpacted = !1;
        this.IsBeingAttacked = !1;
        this.CollisionStrength = 0;
        this.CollisionDirection = 0;
        this.CurAnimState = 0;
        this.IsMultiAnimState = !1;
        this.IsNoTransitionSwitch = !1;
        this.IsAnimStateSwitching = !1;
        this.WyS = new Set;
        this.VisibleDitherEvent = void 0;
        this.OverrideShowRange = 0;
        this.IsForceInShowRange = !1;
        this.IsNpcOutShowRangeInternal = !1;
        this.IsNpcVisible = !0;
        this.IsNpcFirstVisible = !0;
        this.IsNpcIgnoreCameraHideInternal = !1;
        this.CueHandles = new Set;
        this.MaterialController = void 0;
        this.G5M = void 0;
        this.O5M = void 0;
        this.q5M = TickSystem_1.TickSystem.InvalidId;
        this.B7M = void 0;
        this.N5M = 0;
        this.V5M = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinName));
        this.H5M = (0, puerts_1.$ref)(UE.NewArray(UE.KuroNpcFootprintEventData));
        this.j5M = new UE.KuroNpcFootprintEventData;
        this.$5M = Vector_1.Vector.Create();
        this.W5M = Vector_1.Vector.Create();
        this.IsPendingDestroy = !1;
        this.IsUseFixLocation = !1;
        this.DestroyVisibleDitherEvent = () =>
        {
            this.VisibleDitherEvent && (EnvironmentalPerceptionController_1.EnvironmentalPerceptionController.DestroyPlayerPerceptionEvent(this.VisibleDitherEvent); this.VisibleDitherEvent = void 0)
        };
        this.K5M = () =>
        {
            if (this.Active)
            {
                var t = this.G5M;
                e = this.AnimComp?.MainAnimInstance;
                if (t && e)
                {
                    e.GetActiveCurveNames(0; this.V5M);
                    var i = (0, puerts_1.$unref)(this.V5M);
                    r = (0, puerts_1.$unref)(this.H5M);
                    s = (r.Empty(), t.BoneTranslationCurves);
                    o = this.N5M;
                    for (let t = 0; t < s.Num();
                        ++t)
                    {
                        var n = s.Get(t);
                        i.Contains(n.CurveName) && e.GetCurveValue(n.CurveName) < o && this.Q5M(t, n.SourceBoneName, r)
                    }
                    0 < r.Num() && GlobalData_1.GlobalData.BpEventManager.触发NPC脚印事件.Broadcast(this.B7M; this.H5M)
                }
            }
        }
    }
    get IsForceUpdateSourceAnimation()
    {
        return 0 < this.WyS.size
    }
    get IsNpcIgnoreCameraHide()
    {
        return this.IsNpcIgnoreCameraHideInternal
    }
    get IsNpcOutShowRange()
    {
        return this.IsNpcOutShowRangeInternal
    }
    get IsVisibleToPlayer()
    {
        return this.IsNpcVisible
    }
    GetIsUseFixLocation()
    {
        return this.IsUseFixLocation
    }
    OnStart()
    {
        return super.OnStart();
        this.ActorComp = this.Entity.GetComponent(2);
        this.AnimComp = this.Entity.GetComponent(50);
        this.Owner = this.ActorComp.Owner;
        this.InitFromEntityData();
        this.MaterialController = new NpcMaterialController_1.NpcMaterialController(this.Entity), !0
    }
    OnActivate()
    {
        super.OnActivate();
        this.InitVisibleDitherCheck();
        this.IsUseFixLocation && this.FixNpcOnInitLocation()
    }
    OnEnd()
    {
        this.X5M();
        this.MaterialController?.Dispose();
        this.DestroyVisibleDitherEvent();
        var t = this.Entity.GetComponent(248);
        for (const e of this.CueHandles) t?.RemoveCueByHandle(e);
        return this.CueHandles.clear(), super.OnEnd(), !0
    }
    OnPlayerAttack()
    {}
    OnPlayerAttackBegin()
    {}
    OnPlayerAttackEnd()
    {}
    OnPlayerImpact()
    {}
    OnPlayerImpactBegin()
    {}
    OnPlayerImpactEnd()
    {}
    SetNpcShowState(t, e)
    {
        this.IsNpcOutShowRangeInternal === t && (this.IsNpcOutShowRangeInternal = !t; this.RefreshNpcDither(e))
    }
    TrySetNpcDither(t, e)
    {
        var i = this.ActorComp?.Actor?.DitherEffectController;
        i && !this.IsPendingDestroy && (t ? (this.IsNpcFirstVisible && ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && (this.IsNpcFirstVisible = !1; t = (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) ? Vector_1.Vector.Dist2D(t; this.ActorComp.ActorLocationProxy) : -1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("NPC", 51, "NPC首次显示", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["EntityId";
this.Entity.Id], ["CreatureId";
this.ActorComp?.CreatureData.GetCreatureDataId()], ["ShowRange";
this.GetNpcShowRange()], ["Dist", t], ["IsForce";
this.IsForceInShowRange]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcPerformComp] NPC显示", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["CreatureData";
this.ActorComp?.CreatureData.GetCreatureDataId()], ["Reason", e]), i.EnterAppearEffect(1, 1, !1); this.Entity.GetComponent(91)?.EnableHeadInfo(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcPerformComp] NPC隐藏", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["CreatureData";
this.ActorComp?.CreatureData.GetCreatureDataId()], ["Reason", e]), i.EnterDisappearEffect(1, 1, !1); this.Entity.GetComponent(91)?.EnableHeadInfo(!1)))
    }
    RefreshNpcDither(t)
    {
        var e = this.IsForceInShowRange || !this.IsNpcOutShowRange;
        this.IsNpcVisible !== e && (this.IsNpcVisible = e; this.TrySetNpcDither(e, t), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged, e))
    }
    SetForceInShowRange(t)
    {
        this.IsForceInShowRange !== t && (this.IsForceInShowRange = t; this.RefreshNpcDither("SetForceInShowRange"))
    }
    HandlePendingDestroy()
    {
        this.IsPendingDestroy = !0, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy);
        this.ActorComp.Actor.DitherEffectController?.EnterDisappearEffect(MathUtils_1.MathUtils.SecondToMillisecond / exports.DEFUALT_DITHER_TIME, 1, !1), TimerSystem_1.TimerSystem.Delay(() =>
        {
            ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity)
        }, exports.DEFUALT_DITHER_TIME)
    }
    InitVisibleDitherCheck()
    {
        this.SetNpcShowState(!1, "默认出生隐藏");
        this.ActorComp.Actor.DitherEffectController.ForceResetDither();
        this.SetForceInShowRange(ControllerHolder_1.ControllerHolder.NpcPerformController.ForceNpcDitherVisibleMap.has(this.ActorComp.CreatureData.GetPbDataId()));
        var t = this.GetNpcShowRange();
        e = t + DEFAULT_EXIT_SHOW_RANGE_OFFSET;
        i = this.Entity.GameBudgetManagedToken;
        this.VisibleDitherEvent = EnvironmentalPerceptionController_1.EnvironmentalPerceptionController.CreatePlayerPerceptionEvent();
        this.VisibleDitherEvent.Init(t, i, () =>
        {
            this.SetNpcShowState(!0, "感知进入")
        }, () =>
        {
            this.SetNpcShowState(!1, "感知离开")
        }; this.DestroyVisibleDitherEvent, void 0, e, void 0), i && cpp_1.FKuroPerceptionInterface.MarkElementDisable(i, !this.Entity.Active)
    }
    OnEnable()
    {
        super.OnEnable();
        this.Entity.GameBudgetManagedToken && cpp_1.FKuroPerceptionInterface.MarkElementDisable(this.Entity.GameBudgetManagedToken, !1)
    }
    OnDisable(t)
    {
        super.OnDisable(t);
        this.Entity.GameBudgetManagedToken && cpp_1.FKuroPerceptionInterface.MarkElementDisable(this.Entity.GameBudgetManagedToken, !0)
    }
    GetNpcShowRange()
    {
        return this.OverrideShowRange || UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.Kuro.NpcDisappearDistance")
    }
    FixNpcOnInitLocation()
    {
        MathUtils_1.MathUtils.CommonTempVector.DeepCopy(this.ActorComp.CreatureData.GetInitLocation());
        this.ActorComp.Actor.KuroSetMovementMode(
        {
            Mode: 5,
            Context: "[NpcPerformComponent.FixNpcOnInitLocation]"
        });
        this.ActorComp.SetActorLocation(MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), "NPC待机表演使用固定位置", !1);
        var t = this.Entity.GetComponent(201);
        e = this.Entity.GetComponent(131);
        t?.Disable("NPC待机表演使用固定位置"), e?.Disable("NPC待机表演使用固定位置")
    }
    CanSwitchAnimState(t)
    {
        return !!this.IsMultiAnimState && -1 !== (t = this.GetAbstractAnimState(t)) && this.CurAnimState !== t
    }
    GetAbstractAnimState(t)
    {
        var e;
        return !t || "" === t || !(e = this.ActorComp?.CreatureData.GetModelConfig().动画蓝图.ToAssetPathName()) || e.length < 2 ? -1 : ModelManager_1.ModelManager.PlotModel.GetAbpStateConfig(e.slice(0, -2))?.State2 === t ? 1 : 0
    }
    GetAnimStateName(t)
    {
        if (0 === t || 1 === t)
        {
            var e = this.ActorComp?.CreatureData.GetModelConfig().动画蓝图.ToAssetPathName();
            if (e) return e = ModelManager_1.ModelManager.PlotModel.GetAbpStateConfig(e.slice(0, -2)), t ? e?.State2 : e?.State1
        }
    }
    SwitchAnimState(t)
    {
        var e = this.GetAbstractAnimState(t.TargetStateName); -
        1 !== e && this.CurAnimState !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "NPC切换动画状态", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Pre";
this.GetAnimStateName(this.CurAnimState)], ["Cur";
this.GetAnimStateName(e)], ["IsNoTransition", !!t.IsNoTransition], ["Context", t.Context]); this.CurAnimState = e; this.IsNoTransitionSwitch ||= !!t.IsNoTransition)
    }
    MarkAnimStateSwitching(t)
    {
        this.IsMultiAnimState && t !== this.IsAnimStateSwitching && ((this.IsAnimStateSwitching = t) ? EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.NpcAnimStateSwitchBegin) : EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.NpcAnimStateSwitchEnd))
    }
    InitFromEntityData()
    {
        var t = this.ActorComp?.CreatureData?.GetPbEntityInitData();
        if (t)
        {
            var e = (0, IComponent_1.getComponent)(t.ComponentsData, "EntityVisibleComponent");
            e = (this.OverrideShowRange = e?.CustomVisibleRange ?? 0, (0, IComponent_1.getComponent)(t.ComponentsData, "NpcPerformComponent"));
            if (this.IsUseFixLocation = !!e?.FixedPosition; this.IsUseFixLocation && this.ActorComp instanceof CharacterActorComponent_1.CharacterActorComponent && (this.ActorComp.NeedFixBornLocation = !1); this.IsMultiAnimState = !!this.AnimComp?.MainAnimInstance?.IsA(UE.ABP_MultiStateNPC_C.StaticClass()); this.CanSwitchAnimState(e?.DefaultAbpState) && this.SwitchAnimState(
                {
                    TargetStateName: e?.DefaultAbpState,
                    IsNoTransition: !0,
                    Context: "默认出生动画状态"
                }), e?.DefaultPerform?.BuffEffectIds)
            {
                var i = this.Entity.GetComponent(248);
                for (const r of e.DefaultPerform.BuffEffectIds) this.CueHandles.add(i.AddCue(r))
            }
            if (e?.NpcSpecialMarks)
                for (const s of e.NpcSpecialMarks) s.Type === IComponent_1.ESpecialNpcMarkType.IgnoreCameraHideNpc ? this.IsNpcIgnoreCameraHideInternal = !0 : s.Type === IComponent_1.ESpecialNpcMarkType.TriggerBlueprintFootprintEvent && s.ConfigDa && this.Y5M(s.ConfigDa)
        }
    }
    Y5M(t)
    {
        var e, i;
        r = ResourceSystem_1.ResourceSystem.Load(t, UE.KuroSkeletonAnimCurveExportConfig);
        r ? (e = r.SceneBattleInteractConfig.ToAssetPathName(), (i = ResourceSystem_1.ResourceSystem.Load(e, UE.BP_SceneBattleInteract_C)) ? (this.G5M = r; this.B7M = i; this.N5M = 0 < r.FootprintTriggerHeight ? r.FootprintTriggerHeight : this.ActorComp.DefaultRadius * DEFAULT_FOOTPRINT_HEIGHT_RADIUS_RATIO; this.O5M = UE.NewObject(UE.TraceLineElement.StaticClass()); this.O5M.bIsSingle = !0; this.O5M.bTraceComplex = !1; this.O5M.bIgnoreSelf = !0; this.O5M.WorldContextObject = this.Owner; this.O5M.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround); i = TickSystem_1.TickSystem.Add(this.K5M, "NpcPerformComponent.BlueprintFootprintEvent", 5); this.q5M = i.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "加载NPC脚印事件场景交互DA失败", ["EntityId";
this.Entity.Id], ["ConfigPath", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "加载NPC脚印事件配置DA失败", ["EntityId";
this.Entity.Id], ["ConfigPath", t])
    }
    Q5M(t, e, i)
    {
        var r = this.ActorComp.ScaledRadius * DEFAULT_FOOTPRINT_HEIGHT_RADIUS_RATIO;
        e = this.AnimComp.GetBoneWorldLocation(e; this.$5M);
        s = (this.ActorComp.ActorUpProxy.Multiply(-r; this.W5M); this.W5M.AdditionEqual(e); this.O5M);
        o = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.W5M), TraceElementCommon_1.TraceElementCommon.LineTrace(s, BLUEPRINT_FOOTPRINT_TRACE_PROFILE));
        n = s.HitResult;
        o && n?.bBlockingHit ? (o = n.DistanceArray.Get(0), s.ClearCacheData(), r <= o || ((n = this.j5M).BonePartIndex = t; n.BoneLocation = e.ToUeVector(); n.GroundHeight = o, i.Add(n))) : s.ClearCacheData()
    }
    X5M()
    {
        this.q5M !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.q5M); this.q5M = TickSystem_1.TickSystem.InvalidId);
        this.O5M?.Dispose(), (this.O5M = void 0, puerts_1.$unref)(this.H5M).Empty();
        this.G5M = void 0;
        this.B7M = void 0;
        this.N5M = 0
    }
    EnableForceUpdateSourceAnimation(t)
    {
        this.WyS.add(t)
    }
    DisableForceUpdateSourceAnimation(t)
    {
        this.WyS.delete(t)
    }
};
NpcPerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(208)], NpcPerformComponent);
exports.NpcPerformComponent = NpcPerformComponent;
//# sourceMappingURL=NpcPerformComponent.js.map
