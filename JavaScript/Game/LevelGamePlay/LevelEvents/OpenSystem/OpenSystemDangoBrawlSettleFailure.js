"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemDangoBrawlSettleFailure = void 0;
const SequenceController_1 = require("../../../Module/Plot/Sequence/SequenceController");
UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDangoBrawlSettleFailure extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, r)
    {
        return SequenceController_1.SequenceController.PauseSequence("DangoBrawlSettleFail"), UiManager_1.UiManager.OpenViewByPlot("DangoBrawlFailureSettleView"), await Promise.resolve(), !0
    }
    GetViewName(e, r)
    {
        return "DangoBrawlFailureSettleView"
    }
}
exports.OpenSystemDangoBrawlSettleFailure = OpenSystemDangoBrawlSettleFailure;
//# sourceMappingURL=OpenSystemDangoBrawlSettleFailure.js.map
