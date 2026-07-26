"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
RoverlikeActivityData_1 = require("./Data/RoverlikeActivityData");
ActivitySubViewRoverlike_1 = require("./View/Activity/ActivitySubViewRoverlike");
class RoverlikeActivityController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.g9v = e =>
        {
            var t = this.GetCurrentActivityData();
            t && (t.QuestData.UpdateTasks(e.cMs ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeQuestTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id))
        }
    }
    OnOpenView(e)
    {
        UiManager_1.UiManager.OpenView("RoverlikeMainView", e)
    }
    OnGetActivityResource(e)
    {
        return "UiItem_RoverlikeActivity"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySubViewRoverlike_1.ActivitySubViewRoverlike
    }
    OnCreateActivityData(e)
    {
        return new RoverlikeActivityData_1.RoverlikeActivityData
    }
    async OnOpenSubView(e, t)
    {
        return "RoverlikeMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync("RoverlikeMainView") : Promise.resolve(!1)
    }
    OnGetIsOpeningActivityRelativeView()
    {
        for (const e of ["RoverlikeMainView", "RoverlikeLevelSelectView", "RoverlikeQuestRewardView", "RoverlikeShopView", "RoverlikeHandBookView", "RoverlikeTalentTreeView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    GetCurrentActivityData()
    {
        var e = ModelManager_1.ModelManager.ActivityModel?.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_RoverRogue);
        let t = void 0;
        return e?.forEach(e =>
        {
            t = e
        }), t
    }
    GetCurrentActivityId()
    {
        return this.GetCurrentActivityData()?.Id
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(22523; this.g9v)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(22523)
    }
    OnShowActivityFirstUnlockView(e)
    {
        UiManager_1.UiManager.OpenView("RoverlikeUnlockTipView")
    }
}
exports.RoverlikeActivityController = RoverlikeActivityController;
//# sourceMappingURL=RoverlikeActivityController.js.map
