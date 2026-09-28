"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TeleportModel = exports.TeleportContext = void 0;
const Log_1 = require("../../../Core/Common/Log");
TeleportTransitionConfigById_1 = require("../../../Core/Define/ConfigQuery/TeleportTransitionConfigById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
Global_1 = require("../../Global");
GameModePromise_1 = require("../../World/Define/GameModePromise");
SeamlessTravelDefine_1 = require("../SeamlessTravel/SeamlessTravelDefine");
TeleportCore_1 = require("./TeleportCore");
TeleportSeamlessHelper_1 = require("./TeleportSeamlessHelper");
TeleportStreamingHelper_1 = require("./TeleportStreamingHelper");
TeleportTransitionHelper_1 = require("./TeleportTransitionHelper");
class TeleportContext
{
    constructor(e)
    {
        this.ClientReason = void 0;
        this.TargetPosition = void 0;
        this.TeleportMode = void 0;
        this.TargetRotation = void 0;
        this.TargetGravityDirect = void 0;
        this.TargetSpeed = void 0;
        this.ServerReason = void 0;
        this.Option = void 0;
        this.TransitionConfigId = void 0;
        this.TransitionConfig = void 0;
        this.NeedRestoreCamera = !0;
        this.GameCtx = void 0;
        this.ElevatorEntity = void 0;
        this.DisableAutoFade = !1;
        this.TeleportCfgId = void 0;
        this.NeedRequestToServer = !0;
        this.NeedWaitStreaming = !0;
        this.KeepCameraRelativeRotation = !1;
        this.KeepSpeedRelativeRotation = !1;
        this.UseCameraCutForMotionBlur = !1;
        this.TeleportCore = void 0;
        this.TeleportTransitionHelper = void 0;
        this.TeleportStreamingHelper = void 0;
        this.TeleportSeamlessHelper = void 0;
        this.TeleportContextId = 0;
        this.TeleportEntity = void 0;
        this.CheckStreamingCompletedTimerId = void 0;
        this.zIo = void 0;
        this.x$s = void 0;
        this.eTo = void 0;
        this.tTo = void 0;
        this.shh = void 0;
        this.Seamless = !1;
        this.ForceInGameLoadMode = !1;
        this.IsInSeamlessTeleport = !1;
        this.SeamlessConfig = void 0;
        this.UseTreadmill = !1;
        this.Treadmill = void 0;
        this.UseKeepKite = !1;
        this.KeepKite = void 0;
        this.UseKeepMovementMode = !1;
        this.KeepMovementMode = void 0;
        this.PostProcess = void 0;
        this.ScreenEffect = void 0;
        this.SceneEffect = void 0;
        this.SeamlessEndHandle = void 0;
        this.ScreenEffectStarted = void 0;
        this.ScreenEffectEnded = void 0;
        this.SceneEffectStarted = void 0;
        this.SceneEffectEnded = void 0;
        this.LeastTimeFinished = void 0;
        this.TreadmillLoaded = void 0;
        this.TreadmillAppeared = void 0;
        this.TreadmillDisappeared = void 0;
        this.PostProcessBlendedIn = void 0;
        this.PostProcessBlendedOut = void 0;
        this.KiteAppeared = void 0;
        this.ClientReason = e.ClientReason;
        this.TargetPosition = e.TargetPosition;
        this.TeleportMode = e.TeleportMode ?? 2;
        this.TargetRotation = e.TargetRotation;
        this.TargetGravityDirect = e.TargetGravityDirect;
        this.TargetSpeed = e.TargetSpeed;
        this.ServerReason = e.ServerReason;
        this.Option = e.Option;
        this.TransitionConfigId = e.TransitionConfigId;
        this.TransitionConfig = void 0 !== this.TransitionConfigId && 0 < this.TransitionConfigId ? TeleportModel.ParseTransitionConfig(this.TransitionConfigId) : void 0;
        this.TeleportCfgId = e.TeleportCfgId;
        this.GameCtx = e.GameCtx, e.NeedRestoreCamera && (this.NeedRestoreCamera = e.NeedRestoreCamera);
        this.TransitionConfig?.Type === IAction_1.ETeleportTransitionType.Seamless ? (this.SeamlessConfig = new SeamlessTravelDefine_1.SeamlessTravelContext; this.SeamlessConfig.ParseParamsByConfig(this.TransitionConfig); this.ForceInGameLoadMode = this.TransitionConfig.IsNormalStreamingLoad ?? !1; this.Seamless = !0) : e.Option?.R$s && (this.SeamlessConfig = new SeamlessTravelDefine_1.SeamlessTravelContext; this.SeamlessConfig.ParseParamsByProto(this.Option.R$s); this.ForceInGameLoadMode = this.Option.R$s.dRy ?? !1; this.Seamless = !0), void 0 !== e.NeedRequestToServer && (this.NeedRequestToServer = e.NeedRequestToServer), void 0 !== e.NeedWaitStreaming && (this.NeedWaitStreaming = e.NeedWaitStreaming), void 0 !== e.DisableAutoFade && (this.DisableAutoFade = e.DisableAutoFade), void 0 !== e.KeepCameraRelativeRotation && (this.KeepCameraRelativeRotation = e.KeepCameraRelativeRotation), void 0 !== e.KeepSpeedRelativeRotation && (this.KeepSpeedRelativeRotation = e.KeepSpeedRelativeRotation), void 0 !== e.UseCameraCutForMotionBlur && (this.UseCameraCutForMotionBlur = e.UseCameraCutForMotionBlur), void 0 !== e.ElevatorEntity && (this.ElevatorEntity = e.ElevatorEntity);
        this.zIo = new GameModePromise_1.GameModePromise;
        this.x$s = new GameModePromise_1.GameModePromise;
        this.eTo = new GameModePromise_1.GameModePromise;
        this.tTo = new GameModePromise_1.GameModePromise;
        this.shh = new GameModePromise_1.GameModePromise;
        this.TeleportCore = new TeleportCore_1.TeleportCore(this);
        this.TeleportTransitionHelper = new TeleportTransitionHelper_1.TeleportTransitionHelper(this);
        this.TeleportStreamingHelper = new TeleportStreamingHelper_1.TeleportStreamingHelper(this);
        this.Seamless && (this.TeleportSeamlessHelper = new TeleportSeamlessHelper_1.TeleportSeamlessHelper(this), void 0 !== this.KeepCameraRelativeRotation) && (this.KeepCameraRelativeRotation = !0)
    }
    get StreamingCompleted()
    {
        return this.zIo
    }
    get VoxelStreamingCompleted()
    {
        return this.x$s
    }
    get TeleportFinishRequest()
    {
        return this.eTo
    }
    get CgTeleportCompleted()
    {
        return this.tTo
    }
    get TeleportWaitRequest()
    {
        return this.shh
    }
    static CreateContext(e)
    {
        e = new TeleportContext(e);
        return this.yFf += 1;
        e.TeleportContextId = this.yFf, e
    }
    InitSeamlessContext()
    {
        this.ScreenEffectStarted = new GameModePromise_1.GameModePromise;
        this.ScreenEffectEnded = new GameModePromise_1.GameModePromise;
        this.SceneEffectStarted = new GameModePromise_1.GameModePromise;
        this.SceneEffectEnded = new GameModePromise_1.GameModePromise;
        this.LeastTimeFinished = new GameModePromise_1.GameModePromise;
        this.TreadmillLoaded = new GameModePromise_1.GameModePromise;
        this.TreadmillAppeared = new GameModePromise_1.GameModePromise;
        this.TreadmillDisappeared = new GameModePromise_1.GameModePromise;
        this.PostProcessBlendedIn = new GameModePromise_1.GameModePromise;
        this.PostProcessBlendedOut = new GameModePromise_1.GameModePromise;
        this.KiteAppeared = new GameModePromise_1.GameModePromise
    }
}(exports.TeleportContext = TeleportContext).yFf = 0;
class TeleportModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.TFf = [];
        this.SFf = void 0;
        this.MFf = void 0;
        this.TAg = void 0;
        this.EFf = void 0;
        this.Bxe = void 0;
        this.bAg = void 0;
        this.RAg = void 0;
        this.TB0 = !1;
        this.IFf = !0
    }
    get TeleportContext()
    {
        if (0 !== this.TFf.length) return this.TFf[this.TFf.length - 1]
    }
    get IsTeleport()
    {
        return 0 < this.TFf.length
    }
    get StartPosition()
    {
        return this.SFf
    }
    get StartRotation()
    {
        return this.MFf
    }
    get StartGravityDirect()
    {
        return this.TAg
    }
    get TargetPosition()
    {
        return this.EFf
    }
    get TargetRotation()
    {
        return this.Bxe
    }
    get TargetGravityDirect()
    {
        return this.bAg
    }
    get CameraStartRotation()
    {
        return this.RAg
    }
    get IsSkillBlocked()
    {
        return this.TB0
    }
    set IsSkillBlocked(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "设置是否禁止释放技能", ["IsSkillBlocked", e]);
        this.TB0 = e
    }
    SetAllowTeleportByUi(e, t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "传送: 设置是否允许UI发起传送", ["AllowTeleport", e], ["Reason", t]);
        this.IFf = e
    }
    get AllowTeleportByUi()
    {
        return this.IFf
    }
    OnInit()
    {
        return this.SFf = Vector_1.Vector.Create();
        this.EFf = Vector_1.Vector.Create();
        this.MFf = Rotator_1.Rotator.Create();
        this.RAg = Rotator_1.Rotator.Create();
        this.Bxe = Rotator_1.Rotator.Create();
        this.TAg = Vector_1.Vector.Create();
        this.bAg = Vector_1.Vector.Create(), !0
    }
    OnClear()
    {
        return this.SFf = void 0;
        this.EFf = void 0;
        this.MFf = void 0;
        this.RAg = void 0;
        this.Bxe = void 0;
        this.TAg = void 0;
        this.bAg = void 0, TeleportModel.ve.clear(), !0
    }
    OnLeaveLevel()
    {
        return this.SetAllowTeleportByUi(!0, "OnLeaveLevel"), !0
    }
    GetIsKeepingCurrentMovementMode()
    {
        var e, t;
        return !!(this.TeleportContext && this.TeleportContext.IsInSeamlessTeleport && this.TeleportContext.KeepMovementMode?.IsActive) && (e = (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.MoveComp?.CharacterMovement)?.MovementMode; t = t?.CustomMovementMode, void 0 !== e) && void 0 !== t && this.TeleportContext.KeepMovementMode.TargetMovementMode === e && this.TeleportContext.KeepMovementMode.TargetCustomMode === t
    }
    CreateContext(e)
    {
        0 < this.TFf.length && Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 80, "传送: 尝试在传送过程中再次发起传送, 需要关注");
        e = TeleportContext.CreateContext(e);
        return this.TFf.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "创建上下文", ["TeleportContextId", e.TeleportContextId], ["ClientReason", e.ClientReason], ["ServerReason", e.ServerReason]), e
    }
    RemoveContext(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "移除上下文", ["TeleportContextId", t.TeleportContextId]);
        for (let e = 0; e < this.TFf.length; e++)
            if (this.TFf[e] === t) return void this.TFf.splice(e);
        Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 80, "移除上下文失败", ["TeleportContextId", t.TeleportContextId])
    }
    static ParseTransitionConfig(t)
    {
        var e = TeleportModel.ve.get(t);
        if (e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "传送过渡配置缓存命中, 直接读取缓存结果", ["ConfigId", t]), e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 80, "传送过渡配置JSON解析", ["ConfigId", t]);
        e = TeleportTransitionConfigById_1.configTeleportTransitionConfigById.GetConfig(t);
        if (e)
        {
            e = e.Data;
            if (e) try
            {
                var i = JSON.parse(e);
                return TeleportModel.ve.set(t, i), i
            }
            catch (e)
            {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("TeleportMisc", 80, "传送过渡配置JSON解析失败", e, ["Error", e.message], ["ConfigId", t]) : Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 80, "传送过渡配置JSON解析失败", ["Error", e], ["ConfigId", t])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TeleportMisc", 80, "传送过渡配置查询失败: Data为空", ["ConfigId", t])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TeleportMisc", 80, "传送过渡配置查询失败: 未找到配置", ["ConfigId", t])
    }
}(exports.TeleportModel = TeleportModel).ve = new Map;
//# sourceMappingURL=TeleportModel.js.map
