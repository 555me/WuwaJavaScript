"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemDangoBrawlSettleVictory = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
SequenceController_1 = require("../../../Module/Plot/Sequence/SequenceController");
UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDangoBrawlSettleVictory extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, t)
    {
        return UiManager_1.UiManager.OpenViewByPlot("DangoBrawlSuccessSettleView"), await TimerSystem_1.TimerSystem.Wait(3 * TimeUtil_1.TimeUtil.InverseMillisecond), SequenceController_1.SequenceController.PauseSequence("DangoBrawlSettleVictory"), !0
    }
    GetViewName(e, t)
    {
        return "DangoBrawlSuccessSettleView"
    }
}
exports.OpenSystemDangoBrawlSettleVictory = OpenSystemDangoBrawlSettleVictory;
//# sourceMappingURL=OpenSystemDangoBrawlSettleVictory.js.map
