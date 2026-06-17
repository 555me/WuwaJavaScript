"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowRestorePlayerCameraAdjustment = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowRestorePlayerCameraAdjustment extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.TDe = void 0
    }
    Init(e) {
        return this.OPt = e, this
    }
    OnExecute() {
        this.OPt || this.FinishExecute(!1);
        var e, t, r = Global_1.Global.BaseCharacter,
            r = (r && this.OPt?.ResetFocus && (e = this.OPt.ResetFocus.FadeInTime, t = ConfigCurveUtils_1
                    .ConfigCurveUtils.CreateCurveByBaseCurve(this.OPt.ResetFocus.FadeInCurve), r
                    .GetEntityNoBlueprint()
                    .GetComponent(36)
                    .ResetPitch(e, t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 38, "离开相机调整"), this
                .OPt?.ResetFocus?.FadeInTime);
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            .RestoreCameraFromAdjust(r), r && 0 < r ? this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.FinishExecute(!0)
            }, r * MathUtils_1.MathUtils.SecondToMillisecond) : this.FinishExecute(!0)
    }
    OnComplete(e) {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
}
exports.LevelFlowRestorePlayerCameraAdjustment = LevelFlowRestorePlayerCameraAdjustment;
//# sourceMappingURL=LevelFlowRestorePlayerCameraAdjustment.js.map
