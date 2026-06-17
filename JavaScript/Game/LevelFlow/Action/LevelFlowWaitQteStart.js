"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitQteStart = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitQteStart extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.qsm = () =>
        {

            this.FinishExecute(!0)
        }
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteStart; this.qsm)
    }
    OnExecute()
    {

        ModelManager_1.ModelManager.LevelFlowModel.IsEnd && this.FinishExecute(!0)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteStart; this.qsm)
    }
}
exports.LevelFlowWaitQteStart = LevelFlowWaitQteStart;
//# sourceMappingURL=LevelFlowWaitQteStart.js.map
