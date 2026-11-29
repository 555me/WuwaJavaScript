"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TeleportController = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
AsyncTask_1 = require("../../World/Task/AsyncTask");
TaskBase_1 = require("../../World/Task/TaskBase");
TaskSystem_1 = require("../../World/Task/TaskSystem");
LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController");
STREAMING_SOURCE_RADIUS_TELEPORT_NO_LOADING = 3e3;
class TeleportController extends ControllerBase_1.ControllerBase
{
    static async TeleportPlayer(e)
    {
        if (ModelManager_1.ModelManager.TeleportModel.IsTeleport) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 80, "传送玩家失败, 当前正在传送中", ["ClientReason", e.ClientReason], ["ServerReason", e.ServerReason]), !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家: 开始==========");
        var e = ModelManager_1.ModelManager.TeleportModel.CreateContext(e);
        return !!e && (e = await this.S3f(e, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家: 完成=========="), e)
    }
    static async TeleportPlayerInVehicle(e)
    {
        if (ModelManager_1.ModelManager.TeleportModel.IsTeleport) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 80, "传送玩家(载具状态)失败, 当前正在传送中", ["ClientReason", e.ClientReason], ["ServerReason", e.ServerReason]), !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家(载具状态): 开始==========");
        var e = ModelManager_1.ModelManager.TeleportModel.CreateContext(e);
        return !!e && (e = await this.S3f(e, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家(载具状态): 完成=========="), e)
    }
    static async S3f(r, t)
    {
        ModelManager_1.ModelManager.GameModeModel.AddLoadMapHandle("TeleportPlayerGuard");
        var e = new AsyncTask_1.AsyncTask("TeleportPlayerInternal", async () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 40, "Teleport:执行传送Task", ["TeleportMode", r.TeleportMode], ["isInVehicle", t]), ModelManager_1.ModelManager.GameModeModel.RemoveLoadMapHandle("TeleportPlayerGuard");
            var e = r.TeleportCore;
            let o = !1;
            try
            {
                switch (r.TeleportMode)
                {
                    case 0:
                        o = this.wlm(r.ServerReason) ? await e.FakeTeleportPlayerWithLoading() : await e.TeleportPlayerWithLoading(t);
                        break;
                    case 1:
                        o = await e.TeleportPlayerNoLoading(t);
                        break;
                    case 2:
                        o = this.QueryCanTeleportNoLoading(r.TargetPosition) ? await e.TeleportPlayerNoLoading(t) : await e.TeleportPlayerWithLoading(t);
                        break;
                    default:
                        Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "TeleportPlayerInternal失败, 不支持的传送类型", ["TeleportMode", r.TeleportMode]);
                        o = !1
                }
                return o
            }
            finally
            {
                ModelManager_1.ModelManager.TeleportModel.RemoveContext(r);
                ModelManager_1.ModelManager.TeleportModel.IsSkillBlocked = !1;
                this.kFf()
            }
        }, void 0, void 0, new TaskBase_1.TaskInterruptOptions(TaskBase_1.ETaskPriority.High));
        return TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run(), e.Promise
    }
    static async TeleportElevatorAndPlayerSeparately(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家(电梯): 开始==========");
        let o = !1;
        e = ModelManager_1.ModelManager.TeleportModel.CreateContext(e);
        try
        {
            o = await e.TeleportCore.TeleportElevatorAndPlayerSeparately()
        }
        finally
        {
            ModelManager_1.ModelManager.TeleportModel.RemoveContext(e)
        }
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "==========传送玩家(电梯): 完成=========="), o
    }
    static QueryCanTeleportNoLoading(e)
    {
        var o, r;
        return Global_1.Global.BaseCharacter?.IsValid() ? !ModelManager_1.ModelManager.GameModeModel.UseWorldPartition || (o = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass()), (r = new UE.WorldPartitionStreamingQuerySource).Location = e.op_ToVector(); r.bUseGridLoadingRange = !1; r.Radius = STREAMING_SOURCE_RADIUS_TELEPORT_NO_LOADING, (e = UE.NewArray(UE.WorldPartitionStreamingQuerySource)).Add(r), o.IsStreamingCompleted(2, e, !1, void 0, void 0, !0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 80, "查询是否可以无加载传送: 失败, 找不到当前玩家"), !1)
    }
    static wlm(e)
    {
        return !(e !== Protocol_1.Aki.Protocol.v4s.SL_ && e !== Protocol_1.Aki.Protocol.v4s.Xvs && e !== Protocol_1.Aki.Protocol.v4s.Proto_Fall || !ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) || !(e !== Protocol_1.Aki.Protocol.v4s.cVu || !ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot())
    }
    static OnInit()
    {
        return Net_1.Net.Register(17553; this.AIo), Net_1.Net.Register(23142; this.Nkl), Net_1.Net.Register(26831; this.P$_), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(17553), Net_1.Net.UnRegister(23142), Net_1.Net.UnRegister(26831), !0
    }
    static OnTick(e)
    {
        var o = ModelManager_1.ModelManager.TeleportModel.TeleportContext;
        o && o.Seamless && (o.Treadmill?.Tick(e), o.PostProcess?.Tick(e), o.KeepMovementMode?.Tick(e)), ModelManager_1.ModelManager.TeleportModel.IsTeleport || this.kFf()
    }
    static kFf()
    {
        void 0 !== TeleportController.JFf ? this.AIo(TeleportController.JFf) : void 0 !== TeleportController.ZFf && this.Nkl(TeleportController.ZFf)
    }
    static async TeleportToPositionNoLoading(e, o, r; t = !0)
    {
        var a;
        return Global_1.Global.BaseCharacter?.IsValid() ? ((a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(254)?.IsDriver) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "无加载传送: 传送时正在驾驶载具, 切换为载具传送接口", ["Reason", r]); e = {
            ClientReason: r,
            TargetPosition: e,
            TargetRotation: o,
            NeedRestoreCamera: t,
            TeleportMode: 1
        }, a ? this.TeleportPlayerInVehicle(e) : this.TeleportPlayer(e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "无加载传送: 失败, 找不到当前玩家", ["Reason", r]), !1)
    }
    static eNf()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1);
        return !!e && !!e.Entity.CheckGetComponent(254).VehicleEntity
    }
    static Fkl(e, o, r, t)
    {
        var a;
        l = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        l?.Valid ? ((a = ControllerHolder_1.ControllerHolder.CharacterController.GetActorComponent(l)).SetActorRotation(r.ToUeRotator(), "ResetLocationForZRangeNotify"), l.Entity.GetComponent(52)?.SetGravityByPriority(0, t, !0, -1, !0); r = Vector_1.Vector.Create(o), (t = l.Entity.GetComponent(3)) ? t.FixBornLocation("ResetLocationForZRangeNotify", !0, r, !1, !0) : a.SetActorLocation(r.ToUeVector(), "ResetLocationForZRangeNotify", !1), a.MoveComp?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy), l.Entity.GetComponent(76)?.ClearReplaySamples(), EventSystem_1.EventSystem.EmitWithTarget(l.Entity, EventDefine_1.EEventName.TeleportChangeLocation), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送载具：设置载具实体位置", ["CreatureDataId", l.CreatureDataId], ["PbDataId", l.PbDataId], ["EntityId", l.Entity.Id], ["Location", r.ToString()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 49, "传送载具：实体已无效", ["CreatureDataId", e])
    }
    static OnLeaveLevel()
    {
        var e = ModelManager_1.ModelManager.TeleportModel.TeleportContext;
        return e && (e.CheckStreamingCompletedTimerId && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Teleport", 80, "传送: 终止. 原因: 离开关卡"), TimerSystem_1.GameplayTimerSystem.Has(e.CheckStreamingCompletedTimerId) && TimerSystem_1.GameplayTimerSystem.Remove(e.CheckStreamingCompletedTimerId); e.CheckStreamingCompletedTimerId = void 0), e.VoxelStreamingCompleted?.SetResult(!0), e.StreamingCompleted?.SetResult(!0)), !0
    }
}
exports.TeleportController = TeleportController, (_a = TeleportController).JFf = void 0;
TeleportController.ZFf = void 0;
TeleportController.AIo = e =>
{
    var o = e.l9_ ? Vector_1.Vector.Create(e.l9_).ToUeVector() : Vector_1.Vector.ZeroVectorDouble;
    r = e.g8n ? Rotator_1.Rotator.Create(e.g8n.Y, e.g8n.Z, e.g8n.X).ToUeRotator() : Rotator_1.Rotator.ZeroRotator;
    t = e.ZE_ ? Vector_1.Vector.Create(e.ZE_) : Vector_1.Vector.DownVectorProxy;
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 收到传送协议", ["Context", JSON.stringify(e.cvs)], ["Pos", e.l9_], ["Rot", e.g8n], ["Gravity", e.ZE_], ["Reason", e.x9n]), ModelManager_1.ModelManager.TeleportModel.IsTeleport ? (TeleportController.JFf = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "传送: 传送中再次收到传送协议, 缓存", ["SeverTeleportReason", e.x9n])) : (TeleportController.JFf = void 0, ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
    {
        ClientReason: "OnTeleportNotify",
        TargetPosition: o,
        TargetRotation: r,
        TargetGravityDirect: t,
        TeleportMode: 0,
        ServerReason: e.x9n,
        TransitionConfigId: e.M90,
        Option: e.f5n,
        DisableAutoFade: e.FI_,
        TeleportCfgId: e.cvs?.Rkf?.w2s,
        GameCtx: e.cvs
    }))
}, TeleportController.P$_ = o =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 46, "收到上线播放CG请求", ["Name", o.x$_]), LevelLoadingController_1.LevelLoadingController.OpenLoading(7, 2);
    ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = !0, LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(19, 5, void 0, o.x$_, () =>
    {
        var e = Protocol_1.Aki.Protocol.D$_.create();
        e.x$_ = o.x$_, o.x$_ || Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 46, "收到的CG名称不存在", ["Name", o.x$_]), Net_1.Net.Call(25361, e; e =>
        {
            e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 46, "播放CG完成请求失败", ["ErrorCode", e.Cvs]), ModelManager_1.ModelManager.TeleportModel.TeleportContext?.CgTeleportCompleted?.SetResult(!0), ModelManager_1.ModelManager.GameModeModel.VideoStartPromise?.SetResult(!0), LevelLoadingController_1.LevelLoadingController.CloseLoading(19), LevelLoadingController_1.LevelLoadingController.CloseLoading(7)
        })
    }, !1)
};
TeleportController.Nkl = e =>
{
    var o, r, t, a;
    e.P5n ? (o = MathUtils_1.MathUtils.LongToNumber(e.HI_); r = 0 < e.VI_.length; t = new UE.VectorDouble(e.P5n.X, e.P5n.Y, e.P5n.Z); a = Rotator_1.Rotator.Create(e.g8n?.Pitch ?? 0, e.g8n?.Yaw ?? 0, e.g8n?.Roll ?? 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 80, "OnTeleportVehicleNotify", ["Position", t], ["Rotation", a], ["Reason", e.x9n]), r ? ModelManager_1.ModelManager.TeleportModel.IsTeleport ? (TeleportController.ZFf = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Teleport", 80, "传送中服务器再次发起载具传送, 缓存TeleportVehicleNotify", ["SeverTeleportReason", e.x9n])) : _a.eNf() ? (TeleportController.ZFf = void 0, ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
    {
        ClientReason: "OnTeleportVehicleNotify",
        TargetPosition: t,
        TargetRotation: a,
        TeleportMode: e.$I_ ? 2 : 0,
        ServerReason: e.x9n,
        Option: e.f5n
    })) : (TeleportController.ZFf = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Teleport", 80, "服务器发起载具传送时玩家还不在载具上, 缓存TeleportVehicleNotify", ["SeverTeleportReason", e.x9n])) : _a.Fkl(o, t, a, Vector_1.Vector.DownVectorProxy)) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 19, "传送载具：目标位置错误")
};
//# sourceMappingURL=TeleportController.js.map
