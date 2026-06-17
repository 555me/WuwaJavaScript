"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowPlayPlot = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowPlayPlot extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.yXd = StringUtils_1.EMPTY_STRING;
        this.B2o = 0;
        this.tRl = 0;
        this.nx = void 0;
        this.SXd = 0;
        this.MXd = !1;
        this.CXd = !1;
        this.WHt = !1;
        this.WU = void 0
    }
    Init(t, s, i, e, l, o, h, r)
    {

        return this.yXd = t;
        this.B2o = s;
        this.tRl = i;
        this.nx = e;
        this.SXd = l ?? -1;
        this.MXd = !1;
        this.CXd = o ?? !1;
        this.WHt = h ?? !1;
        this.WU = r, this
    }
    OnExecute()
    {

        ControllerHolder_1.ControllerHolder.FlowController.StartFlow(this.yXd; this.B2o; this.tRl; this.nx; this.SXd; this.MXd; this.CXd; this.WHt; this.WU);
        this.FinishExecute(!0)
    }
}
exports.LevelFlowPlayPlot = LevelFlowPlayPlot;
//# sourceMappingURL=LevelFlowPlayPlot.js.map
