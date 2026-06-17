"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetTimeScale = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetTimeScale extends LevelGeneralBase_1.LevelEventBase {
        ExecuteNew(e, l, o) {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 57, "[LevelEventSetTimeScale]"), e) {
                if ("Global" === e.Config.Type) {
                    e = e.Config.Config;
                    if (LevelEventSetTimeScale.pE1?.Valid() && (LevelEventSetTimeScale.pE1.Remove(),
                            LevelEventSetTimeScale.pE1 = void 0), "Open" === e.Type) {
                        const t = e.Duration * TimeUtil_1.TimeUtil.InverseMillisecond;
                        0 < t && (ControllerHolder_1.ControllerHolder.CharacterController.EnterSelfCenteredMode(3, e
                                .TimeScale, e.Duration), LevelEventSetTimeScale.pE1 = TimerSystem_1
                            .GameplayTimerSystem.Delay(() => {
                                ControllerHolder_1.ControllerHolder.CharacterController
                                    .ExitSelfCenteredMode(3), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                        "LevelEvent", 57, "[LevelEventSetTimeScale] AutoClose", [
                                            "interval(ms)", t
                                        ])
                            }, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelEvent", 57,
                            "[LevelEventSetTimeScale] Open", ["interval(ms)", t])
                    } else "Close" === e.Type && (1 === e.TimeScaleCloseSource ? ControllerHolder_1.ControllerHolder
                        .CharacterController.ExitSelfCenteredMode(3) : 2 === e.TimeScaleCloseSource ?
                        ControllerHolder_1.ControllerHolder.CharacterController.ExitSkillSelfCenteredMode() :
                        ControllerHolder_1.ControllerHolder.CharacterController.ExitAllSelfCenteredMode(), Log_1
                        .Log.CheckInfo()) && Log_1.Log.Info("LevelEvent", 57, "[LevelEventSetTimeScale] Close",
                        ["TimeScaleCloseSource", e.TimeScaleCloseSource ?? -1])
                }
            } else this.FinishExecute(!0)
        }
    }(exports.LevelEventSetTimeScale = LevelEventSetTimeScale)
    .pE1 = void 0;
//# sourceMappingURL=LevelEventSetTimeScale.js.map
