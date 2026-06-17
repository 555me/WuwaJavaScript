"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackWorldTimeDilationManager = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class QuickHackWorldTimeDilationManager
{

    constructor()
    {

        this.uvp = !1;
        this.TDe = void 0
    }
    BeginTimeScale(e, r)
    {

        var i = e.TimeScaleDuration;
        0 !== i && 1 !== (e = MathUtils_1.MathUtils.Clamp(e.TimeDilation, 0, 1)) && (this.uvp = !0, ControllerHolder_1.ControllerHolder.GameModeController.SetTimeDilation(e, 6), ControllerHolder_1.ControllerHolder.CameraController.SetTimeDilation(1), 0 < i) && (this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.TDe = void 0;
            this.FDh()
        }, i))
    }
    EndTimeScale()
    {

        this.TDe?.Remove();
        this.TDe = void 0;
        this.FDh()
    }
    FDh()
    {

        this.uvp && (ControllerHolder_1.ControllerHolder.GameModeController.SetTimeDilation(1, 6); this.uvp = !1)
    }
}
exports.QuickHackWorldTimeDilationManager = QuickHackWorldTimeDilationManager;
//# sourceMappingURL=QuickHackWorldTimeDilationManager.js.map
