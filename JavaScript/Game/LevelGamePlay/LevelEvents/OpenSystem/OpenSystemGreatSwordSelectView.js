"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemGreatSwordSelectView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemGreatSwordSelectView extends OpenSystemBase_1.OpenSystemBase
{

    GetViewName(e, t)
    {

        return "GreatSwordLevelSelectView"
    }
    async ExecuteOpenView(e, t)
    {

        return e && await UiManager_1.UiManager.OpenViewAsync("GreatSwordLevelSelectView", !0), !0
    }
}
exports.OpenSystemGreatSwordSelectView = OpenSystemGreatSwordSelectView;
//# sourceMappingURL=OpenSystemGreatSwordSelectView.js.map
