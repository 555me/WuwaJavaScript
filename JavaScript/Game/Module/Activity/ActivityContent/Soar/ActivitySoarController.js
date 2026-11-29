"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySoarController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivitySoarData_1 = require("./ActivitySoarData");
ActivitySoarSubView_1 = require("./View/ActivitySoarSubView");
class ActivitySoarController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.wCE = 0;
        this.DSe = (e, t) =>
        {
            e === this.wCE && (t === Protocol_1.Aki.Protocol.hTs.a3_ || t === Protocol_1.Aki.Protocol.hTs.Proto_Delete ? this.wCE = 0 : t === Protocol_1.Aki.Protocol.hTs.nvs && this.LCE(e))
        }
    }
    OnOpenView(e)
    {}
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnGetActivityResource(e)
    {
        return "UiItem_ActivitySoar"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySoarSubView_1.ActivitySoarSubView
    }
    OnCreateActivityData(e)
    {
        return new ActivitySoarData_1.ActivitySoarData
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.DSe)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.DSe);
        this.wCE = 0
    }
    OnActivityFirstUnlock(e)
    {
        this.LCE(e.GetQuestId())
    }
    LCE(e)
    {
        var t = ModelManager_1.ModelManager.QuestNewModel;
        t.CheckQuestFinished(e) || t.IsTrackingQuest(e) ? this.wCE = 0 : t.GetQuest(e) ? (this.wCE = 0, ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(e, !0, 2)) : this.wCE = e
    }
}
exports.ActivitySoarController = ActivitySoarController;
//# sourceMappingURL=ActivitySoarController.js.map
