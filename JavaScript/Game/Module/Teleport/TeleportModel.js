"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeleportModel = exports.TeleportContext = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../Global"),
    GameModePromise_1 = require("../../World/Define/GameModePromise"),
    SeamlessTravelDefine_1 = require("../SeamlessTravel/SeamlessTravelDefine"),
    TeleportCore_1 = require("./TeleportCore"),
    TeleportSeamlessHelper_1 = require("./TeleportSeamlessHelper"),
    TeleportStreamingHelper_1 = require("./TeleportStreamingHelper"),
    TeleportTransitionHelper_1 = require("./TeleportTransitionHelper");
class TeleportContext {
    constructor(e) {
        this.ClientReason = void 0, this.TargetPosition = void 0, this.TeleportMode = void 0, this.TargetRotation = void 0, this.TargetGravityDirect = void 0, this.TargetSpeed = void 0, this.ServerReason = void 0, this.Option = void 0, this.NeedRestoreCamera = !0, this.GameCtx = void 0, this.ElevatorEntity = void 0, this.DisableAutoFade = !1, this.TeleportCfgId = void 0, this.NeedRequestToServer = !0, this.NeedWaitStreaming = !0, this.KeepCameraRelativeRotation = !1, this.KeepSpeedRelativeRotation = !1, this.ConstrainRotatorAxis = !0, this.TeleportCore = void 0, this.TeleportTransitionHelper = void 0, this.TeleportStreamingHelper = void 0, this.TeleportSeamlessHelper = void 0, this.TeleportContextId = 0, this.TeleportEntity = void 0, this.CheckStreamingCompletedTimerId = void 0, this.zIo = void 0, this.x$s = void 0, this.eTo = void 0, this.tTo = void 0, this.shh = void 0, this.Seamless = !1, this.IsInSeamlessTeleport = !1, this.SeamlessConfig = void 0, this.UseTreadmill = !1, this.Treadmill = void 0, this.UseKeepKite = !1, this.KeepKite = void 0, this.UseKeepMovementMode = !1, this.KeepMovementMode = void 0, this.PostProcess = void 0, this.ScreenEffect = void 0, this.SceneEffect = void 0, this.SeamlessEndHandle = void 0, this.ScreenEffectStarted = void 0, this.ScreenEffectEnded = void 0, this.SceneEffectStarted = void 0, this.SceneEffectEnded = void 0, this.LeastTimeFinished = void 0, this.TreadmillLoaded = void 0, this.TreadmillAppeared = void 0, this.TreadmillDisappeared = void 0, this.PostProcessBlendedIn = void 0, this.PostProcessBlendedOut = void 0, this.KiteAppeared = void 0, this.ClientReason = e.ClientReason, this.TargetPosition = e.TargetPosition, this.TeleportMode = e.TeleportMode ?? 2, this.TargetRotation = e.TargetRotation, this.TargetGravityDirect = e.TargetGravityDirect, this.TargetSpeed = e.TargetSpeed, this.ServerReason = e.ServerReason, this.Option = e.Option, this.TeleportCfgId = e.TeleportCfgId, this.GameCtx = e.GameCtx, e.NeedRestoreCamera && (this.NeedRestoreCamera = e.NeedRestoreCamera), e.Option?.R$s && (this.Seamless = !0), void 0 !== e.NeedRequestToServer && (this.NeedRequestToServer = e.NeedRequestToServer), void 0 !== e.NeedWaitStreaming && (this.NeedWaitStreaming = e.NeedWaitStreaming), void 0 !== e.DisableAutoFade && (this.DisableAutoFade = e.DisableAutoFade), void 0 !== e.KeepCameraRelativeRotation && (this.KeepCameraRelativeRotation = e.KeepCameraRelativeRotation), void 0 !== e.KeepSpeedRelativeRotation && (this.KeepSpeedRelativeRotation = e.KeepSpeedRelativeRotation), void 0 !== e.ConstrainRotatorAxis && (this.ConstrainRotatorAxis = e.ConstrainRotatorAxis), this.zIo = new GameModePromise_1.GameModePromise, this.x$s = new GameModePromise_1.GameModePromise, this.eTo = new GameModePromise_1.GameModePromise, this.tTo = new GameModePromise_1.GameModePromise, this.shh = new GameModePromise_1.GameModePromise, this.TeleportCore = new TeleportCore_1.TeleportCore(this), this.TeleportTransitionHelper = new TeleportTransitionHelper_1.TeleportTransitionHelper(this), this.TeleportStreamingHelper = new TeleportStreamingHelper_1.TeleportStreamingHelper(this), this.Seamless && (this.TeleportSeamlessHelper = new TeleportSeamlessHelper_1.TeleportSeamlessHelper(this), void 0 !== this.KeepCameraRelativeRotation) && (this.KeepCameraRelativeRotation = !0)
    }
    get StreamingCompleted() {
        return this.zIo
    }
    get VoxelStreamingCompleted() {
        return this.x$s
    }
    get TeleportFinishRequest() {
        return this.eTo
    }
    get CgTeleportCompleted() {
        return this.tTo
    }
    get TeleportWaitRequest() {
        return this.shh
    }
    static CreateContext(e) {
        e = new TeleportContext(e);
        return this.vFf += 1, e.TeleportContextId = this.vFf, e
    }
    InitSeamlessContext() {
        this.SeamlessConfig = new SeamlessTravelDefine_1.SeamlessTravelContext, this.SeamlessConfig.ParseConfig(this.Option.R$s), this.ScreenEffectStarted = new GameModePromise_1.GameModePromise, this.ScreenEffectEnded = new GameModePromise_1.GameModePromise, this.SceneEffectStarted = new GameModePromise_1.GameModePromise, this.SceneEffectEnded = new GameModePromise_1.GameModePromise, this.LeastTimeFinished = new GameModePromise_1.GameModePromise, this.TreadmillLoaded = new GameModePromise_1.GameModePromise, this.TreadmillAppeared = new GameModePromise_1.GameModePromise, this.TreadmillDisappeared = new GameModePromise_1.GameModePromise, this.PostProcessBlendedIn = new GameModePromise_1.GameModePromise, this.PostProcessBlendedOut = new GameModePromise_1.GameModePromise, this.KiteAppeared = new GameModePromise_1.GameModePromise
    }
}(exports.TeleportContext = TeleportContext).vFf = 0;
class TeleportModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.IFf = [], this.yFf = void 0, this.SFf = void 0, this.yAg = void 0, this.MFf = void 0, this.Bxe = void 0, this.SAg = void 0, this.MAg = void 0, this.EFf = !0
    }
    get TeleportContext() {
        if (0 !== this.IFf.length) return this.IFf[this.IFf.length - 1]
    }
    get IsTeleport() {
        return 0 < this.IFf.length
    }
    get StartPosition() {
        return this.yFf
    }
    get StartRotation() {
        return this.SFf
    }
    get StartGravityDirect() {
        return this.yAg
    }
    get TargetPosition() {
        return this.MFf
    }
    get TargetRotation() {
        return this.Bxe
    }
    get TargetGravityDirect() {
        return this.SAg
    }
    get CameraStartRotation() {
        return this.MAg
    }
    SetAllowTeleportByUi(e, t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 设置是否允许UI发起传送", ["AllowTeleport", e], ["Reason", t]), this.EFf = e
    }
    get AllowTeleportByUi() {
        return this.EFf
    }
    OnInit() {
        return this.yFf = Vector_1.Vector.Create(), this.MFf = Vector_1.Vector.Create(), this.SFf = Rotator_1.Rotator.Create(), this.MAg = Rotator_1.Rotator.Create(), this.Bxe = Rotator_1.Rotator.Create(), this.yAg = Vector_1.Vector.Create(), this.SAg = Vector_1.Vector.Create(), !0
    }
    OnClear() {
        return this.yFf = void 0, this.MFf = void 0, this.SFf = void 0, this.MAg = void 0, this.Bxe = void 0, this.yAg = void 0, !(this.SAg = void 0)
    }
    OnLeaveLevel() {
        return this.SetAllowTeleportByUi(!0, "OnLeaveLevel"), !0
    }
    GetIsKeepingCurrentMovementMode() {
        var e, t;
        return !!(this.TeleportContext && this.TeleportContext.IsInSeamlessTeleport && this.TeleportContext.KeepMovementMode?.IsActive) && (e = (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.MoveComp?.CharacterMovement)?.MovementMode, t = t?.CustomMovementMode, void 0 !== e) && void 0 !== t && this.TeleportContext.KeepMovementMode.TargetMovementMode === e && this.TeleportContext.KeepMovementMode.TargetCustomMode === t
    }
    CreateContext(e) {
        0 < this.IFf.length && Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 79, "传送: 尝试在传送过程中再次发起传送, 需要关注");
        e = TeleportContext.CreateContext(e);
        return this.IFf.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 创建上下文", ["TeleportContextId", e.TeleportContextId], ["ClientReason", e.ClientReason], ["ServerReason", e.ServerReason]), e
    }
    RemoveContext(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 移除上下文", ["TeleportContextId", t.TeleportContextId]);
        for (let e = 0; e < this.IFf.length; e++)
            if (this.IFf[e] === t) return void this.IFf.splice(e);
        Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 79, "传送: 移除上下文失败", ["TeleportContextId", t.TeleportContextId])
    }
}
exports.TeleportModel = TeleportModel;
//# sourceMappingURL=TeleportModel.js.map