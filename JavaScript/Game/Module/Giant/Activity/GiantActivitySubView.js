"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantActivitySubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityController_1 = require("../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase");
GiantConfig_1 = require("../GiantConfig");
GiantActivityInfoPanel_1 = require("./GiantActivityInfoPanel");
class GiantActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.LSc = void 0;
        this.V3y = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangeActivityViewNeedBlurState, !1); i = {
                    ActivityId: this.ActivityBaseData.Id
                }, UiManager_1.UiManager.OpenView("GiantSystemMainView", i)) : UiManager_1.UiManager.OpenView("QuestView"; this.ActivityBaseData.GetUnFinishPreGuideQuestId())
            })
        };
        this.rfS = i =>
        {
            i === this.ActivityBaseData?.Id && this.LSc?.RefreshFunctionArea()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.LSc = new GiantActivityInfoPanel_1.GiantActivityInfoPanel(this.ActivityBaseData; this.V3y), await this.LSc.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnRefreshView()
    {
        var i, t;
        e = this.ActivityBaseData.LocalConfig;
        e && (this.LSc.SetTitle(this.ActivityBaseData.GetTitle()), [i, t] = this.GetTimeVisibleAndRemainTime(); this.LSc.SetTimer(i, t); this.LSc.SetDesc(e.Desc); this.LSc.SetReward(this.ActivityBaseData.GetPreviewReward()); this.LSc.RefreshFunctionArea(); this.Nqe())
    }
    Nqe()
    {
        var i;
        t = this.ActivityBaseData.GetPreGuideQuestFinishState();
        this.GetItem(1)?.SetUIActive(t), t && (t = ModelManager_1.ModelManager.GiantModel?.GetTotalStableValue() ?? 0; i = (i = GiantConfig_1.GiantConfig.GetTotalNodeGoals())[i.length - 1] ?? 0; this.GetText(2)?.SetText(t.toString()); this.GetText(3)?.SetText("/" + i))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.rfS)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.rfS)
    }
    OnTimer(i)
    {
        var [t, e] = this.GetTimeVisibleAndRemainTime();
        this.LSc?.SetTimer(t, e)
    }
}
exports.GiantActivitySubView = GiantActivitySubView;
//# sourceMappingURL=GiantActivitySubView.js.map
