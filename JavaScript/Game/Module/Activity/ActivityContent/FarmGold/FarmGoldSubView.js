"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiManager_1 = require("../../../../Ui/UiManager");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
class FarmGoldSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.jwl = void 0;
        this.Q6a = void 0;
        this.Dsc = void 0;
        this.wBg = () =>
        {
            this.R2e()
        };
        this.R2e = () =>
        {
            UiManager_1.UiManager.OpenView("ActivityRewardPopUpView"; this.jwl.GetRewardPopUpViewData(), (e, t) =>
            {
                UiManager_1.UiManager.GetViewByName("CommonActivityView")?.AddChildViewById(t)
            })
        };
        this.DFe = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e = this.ActivityBaseData.GetUnFinishPreGuideQuestId();
                0 < e ? UiManager_1.UiManager.OpenView("QuestView", e) : 0 < (e = ConfigManager_1.ConfigManager.FarmGoldConfig.GetFarmGoldMarkByActivityId(this.ActivityBaseData.Id).EntranceId) && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(e)
            })
        };
        this.BNe = () =>
        {
            var e = this.jwl.EntranceRedDot();
            t = this.jwl.GetPreGuideQuestFinishState();
            this.Q6a.SetFunctionRedDotVisible(t && e)
        };
        this.m7s = e =>
        {
            this.jwl && this.PBg()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.Q6a = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.Q6a.SetData(this.ActivityBaseData);
        this.Q6a.SetClickFunc(this.DFe);
        this.Q6a.SetRewardButtonFunction(this.R2e), await this.Q6a.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.Dsc = new ButtonItem_1.ButtonItem(this.GetItem(1));
        this.Dsc.SetFunction(this.wBg)
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FarmGoldRefreshRewardRedDot; this.BNe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.BNe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; this.m7s)
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FarmGoldRefreshRewardRedDot; this.BNe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.BNe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView; this.m7s)
    }
    OnStart()
    {
        this.jwl = this.ActivityBaseData
    }
    OnBeforeShow()
    {
        this.Zl_();
        this.Dsc?.BindRedDot("FarmGoldReward"; this.ActivityBaseData?.Id ?? 0)
    }
    OnRefreshView()
    {
        this.I3M();
        this.PBg();
        this.BNe()
    }
    I3M()
    {
        0 < this.ActivityBaseData.GetUnFinishPreGuideQuestId() ? this.Q6a.SetBtnText("Activity_103300004_GoGuideQuest") : this.Q6a.SetBtnText("PrefabTextItem_2701983798_Text")
    }
    PBg()
    {
        var e = this.jwl?.GetAllRewardClaimedAndTotalNum();
        e && this.Dsc?.SetText(e.ClaimedNum + "/" + e.TotalNum)
    }
    OnBeforeHide()
    {
        this.Zl_()
    }
    Zl_()
    {
        this.Dsc?.UnBindRedDot()
    }
}
exports.FarmGoldSubView = FarmGoldSubView;
//# sourceMappingURL=FarmGoldSubView.js.map
