"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotOptionComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class PlotOptionComponent {
    constructor() {
        this.Lrt = !1, this.Options = [], this.pMC = void 0, this.vMC = void 0, this.yMC = void 0
    }
    Init(t) {
        this.pMC = t.OptionsRefreshDelegate, this.vMC = t.OptionsShowDelegate, this.yMC = t.OptionsHideDelegate
    }
    RefreshOptions(t) {
        this.Options = t, this.pMC?.(t)
    }
    ShowOptions() {
        this.Lrt || (this.vMC?.(), this.Lrt = !0)
    }
    HideOptions() {
        this.Lrt && (this.yMC?.(), this.Lrt = !1)
    }
    SelectOption(t) {
        var o = this.Options;
        o && (o = o[t]) && ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SelectOption(t, o.Actions)
    }
}
exports.PlotOptionComponent = PlotOptionComponent;
//# sourceMappingURL=PlotOptionComponent.js.map