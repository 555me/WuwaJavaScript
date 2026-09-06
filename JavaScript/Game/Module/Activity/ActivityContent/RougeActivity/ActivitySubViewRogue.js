"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewRogue = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotController_1 = require("../../../../RedDot/RedDotController");
UiManager_1 = require("../../../../Ui/UiManager");
PayShopViewData_1 = require("../../../PayShop/PayShopData/PayShopViewData");
RoguelikeBlackFlowerItem_1 = require("../../../Roguelike/View/RoguelikeBlackFlowerItem");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
ActivityRogueController_1 = require("./ActivityRogueController");
class ActivitySubViewRogue extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.LNe = void 0;
        this.DNe = void 0;
        this.UNe = void 0;
        this.ANe = void 0;
        this.Sgl = void 0;
        this.OnBtnAchievement = () =>
        {
            var i;
            2 === ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData().GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (i = this.ActivityBaseData?.SeasonData) && 0 !== ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(i.UHn).Achievement && UiManager_1.UiManager.OpenView("RoguelikeAchievementView")
        };
        this.OnBtnShop = () =>
        {
            var i;
            t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData();
            2 === t.GetRogueActivityState() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Rogue_Function_End_Tip") : void 0 !== (t = t?.SeasonData) && 0 !== (t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(t.UHn)).ShopId && ((i = new PayShopViewData_1.PayShopViewData).ShowShopIdList = [t.ShopId]; i.PayShopId = t.ShopId, ModelManager_1.ModelManager.RoguelikeModel.RecordRoguelikeShopRedDot(), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopView(i))
        };
        this.DFe = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var i = this.ActivityBaseData.GetPreGuideQuestFinishState();
                t = this.ActivityBaseData.GetRogueActivityState();
                i || 0 !== t ? ActivityRogueController_1.ActivityRogueController.ActivityFunctionExecute(this.ActivityBaseData.Id) : (i = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i));
                this.ActivityBaseData.FunctionBtnRedDot = !1
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.OnBtnAchievement], [5;
this.OnBtnShop]]
    }
    OnSetData()
    {}
    async OnBeforeStartAsync()
    {
        var i = this.GetItem(0);
        i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe.CreateThenShowByActorAsync(i.GetOwner()); this.GetItem(1));
        i = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.DNe.CreateThenShowByActorAsync(i.GetOwner()); this.GetItem(2));
        i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe.CreateThenShowByActorAsync(i.GetOwner()); this.GetItem(3));
        i = (this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await this.ANe.CreateThenShowByActorAsync(i.GetOwner()); this.GetItem(10));
        ModelManager_1.ModelManager.RoguelikeModel.HasBlackFlowerDrop() ? (this.Sgl = new RoguelikeBlackFlowerItem_1.RoguelikeBlackFlowerItem, await this.Sgl.CreateThenShowByActorAsync(i.GetOwner())) : i.SetUIActive(!1)
    }
    OnStart()
    {
        var i;
        t = this.ActivityBaseData.LocalConfig;
        e = this.ActivityBaseData.GetExtraConfig();
        t && e && (e = t.DescTheme; i = !StringUtils_1.StringUtils.IsEmpty(e); this.LNe.SetSubTitleVisible(i), i && this.LNe.SetSubTitleByTextId(e); this.LNe.SetActivityBaseData(this.ActivityBaseData); this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()); i = t.Desc; this.DNe.SetContentByTextId(i); e = this.ActivityBaseData.GetPreviewReward(); this.UNe.SetTitleByTextId("CollectActivity_reward"); this.UNe.InitGridLayout(this.UNe.InitCommonGridItem); this.UNe.RefreshItemLayout(e); this.ANe.FunctionButton.SetFunction(this.DFe); t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("CollectActivity_Button_ahead"); this.ANe.FunctionButton.SetText(t); this.OnRefreshView())
    }
    async OnBeforeHideSelfAsync()
    {
        RedDotController_1.RedDotController.UnBindRedDot("RoguelikeAchievement"), RedDotController_1.RedDotController.UnBindRedDot("RoguelikeShop")
    }
    OnRefreshView()
    {
        this._Fe();
        this.FNe();
        this.BNe(), RedDotController_1.RedDotController.BindRedDot("RoguelikeAchievement"; this.GetItem(6)), RedDotController_1.RedDotController.BindRedDot("RoguelikeShop"; this.GetItem(7); i =>
        {
            this.GetItem(7)?.SetUIActive(i)
        });
        var i = this.ActivityBaseData.GetPreGuideQuestFinishState();
        this.GetItem(8).SetUIActive(i);
        this.GetItem(9).SetUIActive(i)
    }
    OnTimer(i)
    {
        this._Fe();
        this.FNe();
        this.BNe()
    }
    BNe()
    {
        this.ANe?.SetFunctionRedDotVisible(this.ActivityBaseData.RedPointShowState)
    }
    FNe()
    {
        var [, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextByText(i)
    }
    _Fe()
    {
        var i;
        t = this.ActivityBaseData.GetExtraConfig();
        t && (i = this.ActivityBaseData.IsUnLock(); t = 0 === t.FunctionType, i ? t ? (this.ANe.FunctionButton?.SetUiActive(!1); this.ANe.SetPanelConditionVisible(!1)) : (i = this.ActivityBaseData.GetRogueActivityState(); this.ANe.FunctionButton?.SetUiActive(2 !== i); this.ANe.SetPanelConditionVisible(2 === i); this.ANe.SetLockTextByTextId("Rogue_Function_End_Tip")) : (this.ANe.FunctionButton?.SetUiActive(!1); this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId; this.ActivityBaseData.Id)))
    }
}
exports.ActivitySubViewRogue = ActivitySubViewRogue;
//# sourceMappingURL=ActivitySubViewRogue.js.map
