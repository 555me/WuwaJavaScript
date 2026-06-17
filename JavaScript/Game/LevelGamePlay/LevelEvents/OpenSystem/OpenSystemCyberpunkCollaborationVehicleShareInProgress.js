"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemCyberpunkCollaborationVehicleShareInProgress = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemCyberpunkCollaborationVehicleShareInProgress extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, r)
    {

        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MoonTogetherMainView")
    }
    GetViewName(e, r)
    {

        return "MoonTogetherMainView"
    }
}
exports.OpenSystemCyberpunkCollaborationVehicleShareInProgress = OpenSystemCyberpunkCollaborationVehicleShareInProgress;
//# sourceMappingURL=OpenSystemCyberpunkCollaborationVehicleShareInProgress.js.map
