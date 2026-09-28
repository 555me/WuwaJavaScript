"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldController = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
EntityVoxelInfoByMapIdAndEntityId_1 = require("../../../Core/Define/ConfigQuery/EntityVoxelInfoByMapIdAndEntityId");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntityHelper_1 = require("../../../Core/Entity/EntityHelper");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
Net_1 = require("../../../Core/Net/Net");
LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager");
PerformanceController_1 = require("../../../Core/Performance/PerformanceController");
PerfSight_1 = require("../../../Core/PerfSight/PerfSight");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
Platform_1 = require("../../../Launcher/Platform/Platform");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
FormationDataController_1 = require("../../Module/Abilities/FormationDataController");
CombatMessage_1 = require("../../Module/CombatMessage/CombatMessage");
PhantomUtil_1 = require("../../Module/Phantom/PhantomUtil");
UiManager_1 = require("../../Ui/UiManager");
ActorUtils_1 = require("../../Utils/ActorUtils");
VoxelUtils_1 = require("../../Utils/VoxelUtils");
CreatureModel_1 = require("../Model/CreatureModel");
WorldModel_1 = require("../Model/WorldModel");
AttachToActorController_1 = require("./AttachToActorController");
DELTA_TIME_LIMIT_LOW = 20;
DELTA_TIME_LIMIT_HIGH = 25;
MIN_DELTA = 0;
MAX_DELTA = 0;
SCHEDULER_MINUS_FRAME_COUNT = 5;
DEFAULT_ENVIRONMENTTYPE = 255;
IOS_STREAMING_POOL_SIZE = 250;
IOS_STREAMING_POOL_SIZE_FOR_MESHES = 250;
IOS_STREAMING_POOL_SIZE_IN_LOADING = 90;
IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING = 90;
HIGH_SPEED_REMOVE_INTERVAL = 10;
MAX_PENDING_REMOVE_COUNT = 100;
LOW_MEMORY_PENDING_REMOVE_COUNT = 50;
class WorldController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        var e;
        return ModelManager_1.ModelManager.WorldModel.CurrentSchedulerDelta = MAX_DELTA, GameBudgetInterfaceController_1.GameBudgetInterfaceController.IsOpen && (e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.FrameRate, GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetMaximumFrameRate(e));
        PerformanceController_1.PerformanceController.IsOpenCatchWorldEntity = !Info_1.Info.IsBuildShipping, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SettingFrameRateChanged; this.zfi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), LoadModeManager_1.LoadModeManager.AddLoadModeAppliedListener(WorldController.zwM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveOnlineWorld; this.Mze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangePerformanceLimitMode; this.Zfi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), Net_1.Net.Register(24775, WorldController.RBn), TickSystem_1.TickSystem.Add(this.k1r.bind(this), "WorldController", 2), TickSystem_1.TickSystem.Add(this.Bbl.bind(this), "WorldController", 5, !0), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "wo.ParallelOffset 1");
        this.qpr = TimerSystem_1.GameplayTimerSystem.Forever(this.Gpr, 18e5, 1, void 0, "WorldController.OnInit.MemoryGcCheck", !1);
        this.LTl = TimerSystem_1.GameplayTimerSystem.Forever(this.RTl, 5e3), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SettingFrameRateChanged; this.zfi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), LoadModeManager_1.LoadModeManager.RemoveLoadModeAppliedListener(WorldController.zwM);
        WorldController.JwM = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveOnlineWorld; this.Mze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangePerformanceLimitMode; this.Zfi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), Net_1.Net.UnRegister(24775);
        ModelManager_1.ModelManager.WorldModel.ControlPlayerLastLocation = void 0;
        this.LTl && (TimerSystem_1.GameplayTimerSystem.Remove(this.LTl); this.LTl = void 0), !0
    }
    static SetLoopMapStreamingBudgetEnabled(e)
    {
        WorldController.JwM = e, WorldController.moh()
    }
    static zwM(e)
    {
        WorldController.moh()
    }
    static moh()
    {
        var t = LoadModeManager_1.LoadModeManager.GetLoadMode();
        o = GlobalData_1.GlobalData.World;
        if ("None" !== t && "Loading" !== t && o?.IsValid())
        {
            let e = "InGameLoading" === t ? 8 : 4;
            WorldController.JwM && (e = 16), "InGame" !== t && "ForceInGame" !== t || !WorldController.Kpr || (e = 1), UE.KismetSystemLibrary.ExecuteConsoleCommand(o, "wp.Runtime.MaxLoadingStreamingCells " + e)
        }
    }
    static ForceGarbageCollection(e)
    {
        var t = cpp_1.KuroTime.GetMilliseconds64();
        e = (UE.KuroStaticLibrary.ForceGarbageCollection(e), cpp_1.KuroTime.GetMilliseconds64() - t);
        PerfSight_1.PerfSight.IsEnable && cpp_1.FKuroPerfSightHelper.PostValueFloat1("CustomPerformance", "ForceGarbageCollection", e)
    }
    static ManuallyGarbageCollection(e)
    {
        var t;
        0 === this.mea && (this.mea = 1, Platform_1.Platform.IsAndroidPlatform()) && (t = UE.KuroStaticLibrary.GetDeviceCPU()).includes("SDM660") && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 31, "Disable ManuallyGarbageCollection", ["cpu", t]); this.mea = 2);
        1 === this.mea && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 25, "ManuallyGarbageCollection", ["Reason: ", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TestManuallyGarbageCollection); t = cpp_1.KuroTime.GetMilliseconds64(), global.memoryPressureNotification(0 === e ? 1 : 2); e = cpp_1.KuroTime.GetMilliseconds64() - t, PerfSight_1.PerfSight.IsEnable) && cpp_1.FKuroPerfSightHelper.PostValueFloat1("CustomPerformance", "ManuallyGarbageCollection", e)
    }
    static ManuallyClearStreamingPool()
    {
        1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 37, "ManuallyClearStreamingPool In IOS"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE_IN_LOADING), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES_IN_LOADING)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnManuallyClearStreamingPool)
    }
    static ManuallyResetStreamingPool()
    {
        1 === Info_1.Info.PlatformType && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 37, "ManuallyResetStreamingPool In IOS"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSize " + IOS_STREAMING_POOL_SIZE), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Streaming.PoolSizeForMeshes " + IOS_STREAMING_POOL_SIZE_FOR_MESHES)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnManuallyResetStreamingPool)
    }
    static k1r()
    {
        if (!GameBudgetInterfaceController_1.GameBudgetInterfaceController.IsOpen)
        {
            var e = ModelManager_1.ModelManager.WorldModel;
            if (Time_1.Time.DeltaTime <= DELTA_TIME_LIMIT_HIGH && Time_1.Time.DeltaTime >= DELTA_TIME_LIMIT_LOW) e.ChangeSchedulerLastType = 0;
            else if (Time_1.Time.DeltaTime > DELTA_TIME_LIMIT_HIGH && e.CurrentSchedulerDelta > MIN_DELTA)
            {
                if (1 !== e.ChangeSchedulerLastType) e.ChangeSchedulerLastType = 1;
                e.ChangeSchedulerDeltaFrameCount = 0;
                else if (++e.ChangeSchedulerDeltaFrameCount >= SCHEDULER_MINUS_FRAME_COUNT)
                {
                    --e.CurrentSchedulerDelta;
                    e.ChangeSchedulerDeltaFrameCount = 0;
                    for (const t of ModelManager_1.ModelManager.WorldModel.TickIntervalSchedulers) t.SetCountDelta(e.CurrentSchedulerDelta);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 6, "Decrease max tick count", ["Delta", e.CurrentSchedulerDelta])
                }
            }
            else if (Time_1.Time.DeltaTime < DELTA_TIME_LIMIT_LOW && e.CurrentSchedulerDelta < MAX_DELTA)
                if (2 !== e.ChangeSchedulerLastType) e.ChangeSchedulerLastType = 2;
            e.ChangeSchedulerDeltaFrameCount = 0;
            else if (10 <= ++e.ChangeSchedulerDeltaFrameCount)
            {
                ++e.CurrentSchedulerDelta;
                e.ChangeSchedulerDeltaFrameCount = 0;
                for (const o of ModelManager_1.ModelManager.WorldModel.TickIntervalSchedulers) o.SetCountDelta(e.CurrentSchedulerDelta);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 6, "Increase max tick count", ["Delta", e.CurrentSchedulerDelta])
            }
            for (const r of ModelManager_1.ModelManager.WorldModel.TickIntervalSchedulers) r.Schedule()
        }
        if (this.Kr_())
        {
            this.$r_ = 0;
            this.tKd();
            let e = this.iKd;
            for (; 0 < e--;) this.Npr();
            this.Opr()
        }
    }
    static tKd()
    {
        (Info_1.Info.IsLowMemoryDevice ? LOW_MEMORY_PENDING_REMOVE_COUNT : MAX_PENDING_REMOVE_COUNT) < ModelManager_1.ModelManager.CreatureModel.PendingRemoveEntitySize() ? this.iKd++ : this.iKd--;
        this.iKd < 1 && (this.iKd = 1)
    }
    static Kr_()
    {
        return this.$r_++, !Info_1.Info.IsLowMemoryDevice && ModelManager_1.ModelManager.CreatureModel.PendingRemoveEntitySize() < MAX_PENDING_REMOVE_COUNT && (ControllerHolder_1.ControllerHolder.PlayerVelocityController.IsHighSpeedMode() || ControllerHolder_1.ControllerHolder.PlayerSoarMonitorController.IsPlayerSoar) ? this.Xr_ = HIGH_SPEED_REMOVE_INTERVAL : this.Xr_ = 0;
        this.$r_ >= this.Xr_
    }
    static Bbl()
    {
        this.EnableWorldOriginTickCheck && void 0 !== Global_1.Global.BaseCharacter && this.FixWorldOriginTickCheck(Global_1.Global.BaseCharacter.D_K2_GetActorLocation())
    }
    static Npr()
    {
        var e = ModelManager_1.ModelManager.CreatureModel;
        e.PendingRemoveEntitySize() && e.PeekPendingRemoveEntity().AllowDestroy && this.kpr(e.PopPendingRemoveEntity())
    }
    static kpr(e)
    {
        var t, o, r, i, l;
        e ? Global_1.Global.WorldEntityHelper ? e.Valid ? (t = AttachToActorController_1.AttachToActorController.DetachActorsBeforeDestroyEntity(e); o = e.Entity.GetComponent(1)?.Owner; r = e.Entity.GetComponent(0).GetCreatureDataId(); i = Global_1.Global.WorldEntityHelper.Destroy(e); l = AttachToActorController_1.AttachToActorController.DetachActorsAfterDestroyEntity(e.Id), i ? ModelManager_1.ModelManager.WorldModel.AddDestroyActor(r, e.Id, o) : this.DestroyEntityActor(r, e.Id, o, !1), ControllerHolder_1.ControllerHolder.CreatureController.CheckEnableEntityLog(e) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 3, "[实体生命周期:删除实体] DestroyEntity结束", ["CreatureDataId", r], ["EntityId", e.Id], ["EntitySystem.DestroyEntity结果", i], ["BeforDetachActors", t], ["AfterDetachActors", l])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Entity", 3, "[WorldController.DestroyEntity] 重复删除Entity", ["CreatureDataId", e.CreatureDataId]) : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "[WorldController.DestroyEntity] WorldEntityHelper无效") : Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "[WorldController.DestroyEntity] handle参数无效")
    }
    static Opr()
    {
        var e = ModelManager_1.ModelManager.WorldModel;
        0 !== e.DestroyActorQueue.Size && (e = e.PopDestroyActor(), GlobalData_1.GlobalData.World?.IsValid()) && (ModelManager_1.ModelManager.WorldModel.RemoveIgnore(e[2]); this.DestroyEntityActor(e[0], e[1], e[2]))
    }
    static DoLeaveLevel()
    {
        if (GlobalData_1.GlobalData.World?.IsValid())
        {
            for (var e = ModelManager_1.ModelManager.CreatureModel; e.PendingRemoveEntitySize();) this.kpr(e.PopPendingRemoveEntity());
            for (var t = ModelManager_1.ModelManager.WorldModel; t.DestroyActorQueue.Size;)
            {
                var o = t.PopDestroyActor();
                this.DestroyEntityActor(o[0], o[1], o[2])
            }
            t.ClearIgnore()
        }
    }
    static SetActorDataByCreature(e, t)
    {
        this.Fpr(e);
        this.SetActorGravityDirection(e, t);
        this.SetActorLocationAndRotation(e, t);
        this.Vpr(e, t)
    }
    static Fpr(e)
    {
        var t = e.Entity;
        o = e.GetEntityType();
        (o !== Protocol_1.Aki.Protocol.kks.Proto_Monster && o !== Protocol_1.Aki.Protocol.kks.HI_ || t.GetComponent(243)) && (e = e.GetPlayerId() === ModelManager_1.ModelManager.CreatureModel.GetPlayerId() || o === Protocol_1.Aki.Protocol.kks.Proto_Npc; o = (o = t.GetComponent(176)) ? o.HasMoveAuthority() : e; t.GetComponent(1).SetAutonomous(e, o))
    }
    static SetActorGravityDirection(e, t)
    {
        var o;
        t && (e = e.GetInitGravityDirection()) && ((o = (t = ActorUtils_1.ActorUtils.GetEntityByActor(t)?.Entity)?.GetComponent(258)) ? o.SetGravityDirectForVehicle(0, e) : (t?.GetComponent(51))?.SetGravityByPriority(0, e))
    }
    static SetActorLocationAndRotation(e, t)
    {
        var o;
        t && (o = e.GetLocation(); e = e.GetRotation(), t.D_K2_SetActorLocationAndRotation(o, e, !1, void 0, !0); o = UE.KismetMathLibrary.Conv_VectorDoubleToVector(o), ActorUtils_1.ActorUtils.GetEntityByActor(t)?.Entity?.GetComponent(196)?.CharacterMovement) && ActorUtils_1.ActorUtils.GetEntityByActor(t).Entity.GetComponent(196).CharacterMovement.AddReplayData((0, puerts_1.$ref)(o), (0, puerts_1.$ref)(e), (0, puerts_1.$ref)(Vector_1.Vector.ZeroVector), (0, puerts_1.$ref)(Vector_1.Vector.ZeroVector), 0, 0)
    }
    static Vpr(e, t)
    {
        if (t)
        {
            e = e.GetPublicTags();
            if (void 0 !== e)
                for (const r of e)
                {
                    var o = FNameUtil_1.FNameUtil.GetDynamicFName(r);
                    t.Tags.Add(o)
                }
        }
    }
    static DestroyEntityActor(e, t, o; r = !0)
    {
        o = this.DestroyActor(o, e, t, r);
        return ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && (r = AttachToActorController_1.AttachToActorController.CheckAttachError(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Entity", 3, "[实体生命周期:删除实体] 删除实体Actor", ["CreatureDataId", e], ["EntityId", t], ["Result", o], ["AttachSuccess", r]), o
    }
    static DestroyActor(t, r, i; e = !0)
    {
        if (!t?.IsValid()) return !1;
        if (!t.GetWorld()?.IsValid()) return !1;
        let o = void 0;
        for (t.IsA(UE.Pawn.StaticClass()) && (o = t.Controller); this.Hpr.length = 0; this.jpr(t; this.Hpr, !0); this.Hpr.length;)
        {
            const a = this.Hpr.pop();
            if (a?.IsValid())
                if (a.GetWorld()?.IsValid())
                    if (a !== o)
                        if (!ModelManager_1.ModelManager.AttachToActorModel.GetEntityIdByActor(a))
                            if (a.K2_DetachFromActor(1, 1, 1), a.IsA(UE.TsEffectActor_C.StaticClass())) a.StopEffect("[WorldController.DestroyActor] 销毁entity的actor前先停止所有附加的特效", !0);
                            else if (a.IsA(UE.EffectSystemActor.StaticClass()))
            {
                var l = a;
                l && l.StopEffect(FNameUtil_1.FNameUtil.GetDynamicFName("[WorldController.DestroyActor] 销毁entity的actor前先停止所有附加的特效"), !0, !1)
            }
            else if (!a.IsA(UE.KuroEntityActor.StaticClass()))
            {
                let o = !1;
                const n = (e, t) =>
                {
                    o = !0
                };
                a.OnEndPlay.Add(n), TimerSystem_1.TimerSystem.Next(e =>
                {
                    o || (a.OnEndPlay.Remove(n), Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 3, "存在未Detach的Actor", ["CreatureDataId", r], ["EntityId", i], ["父Actor";
t.GetName()], ["子Actor";
a.GetName()]))
                })
            }
        }
        return e ? ActorSystem_1.ActorSystem.Put("WorldController.DestroyActor " + r, t) : t.K2_DestroyActor(), !0
    }
    static jpr(e, t, o)
    {
        if (e?.IsValid())
        {
            o || t.push(e);
            var o = (0, puerts_1.$ref)(UE.NewArray(UE.Actor));
            r = (e.GetAttachedActors(o, !0), (0, puerts_1.$unref)(o));
            for (let e = 0; e < r.Num();
                ++e) this.jpr(r.Get(e), t, !1)
        }
    }
    static EnvironmentInfoUpdate(e, t; o = !1)
    {
        if (ModelManager_1.ModelManager.WorldModel.IsEnableEnvironmentDetecting && t && ModelManager_1.ModelManager.GameModeModel.UseWorldPartition)
        {
            var r;
            t = GlobalData_1.GlobalData.World;
            if (t?.IsValid()) return r = (0, puerts_1.$ref)(void 0), VoxelUtils_1.VoxelUtils.TryGetVoxelInfo(t, e, r);
            r = (0, puerts_1.$unref)(r);
            r = ModelManager_1.ModelManager.WorldModel.HandleEnvironmentUpdate(r), o || r ? this.Nd_(t, e, o) : void 0
        }
    }
    static ChangeCaveOrRoomDatalayer(e, t, o, r)
    {
        r ? (UE.KuroRenderingRuntimeBPPluginBPLibrary.SetWorldPartitionDataLayerState(e, t, !0), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetWorldPartitionDataLayerState(e, o, !1)) : (UE.KuroRenderingRuntimeBPPluginBPLibrary.SetWorldPartitionDataLayerState(e, t, !1), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetWorldPartitionDataLayerState(e, o, !0))
    }
    static Nd_(e, t, o)
    {
        var r = ModelManager_1.ModelManager.WorldModel.ApplyEnvironmentUpdate();
        if (0 !== r)
        {
            var i = FNameUtil_1.FNameUtil.GetDynamicFName(ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo.DataLayerType);
            l = FNameUtil_1.FNameUtil.GetDynamicFName(ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo.SubDataLayerType);
            switch (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEncloseSpaceTypeChange, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 61, "[WorldController]Streaming:体素参数", ["DataLayer", i], ["SubDatalayer", l]), r)
            {
                case 5:
                    return this.ChangeCaveOrRoomDatalayer(e, i, l, !0), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetIsUsingInCaveOrIndoorShadow(e, !0, WorldModel_1.MOBILE_CSM_DISTANCE_INCAVE, WorldModel_1.MOBILE_CSM_DISTANCE_OUTCAVE), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOverlapEncloseSpace, !0), cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(2), o ? Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:进入封闭空间[传送]") : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "[WorldController]Streaming:非传送下,无过渡区域进入封闭空间", ["Location", t]); this.RequestToNearestTeleport()), i;
                case 1:
                    return this.ChangeCaveOrRoomDatalayer(e, i, l, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:进入封闭空间"), cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(3), i;
                case 6:
                    this.ChangeCaveOrRoomDatalayer(e, i, l, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOverlapEncloseSpace, !1), cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(1), o ? Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:退出封闭空间[传送]") : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "[WorldController]Streaming:非传送下,无过渡区域退出封闭空间", ["Location", t]); this.RequestToNearestTeleport()), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetIsUsingInCaveOrIndoorShadow(e, !1, WorldModel_1.MOBILE_CSM_DISTANCE_INCAVE, WorldModel_1.MOBILE_CSM_DISTANCE_OUTCAVE);
                    break;
                case 2:
                    UE.KuroRenderingRuntimeBPPluginBPLibrary.SetIsUsingInCaveOrIndoorShadow(e, !1, WorldModel_1.MOBILE_CSM_DISTANCE_INCAVE, WorldModel_1.MOBILE_CSM_DISTANCE_OUTCAVE), cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(3), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOverlapEncloseSpace, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:退出封闭空间");
                    break;
                case 4:
                    cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(1);
                    this.ChangeCaveOrRoomDatalayer(e, i, l, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:完成退出封闭空间");
                    break;
                case 3:
                    UE.KuroRenderingRuntimeBPPluginBPLibrary.SetIsUsingInCaveOrIndoorShadow(e, !0, WorldModel_1.MOBILE_CSM_DISTANCE_INCAVE, WorldModel_1.MOBILE_CSM_DISTANCE_OUTCAVE), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "[WorldController]Streaming:完成进入封闭空间"), cpp_1.FKuroGameBudgetAllocatorInterface.SetGlobalCavernMode(2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOverlapEncloseSpace, !0)
            }
        }
    }
    static IsEncloseSpace(e, t, o, r; i = !1)
    {
        if (!ModelManager_1.ModelManager.GameModeModel.UseWorldPartition || !e) return !1;
        var l = GlobalData_1.GlobalData.World;
        if (!l?.IsValid()) return !1;
        if (o === Protocol_1.Aki.Protocol.kks.Proto_Player || o === Protocol_1.Aki.Protocol.kks.Proto_Vision || i) return !1;
        let a = void 0;
        if (!(a = r === Protocol_1.Aki.Protocol.rLs.F6n ? EntityVoxelInfoByMapIdAndEntityId_1.configEntityVoxelInfoByMapIdAndEntityId.GetConfig(ModelManager_1.ModelManager.GameModeModel.MapId, e) : a)) switch (VoxelUtils_1.VoxelUtils.GetVoxelInfo(l, t).EnvType)
        {
            case 0:
            case 1:
                return !0;
            default:
                DEFAULT_ENVIRONMENTTYPE;
                return !1
        }
        switch (a.EnvType)
        {
            case 0:
            case 1:
                return !0;
            default:
                DEFAULT_ENVIRONMENTTYPE;
                return !1
        }
    }
    static RequestToNearestTeleport()
    {
        Net_1.Net.Call(22608, Protocol_1.Aki.Protocol.ECs.create(); e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16235)
        })
    }
    static GetEntitiesInRangeWithLocation(t, o, r, i, e)
    {
        var l = i instanceof Set;
        a = (e && (l ? i.clear() : i.length = 0), []);
        for (let e = 0; e < 9; e++)
            if (r & 1 << e)
            {
                cpp_1.FKuroGameBudgetAllocatorInterface.GetEntitiesInRangeWithLocation(t, o, FNameUtil_1.FNameUtil.GetDynamicFName(EntityHelper_1.globalEntityTypeQueryName[e]), a);
                for (const _ of a)
                {
                    var n = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(_);
                    n && (l ? i.add(n) : i.push(n))
                }
                a.length = 0
            }
    }
    static GetEntitiesInRange(e, t, o, r, i)
    {
        var l;
        a = o instanceof Set;
        r = (r && (a ? o.clear() : o.length = 0), []);
        let n = 0;
        for (let e = 0; e < 9; e++) t & 1 << e && 4 !== (l = CreatureModel_1.globalEntityTypePerceptionType[e]) && (n |= l);
        if (256 & t && i)
        {
            i = [];
            cpp_1.FKuroGameBudgetAllocatorInterface.GetAllPlayerEntities(i);
            for (const d of i)
            {
                var _ = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(d);
                _ && (a ? o.add(_) : o.push(_))
            }
        }
        cpp_1.FKuroPerceptionInterface.GetEntitiesInRange(e, n, r);
        for (const E of r)
        {
            var s = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(E);
            s && (a ? o.add(s) : o.push(s))
        }
    }
    static GetCustomEntityId(e, t)
    {
        var o = EntitySystem_1.EntitySystem.Get(e);
        if (o)
        {
            o = PhantomUtil_1.PhantomUtil.GetSummonedEntity(o, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, t);
            if (o) return o.Id
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "无法找到伴生物拥有者实体", ["ownerEntityId", e]);
        return 0
    }
    static ChangeCustomEntityState(e, t, o, r)
    {
        var i, l;
        a = EntitySystem_1.EntitySystem.Get(e);
        a ? (i = PhantomUtil_1.PhantomUtil.GetSummonedEntity(a, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, t)) ? (o = a.GetComponent(44)?.GetSkill(o)?.MNc, (l = new Protocol_1.Aki.Protocol.IW0).RKn = MathUtils_1.MathUtils.NumberToLong(i.CreatureDataId); l.m5n = r, CombatMessage_1.CombatNet.Call(26759, a, l; e =>
        {
            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 49, "请求切换机关伴生物状态失败", ["ErrorCode", e?.Q4n])
        }, o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 49, "无法找到伴生物", ["ownerEntityId", e], ["pos", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 49, "无法找到伴生物拥有者实体", ["ownerEntityId", e])
    }
    static async StartWorldOriginInUiMode()
    {
        const e = new CustomPromise_1.CustomPromise;
        this.C8l ? (Log_1.Log.CheckError() && Log_1.Log.Error("World", 39, "IsWorldOriginInUiMode 开关不成对"); e.SetResult()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 39, "StartWorldOriginInUiMode"); this.qbl.DeepCopy(this.Gbl); this.kbl("UI Disable", Vector_1.Vector.ZeroVector); this.C8l = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldOriginInUiMode, !0); this.X5_ = 0; this.Y5_ = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {
            this.z5_() ? this.Y5_ && (TimerSystem_1.GameplayTimerSystem.Remove(this.Y5_); this.Y5_ = void 0; e.SetResult()) : (this.X5_++; this.X5_ > this.J5_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "StartWorldOriginInUiMode 超过循环次数"); this.Y5_) && (TimerSystem_1.GameplayTimerSystem.Remove(this.Y5_); this.Y5_ = void 0; e.SetResult()))
        }, 50)), await e.Promise
    }
    static async EndWorldOriginInUiMode()
    {
        const e = new CustomPromise_1.CustomPromise;
        this.C8l ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 39, "EnableWorldOriginByUi"); this.kbl("UI Enable"; this.qbl); this.X5_ = 0; this.Y5_ = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {
            this.z5_() ? (this.C8l = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldOriginInUiMode, !1); this.Y5_ && (TimerSystem_1.GameplayTimerSystem.Remove(this.Y5_); this.Y5_ = void 0; e.SetResult())) : (this.X5_++; this.X5_ > this.J5_ && (this.C8l = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldOriginInUiMode, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "StartWorldOriginInUiMode 超过循环次数"); this.Y5_) && (TimerSystem_1.GameplayTimerSystem.Remove(this.Y5_); this.Y5_ = void 0; e.SetResult()))
        }, 50)) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 39, "EnableWorldOriginByUi 开关不成对"); e.SetResult()), await e.Promise
    }
    static GetIsWorldOriginInUiMode()
    {
        return this.C8l
    }
    static StartWorldOriginInLoadingMode(e)
    {
        this.g8l ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 39, "IsWorldOriginInLoadingMode 开关不成对") : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 39, "StartWorldOriginInLoadingMode", ["reason", e]); this.g8l = !0)
    }
    static EndWorldOriginInLoadingMode(e, t)
    {
        this.g8l ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 39, "EndWorldOriginInLoadingMode", ["reason", e]); this.C8l ? (this.qbl.DeepCopy(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 39, "EndWorldOriginInLoadingMode,UI模式优先级更高，忽略本次偏移行为,延迟到UI模式结束后执行", ["reason", e])) : this.kbl(e, t); this.g8l = !1) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 39, "IsWorldOriginInLoadingMode 开关不成对")
    }
    static SetEnableWorldOriginTickCheck(e, t)
    {
        this.EnableWorldOriginTickCheck === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 39, "SetEnableWorldOriginTickCheck 调用不成对") : (this.EnableWorldOriginTickCheck = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "SetEnableWorldOriginTickCheck", ["reason", e]))
    }
    static SetEnableWorldOrigin(e)
    {
        this.EnableWorldOrigin = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "EnableWorldOrigin", ["EnableWorldOrigin", e])
    }
    static SetEnableWorldOriginForPlot(e, t)
    {
        var o = e ? Global_1.Global.BaseCharacter.D_K2_GetActorLocation() : Vector_1.Vector.ZeroVector;
        e && this.SetEnableWorldOrigin(!0);
        this.C8l ? this.qbl.DeepCopy(o) : this.kbl(t, o), e || this.SetEnableWorldOrigin(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 75, "剧情临时世界偏移", ["enable", e], ["reason", t])
    }
    static FixWorldOriginTickCheck(e)
    {
        this.f8l() && this.Fbl(e) && this.kbl("Tick", e)
    }
    static FixWorldOriginGm(e)
    {
        return !!this.f8l() && (this.kbl("GM", e), !0)
    }
    static z5_()
    {
        if (GlobalData_1.GlobalData.World)
        {
            if (UE.KuroRenderingRuntimeBPPluginBPLibrary.IsWorldOriginFinish(GlobalData_1.GlobalData.World)) return !0;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "IsWorldOriginFinish false")
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "IsWorldOriginFinish false No World");
        return !1
    }
    static f8l()
    {
        return !this.C8l && !this.g8l
    }
    static Fbl(e)
    {
        return this.p8l++, !(this.p8l < this.CheckRateMax || (this.p8l = 0, Math.abs(e.X - this.Gbl.X) < this.OriginNeedChangeMax && Math.abs(e.Y - this.Gbl.Y) < this.OriginNeedChangeMax && Math.abs(e.Z - this.Gbl.Z) < this.OriginNeedChangeMax) || this.mTl === Time_1.Time.Frame || ModelManager_1.ModelManager.PlotModel?.IsInPlot || !UiManager_1.UiManager.IsViewOpen("BattleView") || FormationDataController_1.FormationDataController.GlobalIsInFight || (e = Global_1.Global.BaseCharacter.GetEntityIdNoBlueprint(), !(e = EntitySystem_1.EntitySystem.Get(e)?.GetComponent(225))) || e.HasTag(-1371021686) || e.HasTag(1491611589) || e.HasTag(504239013))
    }
    static SetEnableZAxisOffset(e, t)
    {
        var o;
        this.kHg !== e && (o = Global_1.Global.BaseCharacter?.D_K2_GetActorLocation()) && (this.kHg = e; this.kbl(t, o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("World", 62, "SetEnableZAxisOffset", ["enable", e], ["reason", t])
    }
    static kbl(e, t)
    {
        this.mTl !== Time_1.Time.Frame && (this.Obl.DeepCopy(this.Gbl); this.mTl = Time_1.Time.Frame);
        var o = new UE.VectorDouble;
        o.X = Math.trunc(t.X);
        o.Y = Math.trunc(t.Y);
        o.Z = this.kHg ? Math.trunc(t.Z) : 0;
        this.Gbl.X = o.X;
        this.Gbl.Y = o.Y;
        this.Gbl.Z = o.Z;
        this.EnableWorldOrigin ? (UE.KuroRenderingRuntimeBPPluginBPLibrary.SetWorldOrigin(GlobalData_1.GlobalData.World, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "SetWorldOrigin", ["Origin", o], ["reason", e]), TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.ForceUpdateCSMOnce 1")
        })) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 39, "SetWorldOriginIgnore")
    }
    static ToWorldRelativeLocation(e, t)
    {
        this.EnableWorldOrigin ? (t.X = e.X - this.Gbl.X; t.Y = e.Y - this.Gbl.Y; t.Z = e.Z - this.Gbl.Z) : (t.X = e.X; t.Y = e.Y; t.Z = e.Z)
    }
}
exports.WorldController = WorldController, (_a = WorldController).Kpr = !1;
WorldController.JwM = !1;
WorldController.qpr = void 0;
WorldController.LTl = void 0;
WorldController.Qpr = !1;
WorldController.mea = 0;
WorldController.AK = !1;
WorldController.Xr_ = 0, WorldController.$r_ = 0;
WorldController.iKd = 1;
WorldController.RBn = e =>
{
    cpp_1.FuncOpenLibrary.TryOpen(e.KEs)
};
WorldController.Gpr = () =>
{
    _a.Kpr ? (TimerSystem_1.GameplayTimerSystem.Pause(_a.qpr); _a.Qpr = !0) : (_a.ManuallyGarbageCollection(1); _a.Qpr = !1)
};
WorldController.bpr = () =>
{
    _a.AK && _a.Zfi(!0, !0)
};
WorldController.Ilt = () =>
{
    _a.AK && _a.Zfi(!0, !1)
};
WorldController.nye = () =>
{
    ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo.ServerCaveMode = 0
};
WorldController.Zfi = (e, t) =>
{
    _a.AK = e, GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetPerformanceLimitMode(e && !t);
    var o = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld()).GetKuroGlobalGIActor();
    o.EnableImposterUpdate = !(e && !t)
};
WorldController.Zpe = e =>
{
    (_a.Kpr = e) ? GameSettingsDeviceRender_1.GameSettingsDeviceRender.TryReduceCsmUpdateFrequency("Battle"): GameSettingsDeviceRender_1.GameSettingsDeviceRender.TryRestoreCsmUpdateFrequency("Battle"), _a.moh(), !e && _a.Qpr && (_a.ManuallyGarbageCollection(2); _a.Qpr = !1, TimerSystem_1.GameplayTimerSystem.Resume(_a.qpr)), UE.KuroStaticLibrary.SetGameThreadAffinity(e)
};
WorldController.RTl = () =>
{
    var e = ModelManager_1.ModelManager.WorldModel;
    e && e.CurEnvironmentInfo.RequestUpdateVoxelEnv()
};
WorldController.zfi = e =>
{
    if (GameBudgetInterfaceController_1.GameBudgetInterfaceController.IsOpen) GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetMaximumFrameRate(e);
    else if (ModelManager_1.ModelManager.WorldModel?.TickIntervalSchedulers)
        for (const t of ModelManager_1.ModelManager.WorldModel.TickIntervalSchedulers) t.ChangeTickFramePeriodByFrameRate(e)
};
WorldController.Hpr = new Array;
WorldController.Mze = () =>
{
    cpp_1.FKuroGameBudgetAllocatorInterface.ClearAssistantActors()
};
WorldController.Bpr = () =>
{
    if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
    {
        cpp_1.FKuroGameBudgetAllocatorInterface.ClearAssistantActors();
        for (const t of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems())
        {
            var e;
            t.IsMyRole() || (e = t.EntityHandle?.Entity?.GetComponent(3)?.Actor) && cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(e)
        }
    }
};
WorldController.Gbl = Vector_1.Vector.Create(0, 0, 0);
WorldController.Obl = Vector_1.Vector.Create(0, 0, 0);
WorldController.mTl = 0;
WorldController.EnableWorldOrigin = !0;
WorldController.EnableWorldOriginLoadingCheck = !0;
WorldController.EnableWorldOriginTickCheck = !0;
WorldController.OriginNeedChangeMax = 25e4;
WorldController.CheckRateMax = 30;
WorldController.p8l = 0;
WorldController.C8l = !1;
WorldController.g8l = !1;
WorldController.qbl = Vector_1.Vector.Create(0, 0, 0);
WorldController.Y5_ = void 0;
WorldController.X5_ = 0;
WorldController.J5_ = 10;
WorldController.kHg = !0;
//# sourceMappingURL=WorldController.js.map
