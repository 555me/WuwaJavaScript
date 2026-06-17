"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossRushSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    DifficultUnlockTipView_1 = require("../../../InstanceDungeon/DifficultUnlockTipView"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityDescriptionTypeA_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalArea_1 = require("../UniversalComponents/Functional/ActivityFunctionalArea"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    BossRushController_1 = require("./BossRushController");
class BossRushSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.pyn = void 0, this.LNe = void 0, this.DNe = void 0, this.UNe = void 0, this
            .ANe = void 0, this.xB_ = () => {
                ModelManager_1.ModelManager.BossRushModel.OnlyOpenRewardView = !0, BossRushController_1
                    .BossRushController.OpenBossRushView(this.ActivityBaseData.Id)
            }, this.lDn = () => {
                this.BNe()
            }, this.DFe = () => {
                var i;
                this.ActivityBaseData.GetPreGuideQuestFinishState() ? BossRushController_1.BossRushController
                    .OpenBossRushView(this.ActivityBaseData.Id) : (i = this.ActivityBaseData
                        .GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.xB_]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BossRushDataUpdate, this.lDn)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BossRushDataUpdate, this.lDn)
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0),
            t = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, this.GetItem(1)),
            e = (this.DNe = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, this.GetItem(2)),
            s = (this.UNe = new ActivityRewardList_1.ActivityRewardList, this.GetItem(3));
        this.ANe = new ActivityFunctionalArea_1.ActivityFunctionalArea(this.ActivityBaseData), await Promise
            .all([this.LNe.CreateThenShowByActorAsync(i.GetOwner()), this.DNe.CreateThenShowByActorAsync(t
                    .GetOwner()), this.UNe.CreateThenShowByActorAsync(e.GetOwner()), this.ANe
                .CreateThenShowByActorAsync(s.GetOwner())
            ]), this.UNe.InitGridLayout(this.UNe.InitCommonGridItem), this.ANe.FunctionButton.SetFunction(this
                .DFe), this.ANe.SetRewardButtonVisible(!1)
    }
    OnStart() {
        this.pyn = this.ActivityBaseData
    }
    OnBeforeShow() {
        this.K8e()
    }
    OnBeforeHide() {
        this._Dn()
    }
    OnRefreshView() {
        this.ActivityBaseData.LocalConfig && (this.Pqe(), this.mGe(), this.jqe(), this.VNe(), this.BNe(), this
            ._Oe(), this.Eyn(), this.Qbe())
    }
    Qbe() {
        var i = this.pyn.GetFinishTaskCount(),
            t = this.pyn.GetAllTaskCount();
        this.GetText(5)
            .SetText(i + "/" + t)
    }
    K8e() {
        RedDotController_1.RedDotController.BindRedDot("BossRushReward", this.GetItem(6), void 0, this.pyn.Id)
    }
    _Dn() {
        RedDotController_1.RedDotController.UnBindGivenUi("BossRushReward", this.GetItem(6))
    }
    Eyn() {
        var i;
        this.pyn.GetNewUnlockState() && (this.pyn.CacheNewUnlock(), (i = new DifficultUnlockTipView_1
                .DifficultUnlockTipsData)
            .Text = "BossRushUnlockTips", UiManager_1.UiManager.OpenView("DifficultUnlockTipView", i))
    }
    _Oe() {
        var i = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!i), i || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData
            .ConditionGroupId, this.ActivityBaseData.Id), this.ANe.FunctionButton.SetUiActive(i)
    }
    mGe() {
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
            .GetTitle());
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    Pqe() {
        var i = this.ActivityBaseData.LocalConfig,
            t = i.DescTheme,
            i = i.Desc,
            e = !StringUtils_1.StringUtils.IsEmpty(t);
        this.LNe.SetSubTitleVisible(e), e && this.LNe.SetSubTitleByTextId(t), this.DNe.SetContentByTextId(i)
    }
    jqe() {
        var i = this.ActivityBaseData.GetPreviewReward();
        this.UNe.SetTitleByTextId("BossRushCollectReward"), this.UNe.RefreshItemLayout(i)
    }
    OnTimer(i) {
        super.OnTimer(i), this.mGe()
    }
    VNe() {
        var i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("BossRushEnterText");
        this.ANe.FunctionButton.SetText(i)
    }
    BNe() {
        var i = this.pyn.EntranceRedDot(),
            t = this.pyn.GetPreGuideQuestFinishState();
        this.ANe.FunctionButton.SetRedDotVisible(t && i)
    }
}
exports.BossRushSubView = BossRushSubView;
//# sourceMappingURL=BossRushSubView.js.map
