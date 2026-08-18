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
        var t = e.TransitionPopupConfig;
        i = 9 === i?.Type;
        let r = void 0;
        n = void 0;
        if (t)
        {
            if (!(r = this.xty(t))) return !1;
            n = this.Bty(r, t, i)
        }
        else
        {
            t = TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId);
            if (!t) return !1;
            r = this.ubC(t);
            n = {
                BoardId: e.BoardId,
                InPlot: i,
                Duration: void 0
            }
        }
        const o = new CustomPromise_1.CustomPromise;
        return i ? UiManager_1.UiManager.OpenViewByPlot(r, n; e =>
        {
            o.SetResult(e)
        }) : UiManager_1.UiManager.OpenView(r, n; e =>
        {
            o.SetResult(e)
        }), await o.Promise, !0
    }
    GetViewName(e, i)
    {
        if (e) return e.TransitionPopupConfig ? this.xty(e.TransitionPopupConfig) : (e = TransitionPopupById_1.configTransitionPopupById.GetConfig(e.BoardId)) ? this.ubC(e) : void 0
    }
    xty(e)
    {
        switch (e.PopupStyle.Type)
        {
            case "LeftTopTip":
                return "PlotHintView";
            case "LeftBottomTransition":
                return "TransitionPopupView";
            case "ArtText":
                return "PlotWordArtView";
            default:
                return
        }
    }
    Bty(e, i, t)
    {
        var r = i.PopupStyle;
        return "ArtText" === r.Type ?
        {
            Config: r.ArtTextType,
            Duration: i.Duration
        } :
        {
            Style: r,
            InPlot: t,
            Duration: i.Duration
        }
    }
    ubC(e)
    {
        return 2 === e.Style ? "PlotHintView" : "TransitionPopupView"
    }
}
exports.OpenSystemTransitionPopupView = OpenSystemTransitionPopupView;
//# sourceMappingURL=OpenSystemTransitionPopupView.js.map
