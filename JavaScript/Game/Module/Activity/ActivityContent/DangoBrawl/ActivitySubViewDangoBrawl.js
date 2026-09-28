"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewDangoBrawl = exports.EComp = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxController_1 = require("../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
RecommendQuestTipsSubPanel_1 = require("../DirectTrain/SubView/RecommendQuestTipsSubPanel");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoBrawlMainButtonItem_1 = require("./Views/Main/DangoBrawlMainButtonItem");
var EComp;
! function (i)
{
    i[i.CommonActivityInfo = 0] = "CommonActivityInfo";
    i[i.Unused = 1] = "Unused";
    i[i.RecommendQuestTips = 2] = "RecommendQuestTips";
    i[i.ShopButton = 3] = "ShopButton";
    i[i.RewardButton = 4] = "RewardButton"
}(EComp = exports.EComp || (exports.EComp = {}));
class ActivitySubViewDangoBrawl extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.BLS = void 0;
        this.P4c = void 0;
        this.c3v = void 0;
        this.uuf = void 0;
        this.cxl = void 0;
        this.ERf = i =>
        {
            void 0 !== this.BLS && i === this.BLS.Id && (this.d3v(); this.BNe())
        };
        this.VWu = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var i;
                this.BLS && (this.BLS.GetPreGuideQuestFinishState() ? UiManager_1.UiManager.OpenView("DangoBrawlMainView") : 0 < (i = this.BLS.GetUnFinishPreGuideQuestId()) && UiManager_1.UiManager.OpenView("QuestView", i))
            })
        };
        this.iyi = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlShopView")
        };
        this.hoc = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlRewardsView")
        };
        this.m3v = () =>
        {
            var i;
            void 0 !== this.BLS && ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(237)).FunctionMap.set(2, () =>
            {
                UiManager_1.UiManager.OpenView("QuestView"; this.nQv.GetRecommendQuestId())
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(i))
        }
    }
    get nQv()
    {
        return this.BLS.GetOutGameData()
    }
    OnSetData()
    {
        this.BLS = this.ActivityBaseData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EComp.CommonActivityInfo, UE.UIItem], [EComp.ShopButton, UE.UIItem], [EComp.RewardButton, UE.UIItem], [EComp.RecommendQuestTips, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.P4c = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.P4c.SetData(this.BLS);
        this.c3v = new DangoBrawlMainButtonItem_1.DangoBrawlMainButtonItem;
        this.uuf = new DangoBrawlMainButtonItem_1.DangoBrawlMainButtonItem;
        this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel, await Promise.all([this.P4c.CreateThenShowByActorAsync(this.GetItem(EComp.CommonActivityInfo).GetOwner());
this.uuf.CreateThenShowByActorAsync(this.GetItem(EComp.RewardButton).GetOwner());
this.c3v.CreateThenShowByActorAsync(this.GetItem(EComp.ShopButton).GetOwner());
this.cxl.CreateThenShowByActorAsync(this.GetItem(EComp.RecommendQuestTips).GetOwner())])
    }
    OnStart()
    {
        this.c3v?.SetOnClick(this.iyi);
        this.uuf?.SetOnClick(this.hoc);
        this.cxl?.BindClickBtnTipsCallBack(this.m3v);
        this.OnRefreshView()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnRefreshView()
    {
        !0 === this.BLS?.HasFirstOpenPageRedDot() && this.BLS.SetFirstOpenPageRedDot(!1);
        this.P4c?.RefreshView();
        this._Fe();
        this.d3v();
        this.BNe();
        this.Cxl()
    }
    _Fe()
    {
        var i = this.P4c?.GetFunctional();
        t = {
            UnlockBtnTextId: "LongShanStage_Join01",
            UnlockBtnFunction: this.VWu
        };
        i.RefreshGeneralPerformance(t), i.FunctionButton?.SetButtonAllowEventBubbleUp(!0)
    }
    d3v()
    {
        var i;
        void 0 !== this.BLS && (i = this.nQv.GetTaskProgress(); this.c3v?.SetProgressText(DangoBrawlDefine_1.EDangoBrawlTextKey.ActShopNumFormat; this.nQv.GetLimitCoinCost()); this.uuf?.SetProgressText(i[0] + "/" + i[1]))
    }
    BNe()
    {
        void 0 !== this.BLS && (this.c3v?.SetRedDotVisible(this.BLS.HasShopRedDot()); this.uuf?.SetRedDotVisible(this.BLS.HasLimitRewardRedDot()); this.P4c?.SetFunctionRedDotVisible(this.BLS.HasFirstOpenPageRedDot() || this.BLS.HasNewLevelRedDot()))
    }
    Cxl()
    {
        var i;
        void 0 !== this.cxl && void 0 !== this.BLS && (i = !this.nQv.IsRecommendQuestFinished(); this.cxl.SetUiActive(i), i) && this.cxl.SetTipsTxtByTextId(this.nQv.GetRecommendQuestTipsTextId())
    }
}
exports.ActivitySubViewDangoBrawl = ActivitySubViewDangoBrawl;
//# sourceMappingURL=ActivitySubViewDangoBrawl.js.map
