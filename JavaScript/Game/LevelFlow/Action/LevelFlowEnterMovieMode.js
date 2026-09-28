"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelFlowEnterMovieMode = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowEnterMovieMode extends LevelFlowActionBase_1.LevelFlowActionBase
{
    constructor()
    {
        super(...arguments);
        this.OPt = void 0
    }
    Init(e)
    {
        return this.OPt = e, this
    }
    OnExecute()
    {
        var e;
        void 0 === this.OPt ? this.FinishExecute(!1) : (e = {
            BlendTime: this.OPt.BorderAnimDuration ?? CommonParamById_1.configCommonParamById.GetIntConfig("EnterMovieModeTimeThreshold") ?? 1,
            MovieCameraConfig: this.OPt.MovieCameraConfig,
            DelayDuration: this.OPt.EnableFuncConfig?.DelayDuration,
            IsEnableEsc: this.OPt.EnableFuncConfig?.IsEnableEsc,
            IsEnablePhoto: this.OPt.EnableFuncConfig?.IsEnablePhoto,
            IsAutoExitInFlowSequence: this.OPt.AutoExitInFlow
        }; this.j1f(e; this.OPt.DurationType))
    }
    async j1f(e, o)
    {
        const i = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.MovieModeController.EnterMovieMode(e; e =>
        {
            i.SetResult()
        }), o && ("BorderAnimFinished" === o.Type ? await i.Promise : "FixedTime" === o.Type && o.Duration * TimeUtil_1.TimeUtil.InverseMillisecond >= TimerSystem_1.MIN_TIME && await TimerSystem_1.GameplayTimerSystem.Wait(o.Duration * TimeUtil_1.TimeUtil.InverseMillisecond));
        this.FinishExecute(!0)
    }
}
exports.LevelFlowEnterMovieMode = LevelFlowEnterMovieMode;
//# sourceMappingURL=LevelFlowEnterMovieMode.js.map
