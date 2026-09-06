"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemFoxFailureTips = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemFoxFailureTips extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, s)
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("FoxFailureTipsView")
    }
    GetViewName(e, s)
    {
        return "FoxFailureTipsView"
    }
}
exports.OpenSystemFoxFailureTips = OpenSystemFoxFailureTips;
//# sourceMappingURL=OpenSystemFoxFailureTips.js.map
