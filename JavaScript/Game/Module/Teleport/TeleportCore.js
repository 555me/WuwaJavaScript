"use strict";
var __decorate = this && this.__decorate || function (e, r, o, t)
{
    var l;
    a = arguments.length;
    n = a < 3 ? r : null === t ? t = Object.getOwnPropertyDescriptor(r, o) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, r, o, t);
    else
        for (var i = e.length - 1; 0 <= i; i--)(l = e[i]) && (n = (a < 3 ? l(n) : 3 < a ? l(r, o, n) : l(r, o)) || n);
    return 3 < a && n && Object.defineProperty(r, o, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TeleportCore = void 0;
const cpp_1 = require("cpp");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
LoadModeManager_1 = require("../../../Core/Performance/LoadMode/LoadModeManager");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
CameraUtility_1 = require("../../Camera/CameraUtility");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
WorldController_1 = require("../../World/Controller/WorldController");
CharacterTeleportLockHelper_1 = require("./CharacterTeleportLockHelper");
TeleportContextHolder_1 = require("./TeleportContextHolder");
TeleportMisc_1 = require("./TeleportMisc");
DELAYCLOSETIME = 1500;
class TeleportCore extends TeleportContextHolder_1.TeleportContextHolder
{
    async TeleportPlayerNoLoading(e)
    {
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !0;
        var r, o;
        t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (e && !this.l4f()) return Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "传送失败: 获取当前驾驶载具实体失败"), !1;
        return this.Dlm(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 40, "TeleportCore:NoLoading起点解暂停");
        this.HandleTimeDilationBeforeTeleport(), e ? ((r = (o = this.l4f())?.GetComponent(76)) && (r.CollectSampleAndSend(!0); r.SetEnableMovementSync(!1)); r = o?.GetComponent(257); this.Ulm(e, r)) : (o = t?.Entity?.GetComponent(1); this.Ulm(e, o));
        this.EmitTeleportStartEvent(t?.Entity), ControllerHolder_1.ControllerHolder.CameraController.GetMainPlayerCameraManager().SetGameCameraCutThisFrame(), e ? (this.jlm(); this.Hlm()) : (this.xlm(); this.Blm(); this.qlm()), ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("TeleportEntity");
        this.TeleportContext.TeleportStreamingHelper.FlushWorldPartitionUnloadingStreamingCells();
        this.TeleportContext.NeedWaitStreaming && await this.CheckLiveLocationStreamingCompleted(), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("TeleportEntity");
        this.Olm();
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !1, e && this.TeleportContext.NeedRequestToServer && await this.WaitServerResponse(), e && this.TeleportContext.TeleportEntity.GetComponent(76)?.SetEnableMovementSync(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 40, "TeleportCore:NoLoading收尾恢复时停");
        this.HandleTimeDilationAfterTeleport();
        this.Glm(), !0
    }
    async TeleportPlayerWithLoading(e)
    {
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !0;
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (e ? (o = this.l4f()?.GetComponent(257); this.Ulm(e, o)) : (o = r?.Entity?.GetComponent(1); this.Ulm(e, o)); this.Dlm(!1); this.EmitTeleportStartEvent(r?.Entity), ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("TeleportPlayerWithLoading"); ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 3, await this.TeleportContext.TeleportTransitionHelper.PlayTeleportTransition(), TeleportMisc_1.TeleportMisc.BackToGameIfTargetPositionInvalid(ModelManager_1.ModelManager.TeleportModel.TargetPosition; this.TeleportContext.ClientReason)) return !1;
        this.TeleportContext.Seamless && this.TeleportContext.ForceInGameLoadMode ? LoadModeManager_1.LoadModeManager.SetLoadModeByReason("ForceInGame", "Teleport") : LoadModeManager_1.LoadModeManager.SetLoadModeByReason("Loading", "Teleport");
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 4;
        this.EmitTeleportOpenLoadingEndEvent(r?.Entity), e || this.TeleportContext.Seamless || CharacterTeleportLockHelper_1.CharacterTeleportLockHelper.Lock(0);
        var o = !this.TeleportContext.Seamless || Info_1.Info.IsLowMemoryDevice;
        return o && ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1);
        this.HandleTimeDilationBeforeTeleport();
        this.TeleportContext.Seamless && await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportStart(), await this.Vlm(o), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("TeleportPlayerWithLoading");
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 15, ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1.Aki.Protocol.Nks.Proto_Normal), await this.WaitRenderAssetsStreamingCompleted();
        this.TeleportContext.Seamless && await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportPreEnd(), await this.WaitTeamLoaded();
        this.EmitFixBornLocationEvent(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.CloseLoading"), e ? (this.jlm(); this.Hlm()) : (this.xlm(); this.Blm(); this.TeleportContext.Seamless || CharacterTeleportLockHelper_1.CharacterTeleportLockHelper.Unlock(0); this.qlm()), ModelManager_1.ModelManager.GameModeModel?.StopIndependentStreaming(ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTriggerOrUndefined());
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 16, ControllerHolder_1.ControllerHolder.RoleAudioController.SetUpdateAudioDynamicTrace(!0), LoadModeManager_1.LoadModeManager.ResetLoadModeByReason("Teleport"), o && ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1), await this.HandleTakeVehicleDuringTeleport(), await this.WaitRollbackCompleted();
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 19, await this.TeleportContext.TeleportTransitionHelper.WaitTeleportTransition();
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 20, cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.CloseLoading");
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !1;
        this.TeleportContext.NeedRequestToServer && await this.WaitServerResponse(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.TeleportFinish"), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !0, ControllerHolder_1.ControllerHolder.PerfSightController.MarkLevelLoadCompleted();
        this.HandleTimeDilationAfterTeleport();
        this.Glm(), cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.TeleportFinish"), cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport"), !0
    }
    async TeleportElevatorAndPlayerSeparately()
    {
        this.Dlm(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 40, "TeleportCore:电梯起点解暂停");
        this.HandleTimeDilationBeforeTeleport();
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        r = e?.Entity?.GetComponent(1);
        return this.Ulm(!1, r);
        this.EmitTeleportStartEvent(e?.Entity);
        this.TeleportContext.ElevatorEntity.GetComponent(1).SetActorLocation(this.TeleportContext.TargetPosition);
        this.xlm();
        this.Blm();
        this.qlm(), ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("TeleportEntity"), await this.CheckLiveLocationStreamingCompleted(), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("TeleportEntity");
        this.Olm(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 40, "TeleportCore:电梯收尾恢复时停");
        this.HandleTimeDilationAfterTeleport();
        this.Glm(), !0
    }
    async FakeTeleportPlayerWithLoading()
    {
        var e = this.TeleportContext.ClientReason;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "伪传送: 开始", ["原因";
this.TeleportContext.ServerReason], ["Reason", e]), ModelManager_1.ModelManager.CharacterModel.ExitAllSelfCenteredMode();
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 慢放解除", ["Reason", e]);
        this.TeleportContext.ServerReason === Protocol_1.Aki.Protocol.v4s.cVu && await this.TeleportContext.TeleportTransitionHelper.WaitTeleportTransition();
        ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !1, await this.WaitServerResponse();
        this.EmitTeleportCompleteEvent(), !0
    }
    Ulm(e, r)
    {
        var o = ModelManager_1.ModelManager.TeleportModel;
        t = (r?.Valid ? (o.StartPosition.DeepCopy(r.ActorLocationProxy), o.StartRotation.DeepCopy(r.ActorRotationProxy), o.StartGravityDirect.DeepCopy(r.ActorGravityDirectProxy)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: RecordStartAndTargetTransformData时BaseActorComponent还未加载完毕"); this.TeleportContext.TargetPosition);
        l = this.TeleportContext.TargetGravityDirect;
        a = this.TeleportContext.TargetRotation;
        t = (o.TargetPosition.DeepCopy(t), l ? o.TargetGravityDirect.DeepCopy(l) : o.TargetGravityDirect.DeepCopy(o.StartGravityDirect), o.TargetGravityDirect.Normalize() || o.TargetGravityDirect.DeepCopy(Vector_1.Vector.DownVectorProxy), MathUtils_1.MathUtils.IsNearlyEqual(o.TargetGravityDirect.Z, -1));
        t && o.TargetGravityDirect.Inequality(Vector_1.Vector.DownVectorProxy) && o.TargetGravityDirect.DeepCopy(Vector_1.Vector.DownVectorProxy), a ? o.TargetRotation.DeepCopy(a) : r?.Valid ? (Quat_1.Quat.FindBetween(r.ActorGravityDirectProxy, o.TargetGravityDirect, MathUtils_1.MathUtils.CommonTempQuat); l = Quat_1.Quat.Create(), MathUtils_1.MathUtils.CommonTempQuat.Multiply(r.ActorRotationProxy.Quaternion(), l), l.Rotator(o.TargetRotation)) : o.TargetRotation.Reset(), e || (t = o.TargetGravityDirect.Multiply(-1, Vector_1.Vector.Create()), o.TargetRotation.Quaternion().GetForwardVector(MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.LookRotationUpFirst(MathUtils_1.MathUtils.CommonTempVector, t, o.TargetRotation))
    }
    async Vlm(e)
    {
        ControllerHolder_1.ControllerHolder.PerfSightController.StartPersistentOrDungeon(), cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport"), cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.CheckVoxelStreaming"), ModelManager_1.ModelManager.GameModeModel.StartIndependentStreaming(this.TeleportContext.TargetPosition);
        this.TeleportContext.TeleportStreamingHelper.FlushWorldPartitionUnloadingStreamingCells(), e && ControllerHolder_1.ControllerHolder.WorldController.ManuallyClearStreamingPool();
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 11, await this.TeleportContext.TeleportStreamingHelper.CheckStreamingCompleted(!0);
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 12, cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.CheckVoxelStreaming"), cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.CheckStreaming"), e && ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1), ControllerHolder_1.ControllerHolder.GameModeController.AddOrRemoveRenderAssetsQueryViewInfo(this.TeleportContext.TargetPosition, ResourceSystem_1.WAIT_RENDER_ASSET_DURATION), ModelManager_1.ModelManager.GameModeModel.PreAwakeEntityDuringLoad && await this.PreAwakeEntitiesFromPending();
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 13, await this.TeleportContext.TeleportStreamingHelper.CheckStreamingCompleted();
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 14, cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.CheckStreaming"), e && (ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1), ControllerHolder_1.ControllerHolder.WorldController.ManuallyResetStreamingPool())
    }
    EmitTeleportStartEvent(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TeleportStart, !0), e && EventSystem_1.EventSystem.EmitWithTarget(e, EventDefine_1.EEventName.TeleportStartEntity, !0)
    }
    EmitTeleportOpenLoadingEndEvent(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TeleportOpenLoadingEnd), e && EventSystem_1.EventSystem.EmitWithTarget(e, EventDefine_1.EEventName.TeleportOpenLoadingEnd)
    }
    EmitFixBornLocationEvent()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FixBornLocation)
    }
    EmitTeleportCompleteEvent()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TeleportComplete; this.TeleportContext)
    }
    EmitTeleportChangeLocationEvent(e)
    {
        e && EventSystem_1.EventSystem.EmitWithTarget(e, EventDefine_1.EEventName.TeleportChangeLocation)
    }
    xlm()
    {
        var e = ModelManager_1.ModelManager.TeleportModel;
        r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity.GetComponent(3);
        r ? (r.SetInputRotator(e.TargetRotation), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 设置输入Rotator", ["当前Rotator", r.InputRotatorProxy], ["目标Rotator", e.TargetRotation])) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "传送: HandleCharacterInput失败, 找不到当前编队实体的CharacterActorComponent")
    }
    Blm()
    {
        var e;
        r = ModelManager_1.ModelManager.TeleportModel;
        o = r.TeleportContext;
        t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        l = t?.Entity.GetComponent(3);
        l ? ((t?.Entity?.GetComponent(196))?.StopModelBuffer(), t?.Entity?.GetComponent(252)?.TryLeaveVehicleWhenTeleport(); l.SetActorRotation(r.TargetRotation.ToUeRotator(), "TeleportController", !1), (t?.Entity?.GetComponent(52))?.SetGravityByPriority(0, r.TargetGravityDirect, !0, -1, !0), l.TeleportAndFindStandLocation(r.TargetPosition), o.KeepSpeedRelativeRotation ? (o = Vector_1.Vector.Create(), r.StartRotation.Quaternion().Inverse(MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.RotateVector(l.ActorVelocityProxy, o); e = Vector_1.Vector.Create(), r.TargetRotation.Quaternion().RotateVector(o, e), l.MoveComp?.SetForceSpeed(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 设置玩家位置(保持相对速度)", ["当前位置", r.StartPosition], ["当前旋转", r.StartRotation], ["当前重力", r.StartGravityDirect], ["当前速度", l.ActorVelocityProxy], ["目标位置", r.TargetPosition], ["目标旋转", r.TargetRotation], ["目标重力", r.TargetGravityDirect], ["目标速度", e])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 设置玩家位置", ["当前位置", r.StartPosition], ["当前旋转", r.StartRotation], ["当前重力", r.StartGravityDirect], ["目标位置", r.TargetPosition], ["目标旋转", r.TargetRotation], ["目标重力", r.TargetGravityDirect]); this.EmitTeleportChangeLocationEvent(t.Entity), ControllerHolder_1.ControllerHolder.RoleTriggerController.UpdateTransform()) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "传送: HandleCharacterTransform失败, 找不到当前编队实体的CharacterActorComponent")
    }
    jlm()
    {
        var e;
        r = ModelManager_1.ModelManager.TeleportModel;
        o = r.TeleportContext;
        t = this.l4f();
        t?.Valid ? (e = t.GetComponent(257), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 设置载具位置", ["当前位置", r.StartPosition], ["当前旋转", r.StartRotation], ["当前重力", r.StartGravityDirect], ["当前速度", e.ActorVelocityProxy], ["目标位置", r.TargetPosition], ["目标旋转", r.TargetRotation], ["目标重力", r.TargetGravityDirect], ["目标速度", o.TargetSpeed || Vector_1.Vector.ZeroVectorProxy]); e.SetActorRotation(r.TargetRotation.ToUeRotator(), "Teleport.HandleVehicleTransform"); t.GetComponent(260)?.SetGravityByPriority(0, r.TargetGravityDirect, !0, -1, !0); r = Vector_1.Vector.Create(r.TargetPosition); e.SetActorLocation(r.ToUeVector(), "Teleport.HandleVehicleTransform", !1), e.VehicleMoveComp?.SetForceSpeed(o.TargetSpeed || Vector_1.Vector.ZeroVectorProxy); t.GetComponent(128)?.ForceClearUpdate(); t.GetComponent(76)?.ClearReplaySamples(); this.EmitTeleportChangeLocationEvent(t), ControllerHolder_1.ControllerHolder.RoleTriggerController.UpdateTransform()) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "传送载具: 实体已无效", ["CreatureDataId", t?.CheckGetComponent(0)?.GetCreatureDataId()])
    }
    l4f()
    {
        var e = ModelManager_1.ModelManager.TeleportModel.TeleportContext;
        if (e.TeleportEntity) return e.TeleportEntity;
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (r)
        {
            var r = r?.GetComponent(1);
            if (r) return r = r.Entity?.GetComponent(252)?.VehicleEntity;
            e.TeleportEntity = r
        }
    }
    qlm()
    {
        var e, r;
        o = ModelManager_1.ModelManager.TeleportModel;
        t = o.TeleportContext;
        l = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraRotation;
        t.KeepCameraRelativeRotation ? (e = Quat_1.Quat.Create(), o.StartRotation.Quaternion().Inverse(MathUtils_1.MathUtils.CommonTempQuat), MathUtils_1.MathUtils.CommonTempQuat.Multiply(l.Quaternion(), e); r = Quat_1.Quat.Create(), o.TargetRotation.Quaternion().Multiply(e, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 镜头调整(保持相对旋转)", ["角色当前旋转", o.StartRotation], ["角色目标旋转", o.TargetRotation], ["相机当前旋转", l], ["相机目标旋转", r.Rotator()], ["相机相对角色旋转", e.Rotator()], ["bRestoreAdjust", !1], ["bTeleport", !0]), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(r.Rotator().ToUeRotator()), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ResetFightCameraLogic(!1, !0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 镜头调整", ["相机当前旋转", l], ["相机目标旋转", CameraUtility_1.CameraUtility.GetCameraDefaultFocusUeRotator()], ["bRestoreAdjust", t.NeedRestoreCamera], ["bTeleport", !1]), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(CameraUtility_1.CameraUtility.GetCameraDefaultFocusUeRotator()), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ResetFightCameraLogic(t.NeedRestoreCamera))
    }
    Hlm()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(ModelManager_1.ModelManager.TeleportModel.TargetRotation.ToUeRotator()), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ResetFightCameraLogic(this.TeleportContext.NeedRestoreCamera)
    }
    async CheckLiveLocationStreamingCompleted()
    {
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && !ModelManager_1.ModelManager.GameModeModel.UseWorldPartition || (ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 11, await this.TeleportContext.TeleportStreamingHelper.CheckLiveLocationStreamingCompleted(!0); ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 12; ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 13, await this.TeleportContext.TeleportStreamingHelper.CheckLiveLocationStreamingCompleted(!1); ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 14)
    }
    async WaitServerResponse()
    {
        var e = new Protocol_1.Aki.Protocol.pCs;
        Net_1.Net.Call(28614, e; e =>
        {
            this.TeleportContext.TeleportFinishRequest.SetResult(!0)
        }), await this.TeleportContext.TeleportFinishRequest.Promise
    }
    Olm()
    {
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 15, ControllerHolder_1.ControllerHolder.CreatureController.CreateEntityFromPending(Protocol_1.Aki.Protocol.Nks.Proto_Normal);
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 16
    }
    async PreAwakeEntitiesFromPending()
    {
        await ControllerHolder_1.ControllerHolder.CreatureController.PreAwakeEntitiesFromPending(Protocol_1.Aki.Protocol.Nks.Proto_SceneInit)
    }
    async WaitRenderAssetsStreamingCompleted()
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.CheckRenderAssets"), await ControllerHolder_1.ControllerHolder.GameModeController.CheckRenderAssetsStreamingCompleted(this.TeleportContext.TargetPosition, "传送"), cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.CheckRenderAssets")
    }
    async WaitTeamLoaded()
    {
        cpp_1.FKuroPerfSightHelper.BeginExtTag("Teleport.LoadTeam"), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, cpp_1.FKuroPerfSightHelper.EndExtTag("Teleport.LoadTeam")
    }
    async HandleTakeVehicleDuringTeleport()
    {
        this.TeleportContext.ServerReason !== Protocol_1.Aki.Protocol.v4s.Proto_TeleportVehicle ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 更新载具状态(开始)"), await ControllerHolder_1.ControllerHolder.VehicleController.UpdatePlayerVehiclePerform(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 更新载具状态(完成)")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 无需更新载具状态")
    }
    async WaitRollbackCompleted()
    {
        this.TeleportContext.ServerReason === Protocol_1.Aki.Protocol.v4s.Proto_BtRollbackFailed && (TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.TeleportContext.TeleportWaitRequest?.SetResult(!0)
        }, DELAYCLOSETIME), await this.TeleportContext.TeleportWaitRequest?.Promise)
    }
    HandleTimeDilationBeforeTeleport()
    {
        ControllerHolder_1.ControllerHolder.GameModeController.ForceDisableGamePaused(!0)
    }
    HandleTimeDilationAfterTeleport()
    {
        ControllerHolder_1.ControllerHolder.GameModeController.ForceDisableGamePaused(!1), ControllerHolder_1.ControllerHolder.CommonQteController.RecoverTimeDilationAfterTeleport(), ControllerHolder_1.ControllerHolder.QtaController.RecoverTimeDilationAfterTeleport()
    }
    Dlm(e)
    {
        ModelManager_1.ModelManager.GameModeModel.SetBornInfo(this.TeleportContext.TargetPosition; this.TeleportContext.TargetRotation);
        ModelManager_1.ModelManager.GameModeModel.IsTeleport = !0;
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 2;
        ModelManager_1.ModelManager.GameModeModel.RenderAssetDone = e, ControllerHolder_1.ControllerHolder.WorldController.SetEnableWorldOriginTickCheck(this.TeleportContext.ClientReason, !1), WorldController_1.WorldController.StartWorldOriginInLoadingMode("Teleport"), ModelManager_1.ModelManager.CharacterModel.ExitAllSelfCenteredMode(), ModelManager_1.ModelManager.DeadReviveModel.SetSkipFallInjure(0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 慢放解除", ["Reason";
this.TeleportContext.ClientReason])
    }
    Glm()
    {
        ControllerHolder_1.ControllerHolder.RoleAudioController.SetUpdateAudioDynamicTrace(!0);
        ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1;
        ModelManager_1.ModelManager.GameModeModel.LoadingPhase = 1, ControllerHolder_1.ControllerHolder.WorldController.SetEnableWorldOriginTickCheck(this.TeleportContext.ClientReason, !0), WorldController_1.WorldController.EndWorldOriginInLoadingMode("Teleport"; this.TeleportContext.TargetPosition), ModelManager_1.ModelManager.DeadReviveModel.SetSkipFallInjure(0, !1);
        this.EmitTeleportCompleteEvent(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RestartHangingPreloadTask)
    }
}
__decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "==========伪传送:")], TeleportCore.prototype, "FakeTeleportPlayerWithLoading", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 发送传送开始事件")], TeleportCore.prototype, "EmitTeleportStartEvent", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 发送Loading打开完成事件")], TeleportCore.prototype, "EmitTeleportOpenLoadingEndEvent", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 发送修正出生位置事件")], TeleportCore.prototype, "EmitFixBornLocationEvent", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 发送传送完成事件")], TeleportCore.prototype, "EmitTeleportCompleteEvent", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 发送传送位置变更事件")], TeleportCore.prototype, "EmitTeleportChangeLocationEvent", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 流送检测")], TeleportCore.prototype, "CheckLiveLocationStreamingCompleted", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 通知服务器传送完成")], TeleportCore.prototype, "WaitServerResponse", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 预唤醒实体")], TeleportCore.prototype, "PreAwakeEntitiesFromPending", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 等待场景渲染资源完成")], TeleportCore.prototype, "WaitRenderAssetsStreamingCompleted", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 等待编队加载")], TeleportCore.prototype, "WaitTeamLoaded", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 处理传送过程中乘坐载具")], TeleportCore.prototype, "HandleTakeVehicleDuringTeleport", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 80, "传送: 回退强制延迟1.5秒")], TeleportCore.prototype, "WaitRollbackCompleted", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 传送前解除时停")], TeleportCore.prototype, "HandleTimeDilationBeforeTeleport", null), __decorate([(0, Log_1.logDecorator)("Teleport", 80, "传送: 传送后恢复时停")], TeleportCore.prototype, "HandleTimeDilationAfterTeleport", null);
exports.TeleportCore = TeleportCore;
//# sourceMappingURL=TeleportCore.js.map
