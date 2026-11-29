"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LawlessZoneAlertHandler = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
AiAlertDefine_1 = require("./AiAlertDefine");
ALERT_THRESHOLD = 0;
class LawlessZoneAlertHandler
{
    constructor(e)
    {
        this.nx = e;
        this.kte = !1;
        this.xUS = !1;
        this.BUS = 0;
        this.kUS = () =>
        {
            this.Sbo()
        }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ResetLawlessZoneEntityAlert; this.kUS)
    }
    ProcessAlert()
    {
        var e;
        this.xUS || ((e = this.nx.GetAlertValue()) >= AiAlertDefine_1.MAX_ALERT ? this.GUS() : e > ALERT_THRESHOLD ? (this.kte = !0, ModelManager_1.ModelManager.AlertMarkModel.SetAlertMark(this.nx.EntityId, 4)) : this.kte && (this.kte = !1, ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 4)); this.OUS(this.qUS(e)))
    }
    Deactivate()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ResetLawlessZoneEntityAlert; this.kUS);
        this.Sbo()
    }
    ResetAlertState()
    {
        this.xUS || (this.kte = !1; this.OUS(0))
    }
    ShouldSetMaxAlertOnEnterFight()
    {
        return !0
    }
    FightStateChanged(e)
    {
        e && this.GUS()
    }
    GUS()
    {
        this.xUS || (this.kte = !0; this.xUS = !0, ModelManager_1.ModelManager.AlertMarkModel.SetAlertMark(this.nx.EntityId, 4); this.OUS(3))
    }
    qUS(e)
    {
        if (this.xUS) return 3;
        if (e <= ALERT_THRESHOLD) return 0;
        switch (this.nx.GetPerceptionState())
        {
            case 2:
                return 1;
            case 1:
                return 2;
            default:
                return 0
        }
    }
    OUS(e)
    {
        var t;
        this.BUS !== e && (t = this.BUS; this.BUS = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLawlessZoneAlertStateChanged; this.nx.EntityId, e, t))
    }
    Sbo()
    {
        ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 4);
        this.kte = !1;
        this.xUS = !1;
        this.OUS(0)
    }
}
exports.LawlessZoneAlertHandler = LawlessZoneAlertHandler;
//# sourceMappingURL=LawlessZoneAlertHandler.js.map
