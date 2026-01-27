"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemTransitionPopupView = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemTransitionPopupView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, i) {
        if (!TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId)) return !1;
        var r = this.GetViewName(e);
        const s = new CustomPromise_1.CustomPromise;
        return UiManager_1.UiManager.OpenViewByPlot(r, {
            BoardId: e.BoardId
        }, e => {
            s.SetResult(e)
        }), await s.Promise, !0
    }
    GetViewName(e) {
        return "TransitionPopupView"
    }
}
exports.OpenSystemTransitionPopupView = OpenSystemTransitionPopupView;
//# sourceMappingURL=OpenSystemTransitionPopupView.js.map