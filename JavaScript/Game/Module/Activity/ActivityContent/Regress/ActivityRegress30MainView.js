"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegress30MainView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    RegressDefine_1 = require("./Base/RegressDefine"),
    ActivityRegressHelper_1 = require("./Misc/ActivityRegressHelper");
class ActivityRegress30MainView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.GJf = void 0, this.S2t = void 0, this.y$f = void 0, this
            .lI0 = () => {
                this.GetItem(21)
                    .SetUIActive(ModelManager_1.ModelManager.ActivityRegressModel.DisposableReward)
            }, this.S$f = () => {
                ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1023New(2), UiManager_1.UiManager
                    .OpenView("ActivityRegressMainView", {
                        SubView: 0,
                        OpenType: 0
                    })
            }, this.M$f = () => {
                ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1023New(4),
                    ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                    .OpenTrialRoleView(), ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
                    .SetTrialRoleRedDotChecked(!0)
            }, this.E$f = () => {
                ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1023New(0), UiManager_1.UiManager
                    .OpenView("ActivityRegressMainView", {
                        SubView: 6,
                        OpenType: 0
                    })
            }, this.I$f = () => {
                ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1023New(3), UiManager_1.UiManager
                    .OpenView("ActivityRegressNewVersionMainView")
            }, this.T$f = () => {
                ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1023New(1), UiManager_1.UiManager
                    .OpenView("ActivityRegressMainView", {
                        SubView: 3,
                        OpenType: 0
                    })
            }, this.b$f = () => {
                UiManager_1.UiManager.OpenView("ActivityRegressStartupView", !0)
            }, this.R$f = () => {
                UiManager_1.UiManager.OpenView("ActivityRegressQuestionnaireView")
            }, this.L$f = () => {
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(RegressDefine_1.REGRESS_SKIP_SHOPID),
                    ActivityRegressHelper_1.ActivityRegressHelper.ReportRegressLog1060(), ModelManager_1
                    .ModelManager.ActivityRegressModel.ActivityData.SetShopRedDotChecked()
            }, this.YDo = () => {
                ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.SetRegressRewardBtnReached();
                var e = ModelManager_1.ModelManager.ActivityRegressModel.Grade,
                    e = {
                        RewardLists: this.GetRegressRewardList(e)
                            .map(e => ({
                                Id: e[0].ItemId,
                                Num: e[1],
                                Received: !ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
                                    .CheckDisposableRewardRedDot()
                            })),
                        MountItem: this.GetButton(18)
                            .RootUIComp,
                        PosBias: new UE.Vector(0, 0, 0)
                    };
                this.S2t.Refresh(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIItem],
            [15, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.S$f],
            [5, this.M$f],
            [2, this.E$f],
            [4, this.I$f],
            [3, this.T$f],
            [6, this.b$f],
            [7, this.R$f],
            [8, this.L$f],
            [18, this.YDo]
        ]
    }
    async OnBeforeStartAsync() {
        this.y$f = new ActivityRegressRoleItem, await this.y$f.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.GJf = new SignItem, await this.GJf.CreateThenShowByActorAsync(this.GetButton(
                    2)
                .RootUIComp.GetOwner()), ModelManager_1.ModelManager.ActivityRegressModel.DisposableReward ||
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
            .RegressDisposableRewardRequest(), this.S2t = new RegressRewardPopup, await this.S2t
            .CreateByActorAsync(this.GetItem(20)
                .GetOwner())
    }
    OnTimer(e) {
        this.mGe()
    }
    mGe() {
        this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
            .GetTitle());
        var [e, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(e), e && this.LNe.SetTimeTextByText(t)
    }
    OnRefreshView() {
        var e = this.ActivityBaseData.CurrentUseTrialRole,
            e = (this.y$f?.RefreshItem(e), this.ActivityBaseData.LocalConfig),
            e = e.DescTheme,
            t = !StringUtils_1.StringUtils.IsEmpty(e),
            [t, e] = (this.LNe.SetSubTitleVisible(t), t && this.LNe.SetSubTitleByTextId(e), this.LNe
                .SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
                    .GetTitle()), this.GetTimeVisibleAndRemainTime()),
            t = (this.LNe.SetTimeTextVisible(t), t && this.LNe.SetTimeTextByText(e), ModelManager_1.ModelManager
                .ActivityRegressModel.ActivityData.GetCurLevelProgressData());
        this.GetText(10)
            .SetText("Lv." + t.Level), this.GetText(11)
            .SetText("/" + t.MaxLevel), this.GJf?.RefreshSignItem(2 === ModelManager_1.ModelManager
                .ActivityRegressModel.Grade, ModelManager_1.ModelManager.ActivityRegressModel
                .HasSignRewardCanClaimed()), this.lI0()
    }
    OnStart() {
        RedDotController_1.RedDotController.BindRedDot("ActivityRegressQuestionnaire", this.GetItem(16)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRegressShopDiscount", this.GetItem(17)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRecallSignEntry", this.GetItem(12)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRegressDisposableReward", this.GetItem(15)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRegressTrialRole", this.GetItem(14)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRegressBp", this.GetItem(13)),
            RedDotController_1.RedDotController.BindRedDot("ActivityRegressRewardBtn", this.GetItem(19)),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.lI0)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressQuestionnaire", this.GetItem(16)),
            RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressShopDiscount", this.GetItem(17)),
            RedDotController_1.RedDotController.UnBindGivenUi("ActivityRecallSignEntry", this.GetItem(12)),
            RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressDisposableReward", this.GetItem(
                15)), RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressTrialRole", this
                .GetItem(14)), RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressBp", this
                .GetItem(13)), RedDotController_1.RedDotController.UnBindGivenUi("ActivityRegressRewardBtn",
                this.GetItem(19)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .RecallActivityInfoUpdate, this.lI0)
    }
    GetRegressRewardList(e) {
        var t, i, s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressDisposableReward(
                ModelManager_1.ModelManager.ActivityRegressModel.ActivityId),
            r = [];
        for ([t, i] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(2 === e ? s.HighDropId : s
                .DropId)
            .DropPreview) r.push([{
            ItemId: t,
            IncId: 0
        }, i]);
        return r
    }
    OnBeforeHide() {
        this.GetItem(21)
            ?.SetUIActive(!1), this.S2t.SetActive(!1)
    }
}
exports.ActivityRegress30MainView = ActivityRegress30MainView;
class ActivityRegressRoleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UITexture]
        ]
    }
    RefreshItem(e) {
        var t;
        e ? (this.GetItem(1)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0), t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e), this
            .SetRoleIcon(t.FormationRoleCard, this.GetTexture(4), e)) : (this.GetItem(1)
            .SetUIActive(!0), this.GetItem(3)
            .SetUIActive(!1), t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), e =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(1 === t ? "T_RoleTrialBoy" :
                "T_RoleTrialGirl"), this.SetTextureByPath(e, this.GetTexture(2)))
    }
}
class SignItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    RefreshSignItem(e, t) {
        this.GetItem(1)
            .SetUIActive(!e), this.GetItem(2)
            .SetUIActive(!e), this.GetItem(3)
            .SetUIActive(!e), this.GetItem(4)
            .SetUIActive(e), this.GetItem(5)
            .SetUIActive(e), this.GetItem(6)
            .SetUIActive(e), this.GetItem(7)
            .SetUIActive(e && t)
    }
}
class RegressRewardPopup extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.KTt = void 0, this.QTt = void 0, this.$pt = void 0, this.rOe = () =>
            new RegressRewardPanelItem, this.XTt = () => {
                this.SetActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.XTt]
        ]
    }
    OnBeforeCreateImplement() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        this.KTt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.rOe), this.SetActive(!1)
    }
    async OnShowAsyncImplementImplement() {
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Show", e)
    }
    async OnHideAsyncImplementImplement() {
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Hide", e)
    }
    Refresh(e) {
        this.QTt = e, 0 !== this.QTt.RewardLists.length && this.KTt.RefreshByDataAsync(this.QTt.RewardLists)
            .then(() => {
                this.SetActive(!0)
            })
    }
}
class RegressRewardPanelItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this._Ne = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.GetItem(0)
            .GetOwner();
        this._Ne = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this._Ne.Initialize(e)
    }
    Refresh(e, t, i) {
        this._Ne.RefreshByConfigId(e.Id, e.Num), this._Ne.SetReceivedVisible(e.Received)
    }
}
//# sourceMappingURL=ActivityRegress30MainView.js.map
