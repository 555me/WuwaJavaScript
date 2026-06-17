"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemDrinksGamePlayView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDrinksGamePlayView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, s)
    {

        return await UiManager_1.UiManager.OpenViewAsync("DrinksGameplayView"), !0
    }
    GetViewName(e, s)
    {}
}
exports.OpenSystemDrinksGamePlayView = OpenSystemDrinksGamePlayView;
//# sourceMappingURL=OpenSystemDrinksGamePlayView.js.map
