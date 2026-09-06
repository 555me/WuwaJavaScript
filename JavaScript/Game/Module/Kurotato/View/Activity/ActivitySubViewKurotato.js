"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewKurotato = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
KurotatoRewardButton_1 = require("./KurotatoRewardButton");
class ActivitySubViewKurotato extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = void 0;
        this.LimitedTimeRewardBtn = void 0;
        this.NormalRewardBtn = void 0;
        this.aqp = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var t;
                ModelManager_1.ModelManager.GameModeModel?.IsMulti ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("MowingTowerMultiTips") : this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("KurotatoMainView"; this.ActivityBaseData) : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", t))
            })
        };
        this.hqp = () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoLimitedTimeRewardView")
        };
        this.lqp = () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoNormalRewardView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData);
        this.CommonInfoPanel.SetClickFunc(this.aqp);
        this.LimitedTimeRewardBtn = new KurotatoRewardButton_1.KurotatoLimitTimeRewardButton;
        this.NormalRewardBtn = new KurotatoRewardButton_1.KurotatoNormalRewardButton;
        this.LimitedTimeRewardBtn.ClickCallback = this.hqp;
        this.NormalRewardBtn.ClickCallback = this.lqp;
        var t = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.LimitedTimeRewardBtn.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.NormalRewardBtn.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())];
        await Promise.all(t);
        this.LimitedTimeRewardBtn.SetLimitTimeTextShow(!0);
        this.NormalRewardBtn.SetLimitTimeTextShow(!1)
    }
    OnBeforeShow()
    {
        this.OnRefreshView();
        this.NormalRewardBtn?.BindRedDot();
        this.LimitedTimeRewardBtn?.BindRedDot();
        var t = this.ActivityBaseData.IsUnLock();
        i = this.ActivityBaseData.CheckIfInLimitTime();
        this.GetItem(1).SetUIActive(t && i);
        this.GetItem(2).SetUIActive(t)
    }
    OnBeforeHide()
    {
        this.NormalRewardBtn?.UnBindRedDot();
        this.LimitedTimeRewardBtn?.UnBindRedDot()
    }
    OnTimer(t)
    {
        this.DwC()
    }
    OnRefreshView()
    {
        this.CommonInfoPanel?.OnRefreshView();
        this.CommonInfoPanel?.SetFunctionRedDotVisible(this.mGC());
        0 < this.ActivityBaseData.GetUnFinishPreGuideQuestId() ? this.CommonInfoPanel.SetBtnText("Kurotato_Task_Go_To") : this.CommonInfoPanel.SetBtnText("Kurotato_Go_To");
        var [t, i] = this.ActivityBaseData.GetNormalRewardProgress(), [t, i] = (this.NormalRewardBtn.SetProgressNumText(t, i); this.ActivityBaseData.GetLimitedTimeRewardProgress());
        this.LimitedTimeRewardBtn.SetProgressNumText(t, i)
    }
    DwC()
    {
        var t = this.ActivityBaseData.IsUnLock();
        i = this.ActivityBaseData.CheckIfInLimitTime();
        this.GetItem(1).SetUIActive(t && i), i && (t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.ActivityBaseData.EndRewardTime, "{0}"); this.LimitedTimeRewardBtn.SetLimitTimeText(t ?? ""))
    }
    mGC()
    {
        return this.ActivityBaseData.IsActHaveRedDot()
    }
}
exports.ActivitySubViewKurotato = ActivitySubViewKurotato;
//# sourceMappingURL=ActivitySubViewKurotato.js.map
