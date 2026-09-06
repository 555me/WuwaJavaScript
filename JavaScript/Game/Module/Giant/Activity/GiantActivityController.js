"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantActivityController = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiManager_1 = require("../../../Ui/UiManager");
ActivityControllerBase_1 = require("../../Activity/ActivityControllerBase");
GiantActivityData_1 = require("./GiantActivityData");
GiantActivitySubView_1 = require("./GiantActivitySubView");
class GiantActivityController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0
    }
    async OnOpenSubView(t)
    {
        return !("GiantSystemMainView" !== t || !this.Pe || (this.OnOpenView(this.Pe), 0))
    }
    OnOpenView(t)
    {
        var e;
        t.GetPreGuideQuestFinishState() ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState, !1); e = {
            ActivityId: t.Id
        }, UiManager_1.UiManager.OpenView("GiantSystemMainView", e)) : UiManager_1.UiManager.OpenView("QuestView"; t.GetUnFinishPreGuideQuestId())
    }
    OnGetActivityResource(t)
    {
        return "UiItem_GiantSystemEntrance"
    }
    OnCreateSubPageComponent(t)
    {
        return new GiantActivitySubView_1.GiantActivitySubView
    }
    OnCreateActivityData(t)
    {
        return this.Pe = new GiantActivityData_1.GiantActivityData;
        this.Pe
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
}
exports.GiantActivityController = GiantActivityController;
//# sourceMappingURL=GiantActivityController.js.map
