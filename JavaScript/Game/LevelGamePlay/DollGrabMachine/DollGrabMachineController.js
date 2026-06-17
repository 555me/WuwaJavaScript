"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachineController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    UiManager_1 = require("../../Ui/UiManager"),
    DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabMachineController extends ControllerBase_1.ControllerBase {
    static get IsGameplayReady() {
        return this.MU0
    }
    static get IsEndlessMode() {
        return this.Dhp?.IsEndlessMode ?? !1
    }
    static get LeaveDollCount() {
        return this.Dhp?.LeaveDollCount ?? 0
    }
    static get CurrentDropItemList() {
        return this.Dhp?.CurrentDropItemList
    }
    static get PlayCost() {
        return this.Dhp?.PlayCost ?? 0
    }
    static get HasGrabbingActor() {
        return this.Dhp?.HasGrabbingActor ?? !1
    }
    static OnInit() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 93,
            "[DollGrabMachineController] 初始化"), ModelManager_1.ModelManager.DollGrabModel
            .LoadDollGrabMachineGlobalConfig(), this.PauseTick(), !0
    }
    static RegisterDollGrabMachine(e) {
        this.C10.has(e) || (this.C10.add(e), ModelManager_1.ModelManager.DollGrabModel.LoadDollGrabClawSequence(
            this.p10))
    }
    static UnregisterDollGrabMachine(e) {
        this.C10.has(e) && (this.C10.delete(e), 0 === this.C10.size) && (ModelManager_1.ModelManager
            .DollGrabModel.DollGrabClawSequence = void 0)
    }
    static StartDollGrabMachine(e) {
        var t, i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetDollGrabMachineId);
        i && i.Entity ? (this.Dhp = i.Entity.GetComponent(372), this.Dhp ? (i = i.Entity.GetComponent(218)) ? (
                MathUtils_1.MathUtils.CommonTempVector.FromUeVector(ModelManager_1.ModelManager
                    .DollGrabModel.DollGrabMachineGlobalConfig.相机位置), MathUtils_1.MathUtils
                .CommonTempRotator.FromUeRotator(ModelManager_1.ModelManager.DollGrabModel
                    .DollGrabMachineGlobalConfig.相机旋转), t = new DollGrabDefine_1.DollGrabCameraConfig(
                    MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator,
                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡入时间,
                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.淡出时间,
                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头碰撞,
                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.关闭镜头虚化,
                    ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.Fov), this.Dhp
                .StartDissolve(), ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(i, t,
                    DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON, e => {
                        1 === e && (TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                            "DollGrabMachineView"), UiManager_1.UiManager.OpenView(
                            "DollGrabMachineView"))
                    })) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[StartDollGrabMachineInternal] 娃娃机实体没有SceneItemActorComponent组件") : Log_1.Log
        .CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                "[StartDollGrabMachine] 娃娃机实体没有SceneItemDollGrabMachineComponent组件", ["entityId", e
                    .TargetDollGrabMachineId
                ])) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
            "[StartDollGrabMachine] 娃娃机实体不存在", ["entityId", e.TargetDollGrabMachineId])
    }
    static RegisterTick(e) {
        this.CLp.has(e) || (this.CLp.add(e), this.ResumeTick())
    }
    static UnregisterTick(e) {
        this.CLp.has(e) && (this.CLp.delete(e), 0 === this.CLp.size) && this.PauseTick()
    }
    static CheckRegisterTick(e) {
        return this.CLp.has(e)
    }
    static OnTick(e) {
        super.OnTick(e), this.MU0 && (this.mLp -= e, this.EU0 -= e, this.EU0 < 0 && (this.EU0 = 0), this.mLp <=
            0) && this.PreExitDollGrabMachine("TimeUp");
        for (const t of this.CLp) t.ExecuteTick(e)
    }
    static OnClickMoveInput(e, t) {
        if (this.MU0 && this.Dhp && 0 === this.Dhp.ClawState?.ClawState) {
            0 === t ? this.ESm.add(e) : this.ESm.delete(e), this.Dhp.ClawMoveDirection.Y = 0, this.Dhp
                .ClawMoveDirection.X = 0;
            for (const i of this.ESm) switch (i) {
                case "向前移动":
                    --this.Dhp.ClawMoveDirection.Y;
                    break;
                case "向后移动":
                    this.Dhp.ClawMoveDirection.Y += 1;
                    break;
                case "向左移动":
                    --this.Dhp.ClawMoveDirection.X;
                    break;
                case "向右移动":
                    this.Dhp.ClawMoveDirection.X += 1
            }
        }
    }
    static OnClickStart() {
        var e;
        !this.pct && this.Dhp && ((e = Protocol_1.Aki.Protocol.K30.create())
            .ox0 = this.Dhp.Entity.GetComponent(0)
            .GetCreatureDataId(), this.pct = !0, Net_1.Net.Call(28692, e, e => {
                if (this.pct = !1, void 0 !== e) switch (e.Q4n) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnDollGrabMachineStartCoolDown, this.Uhp);
                        break;
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrNotEnoughItem:
                        Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                            "[StartDollGrabMachine] 玩家贝币不足");
                        break;
                    default:
                        Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93,
                            "[StartDollGrabMachine] 开启玩法请求失败", ["errorCode", e.Q4n])
                }
            }))
    }
    static OnClickGrab() {
        this.MU0 && this.Dhp && 0 === this.Dhp.ClawState?.ClawState && this.Dhp.ChangeClawState(3)
    }
    static PreExitDollGrabMachine(t, e = !1) {
        if (!this.pct && this.Dhp)
            if (this.MU0) {
                const i = () => {
                    var e = Protocol_1.Aki.Protocol._10.create();
                    e.ox0 = this.Dhp.Entity.GetComponent(0)
                        .GetCreatureDataId(), this.pct = !0, Net_1.Net.Call(24221, e, e => {
                            this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ?
                                Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 93,
                                    "[OnClickEsc] Proto_DollGrabStopRequest", ["errorCode", e.Q4n]
                                    ) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                        .OnDollGrabMachineEnd, t), this.Dhp
                                ?.OnStopDollGrabMachine(), this.MU0 = !1, this.ESm.clear(), this
                                    .mLp = 0, this.gLp = 0, this.EU0 = 0))
                        })
                };
                e ? (this.pct = !0, (e = Protocol_1.Aki.Protocol.L_0.create())
                    .ox0 = this.Dhp.Entity.GetComponent(0)
                    .GetCreatureDataId(), Net_1.Net.Call(29108, e, e => {
                        this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ?
                            Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 93,
                                "[PauseDollGrabMachine] Proto_DollGrabPauseEndRequest fail", [
                                    "errorCode", e.Q4n
                                ]) : (this.ResumeTick(), this.Dhp.ResumeDollGrabMachine(),
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnDollGrabMachineResume), i()))
                    })) : i()
            } else "Exit" === t && (UiManager_1.UiManager.CloseView("DollGrabMachineView"), this.Dhp
                .StopDissolve(), this.Dhp = void 0, ModelManager_1.ModelManager.DollGrabModel
                .ExecuteRestorePlayerCamera(DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON))
    }
    static ExitDollGrabMachine() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, this.fLp) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, this
                .fLp), this.Dhp.StopDissolve(), this.Dhp = void 0, UiManager_1.UiManager.CloseView(
                "DollGrabMachineView"), ModelManager_1.ModelManager.DollGrabModel.ExecuteRestorePlayerCamera(
                DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON)
    }
    static RestartDollGrabMachine() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineRestart)
    }
    static get RemainingTime() {
        return this.mLp
    }
    static get RemainingTimeLimit() {
        return this.gLp
    }
    static get AddRemainingTime() {
        return this.EU0
    }
    static PauseDollGrabMachine(t = !1) {
        var e;
        this.Dhp && !this.pct && (this.MU0 ? (this.pct = !0, (e = Protocol_1.Aki.Protocol.T_0.create())
                .ox0 = this.Dhp.Entity.GetComponent(0)
                .GetCreatureDataId(), Net_1.Net.Call(15135, e, e => {
                    this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1
                        .Log.CheckError() && Log_1.Log.Error("RollBlock", 93,
                            "[PauseDollGrabMachine] Proto_DollGrabPauseStartRequest fail", [
                                "errorCode", e.Q4n
                            ]) : (this.PauseTick(), this.Dhp.PauseDollGrabMachine(), t ? (
                            UiManager_1.UiManager.OpenView("DollGrabMachineHelpInfoView"),
                            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView,
                                this.jz0)) : UiManager_1.UiManager.OpenView(
                            "DollGrabMachinePauseView"), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.OnDollGrabMachinePause)))
                })) : t ? UiManager_1.UiManager.OpenView("DollGrabMachineHelpInfoView") : this
            .PreExitDollGrabMachine("Exit"))
    }
    static ResumeDollGrabMachine() {
        var e;
        this.MU0 && this.Dhp && !this.pct && (this.pct = !0, (e = Protocol_1.Aki.Protocol.L_0.create())
            .ox0 = this.Dhp.Entity.GetComponent(0)
            .GetCreatureDataId(), Net_1.Net.Call(29108, e, e => {
                this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log
                    .CheckError() && Log_1.Log.Error("RollBlock", 93,
                        "[PauseDollGrabMachine] Proto_DollGrabPauseEndRequest fail", ["errorCode", e
                            .Q4n
                        ]) : (this.ResumeTick(), this.Dhp.ResumeDollGrabMachine(), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineResume)))
            }))
    }
}
exports.DollGrabMachineController = DollGrabMachineController, (_a = DollGrabMachineController)
    .Dhp = void 0, DollGrabMachineController.ESm = new Set, DollGrabMachineController.MU0 = !1,
    DollGrabMachineController.pct = !1, DollGrabMachineController.C10 = new Set, DollGrabMachineController.CLp =
    new Set, DollGrabMachineController.gLp = 0, DollGrabMachineController.mLp = 0, DollGrabMachineController.EU0 = 0,
    DollGrabMachineController.p10 = () => {
        for (const e of _a.C10) e.OnClawSequenceLoaded()
    }, DollGrabMachineController.Uhp = () => {
        var e = Protocol_1.Aki.Protocol.Nfp.create();
        e.ox0 = _a.Dhp.Entity.GetComponent(0)
            .GetCreatureDataId(), _a.pct = !0, Net_1.Net.Call(21870, e, e => {
                _a.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() &&
                    Log_1.Log.Error("DollGrabMachine", 93, "[StartDollGrabMachine] 开启玩法请求失败", ["errorCode", e
                        .Q4n
                    ]) : (_a.MU0 = !0, _a.Dhp.OnStartDollGrabMachine(), _a.mLp = 1e3 * _a.Dhp.TimeLimit, _a
                        .gLp = _a.mLp, UiManager_1.UiManager.OpenView("DollGrabFloatCountDownView"),
                        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                            .OnDollGrabMachineRemainingTimeAdd, _a.fLp) || EventSystem_1.EventSystem.Add(
                            EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, _a.fLp)))
            })
    }, DollGrabMachineController.fLp = e => {
        _a.mLp += e, _a.EU0 += e, _a.mLp > _a.gLp && (_a.EU0 -= _a.mLp - _a.gLp, _a.mLp = _a.gLp), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[OnAddRemainingTime] 剩余时间增加", ["addTime", e], [
            "RemainingTime", _a.mLp
        ])
    }, DollGrabMachineController.jz0 = e => {
        _a.MU0 && "DollGrabMachineHelpInfoView" === e && _a.ResumeDollGrabMachine()
    };
//# sourceMappingURL=DollGrabMachineController.js.map
