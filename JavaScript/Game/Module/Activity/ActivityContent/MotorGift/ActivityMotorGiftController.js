"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMotorGiftController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivityMotorGiftData_1 = require("./ActivityMotorGiftData");
ActivityMotorGiftSubView_1 = require("./View/ActivityMotorGiftSubView");
class ActivityMotorGiftController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Y4v = () =>
        {
            var e = ModelManager_1.ModelManager.ActivityModel?.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_PurePreviewActivity);
            if (e?.length)
                for (const t of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, t.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
        }
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.Y4v)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.Y4v)
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityMotoSkinMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivityMotorGiftSubView_1.ActivityMotorGiftSubView
    }
    OnCreateActivityData(e)
    {
        return new ActivityMotorGiftData_1.ActivityMotorGiftData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
}
exports.ActivityMotorGiftController = ActivityMotorGiftController;
//# sourceMappingURL=ActivityMotorGiftController.js.map
