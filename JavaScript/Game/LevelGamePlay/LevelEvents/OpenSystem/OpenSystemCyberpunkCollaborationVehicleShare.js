"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemCyberpunkCollaborationVehicleShare = void 0;
const UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemCyberpunkCollaborationVehicleShare extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        var t;
        return !(e.Seats && 0 < e.Seats.length) || ((t = [])
            .push(...e.Seats), void 0 !== await UiManager_1.UiManager.OpenViewAsync(
                "MoonTogetherInviteView", t))
    }
    GetViewName(e, r) {
        return "MoonTogetherInviteView"
    }
}
exports.OpenSystemCyberpunkCollaborationVehicleShare = OpenSystemCyberpunkCollaborationVehicleShare;
//# sourceMappingURL=OpenSystemCyberpunkCollaborationVehicleShare.js.map
