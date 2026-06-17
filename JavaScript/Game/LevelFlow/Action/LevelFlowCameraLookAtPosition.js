"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowCameraLookAtPosition = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowCameraLookAtPosition extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.jwu = void 0, this.LLe = Vector_1.Vector.Create(), this.dae = Vector_1.Vector
            .Create(), this.pLe = "CameraLookAtPosition Ban Input", this.CXd = !1, this.Ctc = !0
    }
    Init(e, o) {
        return this.jwu = e, this.CXd = o, this
    }
    OnExecute() {
        if (void 0 === this.jwu) this.FinishExecute(!1);
        else {
            const _ = this.jwu;
            var o = _.Pos.X ?? 0,
                t = _.Pos.Y ?? 0,
                i = _.Pos.Z ?? 0,
                r = _.PosEntityId,
                a = _.FadeInTime,
                n = _.StayTime,
                s = _.FadeOutTime,
                l = _.CameraPos?.X,
                e = _.CameraPos?.Y,
                m = _.CameraPos?.Z,
                L = _.CameraPosEntityId,
                d = _.Fov;
            if (isNaN(o) || isNaN(t) || isNaN(i) || isNaN(a) || isNaN(n) || isNaN(s)) Log_1.Log.CheckError() &&
                Log_1.Log.Error("Camera", 14, "关卡事件[LevelEventCameraLookAtPosition]参数非法", ["x", o], ["y", t], [
                    "z", i
                ], ["positionOverride", r], ["fadeInTime", a], ["stayTime", n], ["fadeOutTime", s], [
                    "endPositionX", l
                ], ["endPositionY", e], ["endPositionZ", m], ["endPositionOverride", L], ["fov", d]), this
                .FinishExecute(!1);
            else {
                r = _.PosEntityId ?? void 0;
                if (void 0 !== r) {
                    if (!this.dA1(r, this.LLe)) return Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 57,
                            "[CameraLookAt] LevelEventCameraLookAtPosition overridePositionEntityId failed"
                            ), void this.FinishExecute(!1)
                } else this.LLe.Set(o, t, i);
                l = _.CameraPosEntityId ?? void 0;
                let e = void 0;
                if (void 0 !== l) {
                    if (e = this.dae, !this.dA1(l, e)) return Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Camera", 57,
                        "[CameraLookAt] LevelEventCameraLookAtPosition overrideEndPositionEntityId failed"
                        ), void this.FinishExecute(!1)
                } else _.CameraPos ? (e = this.dae)
                    .Set(_.CameraPos.X, _.CameraPos.Y, _.CameraPos.Z) : e = void 0;
                if (_.BanInput && (this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                            "[CameraLookAt] LevelEventCameraLookAtPosition BanInput"), ModelManager_1
                        .ModelManager.GeneralLogicTreeModel.DisableInput = !0, EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.ForceReleaseInput, this.pLe), ControllerHolder_1
                        .ControllerHolder.InputDistributeController.RefreshInputTag()), _.HideUi && (this.Ctc &&
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                            "[CameraLookAt] LevelEventCameraLookAtPosition HideUi"), ModelManager_1.ModelManager
                        .BattleUiModel.ChildViewData.HideBattleView(1)), ControllerHolder_1.ControllerHolder
                    .CameraController.MainModel.FightCamera.LogicComponent.ExitSequenceDialogue(),
                    ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
                    .ApplyCameraGuide(this.LLe, a, n, s, _.LockCamera ?? !1, e, _.Fov, _.CancelBuffer ?? !1, _
                        .IsLockCameraPos ?? !1, _.ArmLength ?? 0), this.CXd) _.BanInput && (ModelManager_1
                        .ModelManager.GeneralLogicTreeModel.DisableInput = !1, ControllerHolder_1
                        .ControllerHolder.InputDistributeController.RefreshInputTag()), _.HideUi &&
                    ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(1), this
                    .FinishExecute(!0), this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57,
                        "[CameraLookAt] LevelEventCameraLookAtPosition Stop", ["params.BanInput", _.BanInput], [
                            "params.HideUi", _.HideUi
                        ], ["params.CancelBlendOut", _.CancelBlendOut]);
                else {
                    let e = a + n;
                    _.CancelBlendOut || (e += s), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                            _.BanInput && (ModelManager_1.ModelManager.GeneralLogicTreeModel
                                    .DisableInput = !1, ControllerHolder_1.ControllerHolder
                                    .InputDistributeController.RefreshInputTag()), _.HideUi &&
                                ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(1),
                                this.FinishExecute(!0), this.Ctc && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "Camera", 57,
                                    "[CameraLookAt] LevelEventCameraLookAtPosition Stop !IsAsync Finish", [
                                        "params.BanInput", _.BanInput
                                    ], ["params.HideUi", _.HideUi], ["params.CancelBlendOut", _
                                        .CancelBlendOut
                                    ], ["endTime", e])
                        }, e * CommonDefine_1.MILLIONSECOND_PER_SECOND), this.Ctc && Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("Camera", 57,
                            "[CameraLookAt] LevelEventCameraLookAtPosition Stop !IsAsync", ["params.BanInput", _
                                .BanInput
                            ], ["params.HideUi", _.HideUi], ["params.CancelBlendOut", _.CancelBlendOut], [
                                "endTime", e
                            ])
                }
                Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(
                        Global_1.Global.BaseCharacter.EntityId)
                    ?.Entity?.GetComponent(69)
                    ?.InterruptAutoMoving("进入相机调整LookAtPosition", !0)
            }
        }
    }
    dA1(e, o) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (t?.Valid) {
            var i = t.Entity.GetComponent(1);
            if (i?.Valid) return o.DeepCopy(i.ActorLocationProxy), !0;
            i = t.Entity.GetComponent(0);
            if (i?.Valid) return o.DeepCopy(i.GetLocation()), !0
        } else {
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e);
            if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 57, "[CameraLookAt]覆盖实体不存在", [
                "pbDataId", e
            ]), !1;
            i = t.Transform;
            if (i) return o.Set(i.Pos?.X ?? 0, i.Pos?.Y ?? 0, i.Pos?.Z ?? 0), !0
        }
        return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 57, "[CameraLookAt]覆盖实体无法获取有效位置", ["pbDataId",
            e
        ]), !1
    }
}
exports.LevelFlowCameraLookAtPosition = LevelFlowCameraLookAtPosition;
//# sourceMappingURL=LevelFlowCameraLookAtPosition.js.map
