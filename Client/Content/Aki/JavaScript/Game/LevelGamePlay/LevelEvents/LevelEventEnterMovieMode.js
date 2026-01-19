"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnterMovieMode = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnterMovieMode extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        UiManager_1.UiManager.IsViewOpen("BirthdayRoleSelectView") && UiManager_1.UiManager.CloseView("BirthdayRoleSelectView");
        var i = {
            BlendTime: e.BorderAnimDuration ?? CommonParamById_1.configCommonParamById.GetIntConfig("EnterMovieModeTimeThreshold") ?? 1,
            MovieCameraConfig: e.MovieCameraConfig,
            DelayDuration: e.EnableFuncConfig?.DelayDuration,
            IsEnableEsc: e.EnableFuncConfig?.IsEnableEsc,
            IsEnablePhoto: e.EnableFuncConfig?.IsEnablePhoto,
            IsAutoExitInFlowSequence: e.AutoExitInFlow,
            IsBanAdaptation: !GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation)
        };
        this.uhf(i, e.DurationType)
    }
    async uhf(e, t) {
        const i = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.MovieModeController.EnterMovieMode(e, e => {
            i.SetResult()
        }), t && ("BorderAnimFinished" === t.Type ? await i.Promise : "FixedTime" === t.Type && await TimerSystem_1.GameplayTimerSystem.Wait(t.Duration * TimeUtil_1.TimeUtil.InverseMillisecond)), this.FinishExecute(!0)
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
    OnUpdateGuarantee() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, this.Type, this.BaseContext, {
            Name: "ActionExitMovieMode"
        })
    }
}
exports.LevelEventEnterMovieMode = LevelEventEnterMovieMode;
//# sourceMappingURL=LevelEventEnterMovieMode.js.map