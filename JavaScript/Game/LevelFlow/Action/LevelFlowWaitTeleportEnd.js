"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitTeleportEnd = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitTeleportEnd extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.Ilt = () =>
        {

            this.FinishExecute(!0)
        }
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt)
    }
    OnExecute()
    {

        ModelManager_1.ModelManager.LevelFlowModel.IsEnd && this.FinishExecute(!0)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt)
    }
}
exports.LevelFlowWaitTeleportEnd = LevelFlowWaitTeleportEnd;
//# sourceMappingURL=LevelFlowWaitTeleportEnd.js.map
