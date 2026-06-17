"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemDrinksSelectRoleView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDrinksSelectRoleView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, s)
    {

        return await UiManager_1.UiManager.OpenViewAsync("DrinksSelectRoleView", 2), !0
    }
    GetViewName(e, s)
    {}
}
exports.OpenSystemDrinksSelectRoleView = OpenSystemDrinksSelectRoleView;
//# sourceMappingURL=OpenSystemDrinksSelectRoleView.js.map
