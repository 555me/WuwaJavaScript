"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivitySubView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../View/SubView/ActivitySubViewGeneralInfo");
RecommendQuestTipsSubPanel_1 = require("../DirectTrain/SubView/RecommendQuestTipsSubPanel");
class GuQinActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.t4f = void 0;
        this.cxl = void 0;
        this.tWt = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan") : UiManager_1.UiManager.OpenView("GuQinActivityMainView"; this.ActivityBaseData)
            })
        };
        this.mxl = () =>
        {
            var i = this.ActivityBaseData.GetRecommendQuestLinkId();
            void 0 !== i && void 0 !== ModelManager_1.ModelManager.QuestNewModel.GetQuest(i) || ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("GuQinActivity_QuestNotAcceptedTips"), UiManager_1.UiManager.OpenView("QuestView", i)
        };
        this.xJa = () =>
        {
            this.ActivityBaseData.SaveFirstCheckRedDotState(0) || this.OnRefreshView()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.t4f.SetData(this.ActivityBaseData);
        this.cxl = new RecommendQuestTipsSubPanel_1.RecommendQuestTipsSubPanel;
        this.cxl.BindClickBtnTipsCallBack(this.mxl), await Promise.all([this.t4f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.cxl.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]);
        this.t4f.GetFunctional().FunctionButton.SetExtraFunction(this.xJa)
    }
    OnRefreshView()
    {
        this._Fe();
        var i = this.ActivityBaseData.HasRedDot() || this.ActivityBaseData.GetButtonRedPointShowState();
        i = (this.t4f?.SetFunctionRedDotVisible(i); this.GetItem(4)?.SetUIActive(this.ActivityBaseData.HasNewQuestRedDot()); this.ActivityBaseData.IsUnLock());
        i = (this.GetItem(1)?.SetUIActive(i); this.ActivityBaseData.GetProgress());
        this.GetText(2)?.SetText(i.Current + "/" + i.Total);
        this.Cxl()
    }
    _Fe()
    {
        var i = this.t4f.GetFunctional();
        e = {
            UnlockBtnTextId: "LongShanStage_Join01",
            UnlockBtnFunction: this.tWt
        };
        i.RefreshGeneralPerformance(e)
    }
    Cxl()
    {
        var i = !this.ActivityBaseData.IsRecommendQuestFinished();
        this.cxl.SetUiActive(i), i && (i = this.ActivityBaseData.GetGuQinActivityParamConfig().RecommendQuestLabel; this.cxl.SetTipsTxtByTextId(i))
    }
}
exports.GuQinActivitySubView = GuQinActivitySubView;
//# sourceMappingURL=GuQinActivitySubView.js.map
