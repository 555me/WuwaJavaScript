"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EavesdropAlertHandler = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
AiAlertDefine_1 = require("./AiAlertDefine");
class EavesdropAlertHandler
{
    constructor(e)
    {
        this.nx = e
    }
    Activate()
    {
        ModelManager_1.ModelManager.AlertMarkModel.SetAlertMark(this.nx.EntityId, 3)
    }
    ProcessAlert()
    {
        this.nx.GetAlertValue() >= AiAlertDefine_1.MAX_ALERT && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEavesdropFound; this.nx.EntityId)
    }
    GetSquaredAlertDistanceLimitWhenNoDecay()
    {
        return 0 < this.nx.Config.MaxDist ? MathUtils_1.MathUtils.Square(this.nx.Config.MaxDist) : 0
    }
    Deactivate()
    {
        ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 3)
    }
}
exports.EavesdropAlertHandler = EavesdropAlertHandler;
//# sourceMappingURL=EavesdropAlertHandler.js.map
