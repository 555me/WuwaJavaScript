"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BossRushSubView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotController_1 = require("../../../../RedDot/RedDotController");
UiManager_1 = require("../../../../Ui/UiManager");
DifficultUnlockTipView_1 = require("../../../InstanceDungeon/DifficultUnlockTipView");
ActivityController_1 = require("../../ActivityController");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA");
ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList");
ActivityFunctionalArea_1 = require("../UniversalComponents/Functional/ActivityFunctionalArea");
ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
BossRushController_1 = require("./BossRushController");
class BossRushSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.pyn = void 0;
        this.LNe = void 0;
        this.DNe = void 0;
        this.UNe = void 0;
        this.ANe = void 0;
        this.xB_ = () =>
        {
            ModelManager_1.ModelManager.BossRushModel.OnlyOpenRewardView = !0, BossRushController_1.BossRushController.OpenBossRushView(this.ActivityBaseData.Id)
        };
        this.lDn = () =>
        {
            this.BNe()
        };
        this.DFe = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var t;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? BossRushController_1.BossRushController.OpenBossRushView(this.ActivityBaseData.Id) : (t = this.ActivityBaseData.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", t))
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.xB_]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BossRushDataUpdate; this.lDn)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BossRushDataUpdate; this.lDn)
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(0);
        i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA; this.GetItem(1));
        e = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA; this.GetItem(2));
        s = (this.UNe = new ActivityRewardList_1.ActivityRewardList; this.GetItem(3));
        this.ANe = new ActivityFunctionalArea_1.ActivityFunctionalArea(this.ActivityBaseData), await Promise.all([this.LNe.CreateThenShowByActorAsync(t.GetOwner());
this.DNe.CreateThenShowByActorAsync(i.GetOwner());
this.UNe.CreateThenShowByActorAsync(e.GetOwner());
this.ANe.CreateThenShowByActorAsync(s.GetOwner())]);
        this.UNe.InitGridLayout(this.UNe.InitCommonGridItem);
        this.ANe.FunctionButton.SetFunction(this.DFe);
        this.ANe.SetRewardButtonVisible(!1)
    }
    OnStart()
    {
        this.pyn = this.ActivityBaseData
    }
    OnBeforeShow()
    {
        this.K8e()
    }
    OnBeforeHide()
    {
        this._Dn()
    }
    OnRefreshView()
    {
        this.ActivityBaseData.LocalConfig && (this.Pqe(); this.mGe(); this.jqe(); this.VNe(); this.BNe(); this._Oe(); this.Eyn(); this.Qbe())
    }
    Qbe()
    {
        var t = this.pyn.GetFinishTaskCount();
        i = this.pyn.GetAllTaskCount();
        this.GetText(5).SetText(t + "/" + i)
    }
    K8e()
    {
        RedDotController_1.RedDotController.BindRedDot("BossRushReward"; this.GetItem(6), void 0; this.pyn.Id)
    }
    _Dn()
    {
        RedDotController_1.RedDotController.UnBindGivenUi("BossRushReward"; this.GetItem(6))
    }
    Eyn()
    {
        var t;
        this.pyn.GetNewUnlockState() && (this.pyn.CacheNewUnlock(), (t = new DifficultUnlockTipView_1.DifficultUnlockTipsData).Text = "BossRushUnlockTips", UiManager_1.UiManager.OpenView("DifficultUnlockTipView", t))
    }
    _Oe()
    {
        var t = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!t), t || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId; this.ActivityBaseData.Id);
        this.ANe.FunctionButton.SetUiActive(t)
    }
    mGe()
    {
        this.LNe.SetActivityBaseData(this.ActivityBaseData);
        this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle());
        var [t, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(i)
    }
    Pqe()
    {
        var t = this.ActivityBaseData.LocalConfig;
        i = t.DescTheme;
        t = t.Desc;
        e = !StringUtils_1.StringUtils.IsEmpty(i);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(i);
        this.DNe.SetContentByTextId(t)
    }
    jqe()
    {
        var t = this.ActivityBaseData.GetPreviewReward();
        this.UNe.SetTitleByTextId("BossRushCollectReward");
        this.UNe.RefreshItemLayout(t)
    }
    OnTimer(t)
    {
        super.OnTimer(t);
        this.mGe()
    }
    VNe()
    {
        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("BossRushEnterText");
        this.ANe.FunctionButton.SetText(t)
    }
    BNe()
    {
        var t = this.pyn.EntranceRedDot();
        i = this.pyn.GetPreGuideQuestFinishState();
        this.ANe.FunctionButton.SetRedDotVisible(i && t)
    }
}
exports.BossRushSubView = BossRushSubView;
//# sourceMappingURL=BossRushSubView.js.map
