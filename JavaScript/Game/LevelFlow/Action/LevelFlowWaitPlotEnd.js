"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitPlotEnd = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitPlotEnd extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.yXd = StringUtils_1.EMPTY_STRING;
        this.B2o = 0;
        this.tRl = 0;
        this.hWe = e =>
        {

            e.FlowListName === this.yXd && e.FlowId === this.B2o && e.StateId === this.tRl && this.FinishExecute(!0)
        }
    }
    Init(e, t, i)
    {

        return this.yXd = e;
        this.B2o = t;
        this.tRl = i, this
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe)
    }
}
exports.LevelFlowWaitPlotEnd = LevelFlowWaitPlotEnd;
//# sourceMappingURL=LevelFlowWaitPlotEnd.js.map
