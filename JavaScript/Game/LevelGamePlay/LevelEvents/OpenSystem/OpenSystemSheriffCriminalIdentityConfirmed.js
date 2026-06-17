"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemSheriffCriminalIdentityConfirmed = void 0;
const SheriffCriminalIdentityConfirmedView_1 = require(
        "../../../Module/Sheriff/View/SheriffCriminalIdentityConfirmedView"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemSheriffCriminalIdentityConfirmed extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, i) {
        var r = new SheriffCriminalIdentityConfirmedView_1.SheriffCriminalIdentityConfirmedViewData;
        return r.BoardId = e.BoardId, await UiManager_1.UiManager.OpenViewAsync(
            "SheriffCriminalIdentityConfirmedView", r), !0
    }
    GetViewName(e) {
        return "SheriffCriminalIdentityConfirmedView"
    }
}
exports.OpenSystemSheriffCriminalIdentityConfirmed = OpenSystemSheriffCriminalIdentityConfirmed;
//# sourceMappingURL=OpenSystemSheriffCriminalIdentityConfirmed.js.map
