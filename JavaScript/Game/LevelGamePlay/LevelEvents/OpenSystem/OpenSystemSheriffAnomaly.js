"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemSheriffAnomaly = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemSheriffAnomaly extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, r)
    {
        e = {
            CriminalId: e.BoardId,
            BothPage: !0
        };
        return await UiManager_1.UiManager.OpenViewAsync("SheriffReportPop", e), !0
    }
    GetViewName(e)
    {
        return "SheriffReportPop"
    }
}
exports.OpenSystemSheriffAnomaly = OpenSystemSheriffAnomaly;
//# sourceMappingURL=OpenSystemSheriffAnomaly.js.map
