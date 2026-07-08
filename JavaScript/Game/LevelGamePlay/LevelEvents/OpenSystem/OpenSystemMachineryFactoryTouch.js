"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemMachineryFactoryTouch = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemMachineryFactoryTouch extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, a)
    {
        return !(!e || !e.MechascoutMindSpaceTextKeys) && void 0 !== await UiManager_1.UiManager.OpenViewAsync("MachineryFactoryTouchMoveView", e.MechascoutMindSpaceTextKeys)
    }
    GetViewName(e, a)
    {
        return "MachineryFactoryTouchMoveView"
    }
}
exports.OpenSystemMachineryFactoryTouch = OpenSystemMachineryFactoryTouch;
//# sourceMappingURL=OpenSystemMachineryFactoryTouch.js.map
