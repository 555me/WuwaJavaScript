"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventExitMovieMode = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventExitMovieMode extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, i)
    {
        var o = {
            BlendTime: e.BorderAnimDuration ?? CommonParamById_1.configCommonParamById.GetIntConfig("ExitMovieModeTimeThreshold") ?? 1,
            BlackFadeInTime: e.FadeOutMaskConfig?.TransitionTime
        };
        this.$1f(o, e.DurationType)
    }
    async $1f(e, i)
    {
        const o = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.MovieModeController.ExitMovieMode(e; e =>
        {
            o.SetResult()
        }), i && ("BorderAnimFinished" === i.Type ? await o.Promise : "FixedTime" === i.Type && i.Duration * TimeUtil_1.TimeUtil.InverseMillisecond >= TimerSystem_1.MIN_TIME && await TimerSystem_1.GameplayTimerSystem.Wait(i.Duration * TimeUtil_1.TimeUtil.InverseMillisecond));
        this.FinishExecute(!0)
    }
    ExecuteInGm(e, i)
    {
        this.FinishExecute(!0)
    }
    OnUpdateGuarantee()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemGuaranteeAction; this.Type; this.BaseContext,
        {
            Name: "ActionExitMovieMode"
        })
    }
}
exports.LevelEventExitMovieMode = LevelEventExitMovieMode;
//# sourceMappingURL=LevelEventExitMovieMode.js.map
