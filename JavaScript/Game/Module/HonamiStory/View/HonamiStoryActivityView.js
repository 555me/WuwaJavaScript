"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HonamiStoryActivityView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityController_1 = require("../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../Activity/View/SubView/ActivitySubViewGeneralInfo");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
class HonamiStoryActivityView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.CommonInfoPanel = void 0;
        this.fs1 = void 0;
        this.Zmu = void 0;
        this.tWt = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var t;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? (t = {
                    MarkId: this.ActivityBaseData.MarkId,
                    MarkType: 6
                }, ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, t)) : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", t))
            })
        };
        this.efu = () =>
        {
            UiManager_1.UiManager.OpenView("HonamiStoryLimitTaskView")
        };
        this.tfu = () =>
        {
            UiManager_1.UiManager.OpenView("HonamiStoryPermanentTaskView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.SpineSkeletonAnimationComponent], [4, UE.SpineSkeletonAnimationComponent], [5, UE.UIItem], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.CommonInfoPanel.SetData(this.ActivityBaseData), await this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.CommonInfoPanel.SetBtnText("LongShanStage_Join01");
        this.CommonInfoPanel.SetClickFunc(this.tWt);
        this.CommonInfoPanel.HideRemainTime();
        this.fs1 = new ButtonItem_1.ButtonItem(this.GetItem(1));
        this.fs1.SetFunction(this.efu);
        this.GetItem(1)?.SetUIActive(this.ActivityBaseData.CheckIfInLimitTime());
        this.Zmu = new ButtonItem_1.ButtonItem(this.GetItem(2));
        this.Zmu.SetFunction(this.tfu)
    }
    OnBeforeShow()
    {
        this.KV_()
    }
    OnRefreshView()
    {
        this.Bim();
        this._Fe();
        this.CommonInfoPanel.SetFunctionRedDotVisible(this.ActivityBaseData.CheckAllFunctionRedDot());
        this.Zmu.SetRedDotVisible(this.ActivityBaseData.IsPermanentTaskHasRedDot());
        this.fs1.SetRedDotVisible(this.ActivityBaseData.IsLimitTaskHasRedDot())
    }
    OnTimer()
    {
        this.sSt()
    }
    sSt()
    {
        var t = this.ActivityBaseData.CheckIfInLimitTime();
        t = (this.GetItem(1).SetUIActive(t), ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.ActivityBaseData.EndRewardTime, "{0}"));
        this.fs1?.SetText(t)
    }
    KV_()
    {
        var t = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(5).SetUIActive(t);
        this.GetItem(6).SetUIActive(!t);
        this.GetSpine(3).SetAutoPlay(!1);
        this.GetSpine(4).SetAutoPlay(!1), (t ? this.GetSpine(3) : this.GetSpine(4)).SetAutoPlay(!0)
    }
    Bim()
    {
        var t = this.ActivityBaseData.GetPermanentTaskIdsByState(2).length;
        i = this.ActivityBaseData.GetPermanentTaskTotalNum();
        this.Zmu.SetText(t + "/" + i)
    }
    _Fe()
    {
        var t = this.CommonInfoPanel.GetFunctional();
        i = {
            UnlockBtnTextId: "LongShanStage_Join01",
            UnlockBtnFunction: this.tWt
        };
        t.RefreshGeneralPerformance(i)
    }
}
exports.HonamiStoryActivityView = HonamiStoryActivityView;
//# sourceMappingURL=HonamiStoryActivityView.js.map
