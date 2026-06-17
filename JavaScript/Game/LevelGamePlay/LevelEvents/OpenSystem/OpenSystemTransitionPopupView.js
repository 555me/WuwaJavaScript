"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemTransitionPopupView = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById");
UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemTransitionPopupView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, i)
    {

        var r = TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId);
        if (!r) return !1;
        r = this.ubC(r);
        const n = new CustomPromise_1.CustomPromise;
        return UiManager_1.UiManager.OpenViewByPlot(r,
        {

            BoardId: e.BoardId
        }; e =>
        {

            n.SetResult(e)
        }), await n.Promise, !0
    }
    GetViewName(e, i)
    {

        if (e)
        {

            e = TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId);
            if (e) return this.ubC(e)
        }
    }
    ubC(e)
    {

        return 2 === e.Style ? "PlotHintView" : "TransitionPopupView"
    }
}
exports.OpenSystemTransitionPopupView = OpenSystemTransitionPopupView;
//# sourceMappingURL=OpenSystemTransitionPopupView.js.map
