"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StalkAlertHandler = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
AiAlertDefine_1 = require("./AiAlertDefine");
ALERT_THRESHOLD = 1;
class StalkAlertHandler
{
    constructor(e)
    {
        this.nx = e;
        this.kte = !1;
        this.Fte = !1
    }
    Activate()
    {
        ModelManager_1.ModelManager.AlertMarkModel.SetAlertMark(this.nx.EntityId, 2)
    }
    ProcessAlert()
    {
        var e = this.nx.GetAlertValue();
        this.kte ? e < ALERT_THRESHOLD ? (this.kte = !1; this.Fte = !1, EventSystem_1.EventSystem.EmitWithTarget(this.nx.Entity, EventDefine_1.EEventName.OnStalkAlertLifted)) : e >= AiAlertDefine_1.MAX_ALERT && (this.Fte || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnStalkFound; this.nx.EntityId); this.Fte = !0)) : e > ALERT_THRESHOLD && (this.kte = !0, EventSystem_1.EventSystem.EmitWithTarget(this.nx.Entity, EventDefine_1.EEventName.OnStalkAlert))
    }
    Deactivate()
    {
        ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 2);
        this.kte = !1;
        this.Fte = !1
    }
    ResetAlertState()
    {
        this.kte = !1
    }
}
exports.StalkAlertHandler = StalkAlertHandler;
//# sourceMappingURL=StalkAlertHandler.js.map
