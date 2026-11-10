"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewRoverlike = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityController_1 = require("../../../../ActivityController");
ActivitySubViewBase_1 = require("../../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../../View/SubView/ActivitySubViewGeneralInfo");
RoverlikeRewardButton_1 = require("./Components/RoverlikeRewardButton");
class ActivitySubViewRoverlike extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = void 0;
        this.ShopRewardBtn = void 0;
        this.QuestRewardBtn = void 0;
        this.wNe = e =>
        {
            e === this.ActivityBaseData?.Id && this.CommonInfoPanel?.SetFunctionRedDotVisible(this.mGC())
        };
        this.aqp = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("RoverlikeMainView"; this.ActivityBaseData) : (e = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e))
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [2, UE.UIItem], [1, UE.UIItem], [3, UE.SpineSkeletonAnimationComponent], [4, UE.SpineSkeletonAnimationComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData);
        this.CommonInfoPanel.SetClickFunc(this.aqp);
        this.ShopRewardBtn = new RoverlikeRewardButton_1.RoverlikeShopRewardButton;
        this.QuestRewardBtn = new RoverlikeRewardButton_1.RoverlikeQuestRewardButton;
        var e = this.ActivityBaseData?.GetParamConfig().ShopId ?? 0;
        e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.ShopRewardBtn.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.QuestRewardBtn.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), 0 < e ? ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdateAsync(e, !1) : Promise.resolve(void 0)];
        await Promise.all(e);
        this.CommonInfoPanel.SetBtnText("RoverRogue_StartGame")
    }
    OnBeforeShow()
    {
        this.OnRefreshView();
        this._dS();
        this.QuestRewardBtn?.BindRedDot();
        this.ShopRewardBtn?.BindRedDot(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnBeforeHide()
    {
        this.QuestRewardBtn?.UnBindRedDot();
        this.ShopRewardBtn?.UnBindRedDot(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnTimer(e)
    {}
    OnRefreshView()
    {
        this.CommonInfoPanel?.OnRefreshView();
        this.CommonInfoPanel?.SetFunctionRedDotVisible(this.mGC());
        this.ZDo()
    }
    _dS()
    {
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.udS(this.GetSpine(3), e);
        this.udS(this.GetSpine(4), !e)
    }
    udS(e, i)
    {
        e && (e.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()).SetUIActive(i), i) && e.SetAnimation(0, "idle", !0)
    }
    ZDo()
    {
        var e;
        i = this.ActivityBaseData;
        i && (e = i.GetQuestProgress(); this.QuestRewardBtn?.SetProgressNumText(e.Finished, e.Total); e = i.GetShopProgress(); this.ShopRewardBtn?.SetProgressNumText(e.Spent, e.Total))
    }
    mGC()
    {
        return !0 === this.ActivityBaseData?.HasNewLevelUnlockRedDot()
    }
}
exports.ActivitySubViewRoverlike = ActivitySubViewRoverlike;
//# sourceMappingURL=ActivitySubViewRoverlike.js.map
