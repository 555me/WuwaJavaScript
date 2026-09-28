"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceDriveHelper = exports.ClampStepResult = exports.DEFAULT_NOMINAL_FRAME_SECONDS = exports.DEFAULT_NOMINAL_FRAME_RATE = exports.MAX_STEP_FRAME_RATIO = exports.MIN_STEP_FRAME_RATIO = exports.SEQUENCE_TIME_EPSILON = void 0;
const GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
exports.SEQUENCE_TIME_EPSILON = .001;
exports.MIN_STEP_FRAME_RATIO = .5;
exports.MAX_STEP_FRAME_RATIO = 3;
exports.DEFAULT_NOMINAL_FRAME_RATE = 60;
exports.DEFAULT_NOMINAL_FRAME_SECONDS = 1 / exports.DEFAULT_NOMINAL_FRAME_RATE;
class ClampStepResult
{
    constructor(e, t)
    {
        this.Step = e;
        this.NextAccumulated = t
    }
}
exports.ClampStepResult = ClampStepResult;
class SequenceDriveHelper
{
    static GetNominalFrameSeconds()
    {
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.FrameSeconds;
        return Number.isFinite(e) && 0 < e ? e : exports.DEFAULT_NOMINAL_FRAME_SECONDS
    }
    static ClampStep(e, t, r)
    {
        var s = SequenceDriveHelper.GetNominalFrameSeconds();
        p = s * exports.MIN_STEP_FRAME_RATIO;
        s = s * exports.MAX_STEP_FRAME_RATIO;
        t = t + e;
        return t < p && t + exports.SEQUENCE_TIME_EPSILON < r ? new ClampStepResult(void 0, t) : (e = s < t ? s : t, new ClampStepResult(e, 0))
    }
    static GetMarkTimeInSeconds(e, t)
    {
        var r = e.GetMovieScene();
        if (r)
        {
            var s = r.TickResolution;
            if (s.Numerator)
                for (let e = 0; e < r.MarkedFrames.Num(); e++)
                {
                    var p = r.MarkedFrames.Get(e);
                    if (p.Label === t) return p.FrameNumber.Value * s.Denominator / s.Numerator
                }
        }
    }
}
exports.SequenceDriveHelper = SequenceDriveHelper;
//# sourceMappingURL=SequenceDriveHelper.js.map
