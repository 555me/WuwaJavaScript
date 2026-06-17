"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityPrizeDrawingController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivityPrizeDrawingData_1 = require("./ActivityPrizeDrawingData");
ActivityPrizeDrawingSubView_1 = require("./ActivityPrizeDrawingSubView");
class ActivityPrizeDrawingController extends ActivityControllerBase_1.ActivityControllerBase
{

    constructor()
    {

        super(...arguments);
        this.ActivityId = 0;
        this.A8d = (e, t) =>
        {

            t === Protocol_1.Aki.Protocol.hTs.a3_ && this.ActivityData?.QuestCompletedNotify(e)
        };
        this.Xoo = e =>
        {

            this.ActivityData?.QuestAddNotify(e.Id)
        }
    }
    get ActivityData()
    {

        return ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.ActivityId)
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {

        return "UiItem_PrizeDrawingActivity"
    }
    OnCreateSubPageComponent(e)
    {

        return new ActivityPrizeDrawingSubView_1.ActivityPrizeDrawingSubView
    }
    OnCreateActivityData(e)
    {

        return this.ActivityId = e.s5n, new ActivityPrizeDrawingData_1.ActivityPrizeDrawingData
    }
    OnGetIsOpeningActivityRelativeView()
    {

        return !1
    }
    OnAddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.A8d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddNewQuest; this.Xoo)
    }
    OnRemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.A8d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddNewQuest; this.Xoo)
    }
    async OnOpenSubView(e)
    {

        return this.ActivityData && "PrizeDrawingMainView" === e && this.ActivityData.GetPreGuideQuestFinishState() ? void 0 !== await UiManager_1.UiManager.OpenViewAsync("PrizeDrawingMainView") : Promise.resolve(!1)
    }
    async GachaRequest()
    {

        var e = Protocol_1.Aki.Protocol.ROd.create();
        e = (e.w6n = this.ActivityId, await Net_1.Net.CallAsync(16568, e));
        if (e)
        {

            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return this.ActivityData?.OnAwardsUpdate(e), e;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25416)
        }
    }
}
exports.ActivityPrizeDrawingController = ActivityPrizeDrawingController;
//# sourceMappingURL=ActivityPrizeDrawingController.js.map
