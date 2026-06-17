"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotOptionComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class PlotOptionComponent
{

    constructor()
    {

        this.Lrt = !1;
        this.Options = [];
        this._RC = void 0;
        this.uRC = void 0;
        this.cRC = void 0
    }
    Init(t)
    {

        this._RC = t.OptionsRefreshDelegate;
        this.uRC = t.OptionsShowDelegate;
        this.cRC = t.OptionsHideDelegate
    }
    RefreshOptions(t)
    {

        this.Options = t;
        this._RC?.(t)
    }
    ShowOptions()
    {

        this.Lrt || (this.uRC?.(); this.Lrt = !0)
    }
    HideOptions()
    {

        this.Lrt && (this.cRC?.(); this.Lrt = !1)
    }
    SelectOption(t)
    {

        var o = this.Options;
        o && (o = o[t]) && ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SelectOption(t, o.Actions)
    }
}
exports.PlotOptionComponent = PlotOptionComponent;
//# sourceMappingURL=PlotOptionComponent.js.map
