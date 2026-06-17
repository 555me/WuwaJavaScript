"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FlagChallengeDefine_1 = require("../FlagChallengeDefine"),
    FlagChallengeLevelAreaItem_1 = require("./FlagChallengeLevelAreaItem"),
    FlagChallengeLevelInfoItem_1 = require("./FlagChallengeLevelInfoItem"),
    FlagChallengeLevelTabItem_1 = require("./FlagChallengeLevelTabItem"),
    FlagChallengeStateItem_1 = require("./FlagChallengeStateItem");
class FlagChallengeMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.LOe = void 0, this.Pe = void 0, this.SUl = void 0, this.lqe = void 0, this
            .jaC = void 0, this.dct = void 0, this.dhC = [], this.mhC = new Map, this.oMg = void 0, this.lKf =
            void 0, this.fhC = void 0, this.$pt = void 0, this.KaC = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeBuffView(this.LOe)
            }, this.QaC = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeTaskView(this.LOe)
            }, this.Nvc = () => {
                var e = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelRecommendStrongholdId(this.LOe,
                        this.oMg),
                    e = this.Pe.GetStrongholdData(e);
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeAreaDetailView(this
                    .LOe, this.oMg, e.StrongholdConfig.AreaId, e.Id)
            }, this._ti = () => {
                var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetMainViewHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.ChC = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeSelectRoleView(this
                    .LOe, this.oMg, this.fhC)
            }, this.c71 = () => {
                var e = new FlagChallengeLevelTabItem_1.FlagChallengeLevelTabItem;
                return e.SetToggleCallback(this.phC), e
            }, this.dV1 = () => {
                this.CloseMe()
            }, this.Ymf = e => {
                e === this.LOe && this.Yqf()
            }, this.phC = e => {
                var t = this.SUl.GetGenericLayout();
                t.DeselectCurrentGridProxy(), this.oMg = e, t.SelectGridProxyByKey(e), this.vhC(), this.yhC(!0),
                    this.WLl(), this.ShC(), this.$pt.StopCurrentSequenceByName("Switch", !1, !0), this.$pt
                    .PlayOrReplaySequenceByName("Switch", !0)
            }, this.MhC = e => {
                this.lKf = e;
                e = ModelManager_1.ModelManager.FlagChallengeModel.GetAreaRecommendStrongholdId(this.LOe, e);
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeAreaDetailView(this
                    .LOe, this.oMg, this.lKf, e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIVerticalLayout],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIText],
            [19, UE.UITexture],
            [20, UE.UIArtText],
            [21, UE.UIText],
            [22, UE.UISprite],
            [23, UE.UIArtText],
            [24, UE.UISprite],
            [25, UE.UIArtText],
            [26, UE.UIText],
            [27, UE.UIButtonComponent],
            [28, UE.UIButtonComponent],
            [29, UE.UIItem],
            [30, UE.UIText],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIScrollViewWithScrollbarComponent],
            [36, UE.UIItem],
            [37, UE.UIText],
            [38, UE.UISprite],
            [39, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.KaC],
            [17, this.QaC],
            [27, this.Nvc],
            [28, this.ChC]
        ]
    }
    async OnBeforeStartAsync() {
        this.JaC(), this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        const i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.jaC = new FlagChallengeLevelInfoItem_1.FlagChallengeLevelInfoItem(this.LOe),
            i.push(this.jaC.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())), this.dct = new FlagChallengeStateItem_1.FlagChallengeCompleteItem, i.push(this
                .dct.CreateThenShowByActorAsync(this.GetItem(39)
                    .GetOwner()));
        [7, 8, 9, 10, 11].forEach((e, t) => {
            e = this.GetItem(e);
            i.push(this.EhC(e, t + 1))
        });
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .GetLevelDataList(!0),
            e = (this.SUl = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(35),
                    this.c71), i.push(this.SUl.RefreshByDataAsync(e)), await Promise.all(i), ConfigManager_1
                .ConfigManager.FlagChallengeConfig.GetMainViewHelpId()),
            e = (e ? (this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this._ti)) : this.lqe
                .SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.dV1), this.dct.SetText(
                    "Morale_32_Region_Completed"), void 0 !== UiManager_1.UiManager.GetViewByName(
                    "FlagChallengeSettleView"));
        ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon && e && this
            .UiBehaviourHomeBtn?.AddExtraCallback(() => {
                ControllerHolder_1.ControllerHolder.FlagChallengeBattleController.OpenSettleView()
            })
    }
    OnStart() {
        RedDotController_1.RedDotController.BindRedDot("RedDotFlagChallengeActivityReward", this.GetItem(36),
            void 0, this.LOe);
        var e = this.GetItem(14),
            e = (RedDotController_1.RedDotController.BindRedDot("RedDotFlagChallengeActivityBuffNewlyUnlocked",
                    e, void 0, this.LOe), e.SetUIActive(this.Pe.HasBuffNewlyUnlocked()), this.SUl
                .GetGenericLayout()
                .SelectGridProxyByKey(this.oMg, !0), this.SUl.GetItemByKey(this.oMg));
        e && this.SUl.LateScrollTo(e), this.jaC.RefreshView(), this.Yqf(), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnFlagChallengeTaskUpdate, this.Ymf)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotFlagChallengeActivityReward", this.GetItem(36),
                this.LOe), RedDotController_1.RedDotController.UnBindGivenUi(
                "RedDotFlagChallengeActivityBuffNewlyUnlocked", this.GetItem(14), this.LOe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate, this.Ymf)
    }
    JaC() {
        var e = this.OpenParam;
        this.LOe = e.Id, this.Pe = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this
            .LOe), this.oMg = this.Pe.GetMainViewSelectLevelId() ?? ModelManager_1.ModelManager
            .FlagChallengeModel.GetRecommendLevel(this.LOe), this.Pe.SetMainViewSelectLevelId(void 0), this
            .vhC()
    }
    vhC() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelRecommendStrongholdId(this.LOe, this
        .oMg);
        this.fhC = e
    }
    async EhC(e, t) {
        var i = new FlagChallengeLevelAreaItem_1.FlagChallengeLevelAreaItem;
        await i.CreateByActorAsync(e.GetOwner()), i.SetResIndex(t), i.SetButtonClickCallback(this.MhC), this.dhC
            .push(i)
    }
    Yqf() {
        this.GetText(18)
            .SetText(this.Pe.GetTaskProgressText())
    }
    WLl() {
        var e = this.Pe.GetLevelData(this.oMg)
            .GetUiStyle(),
            t = FlagChallengeDefine_1.flagChallengeStyleRes[e],
            i = ConfigManager_1.ConfigManager.UiResourceConfig;
        this.SetTextureByPath(i.GetResourcePath(t.LevelMapBg), this.GetTexture(1)), this.SetTextureByPath(i
                .GetResourcePath(t.LevelMapTopBg), this.GetTexture(2)), this.SetTextureByPath(i.GetResourcePath(
                t.LevelListLight), this.GetTexture(3)), this.SetTextureByPath(i.GetResourcePath(t.LevelFrame),
                this.GetTexture(5)), this.SetTextureByPath(i.GetResourcePath(t.LevelSetOffLight), this
                .GetTexture(6)), this.SetTextureByPath(i.GetResourcePath(t.LevelTitleBg), this.GetTexture(19)),
            this.SetTextureByPath(i.GetResourcePath(t.MaskBg), this.GetTexture(4)), this.GetItem(32)
            .SetUIActive(1 === e), this.GetItem(33)
            .SetUIActive(2 === e), this.GetItem(34)
            .SetUIActive(3 === e || 4 === e)
    }
    ShC() {
        var e = this.Pe.GetLevelData(this.oMg),
            t = (this.GetArtText(20)
                .SetText(e.Index.toString()
                    .padStart(2, "0")), this.GetText(21)
                .ShowTextNew(e.LevelConfig.Name), this.GetText(26)
                .ShowTextNew(e.LevelConfig.Desc), e.GetRecommendLevel()),
            i = (this.GetArtText(23)
                .SetText(t[0].toString()), this.GetArtText(25)
                .SetText(t[1].toString()), ConfigManager_1.ConfigManager.UiResourceConfig),
            i = (this.SetSpriteByPath(i.GetResourcePath(this.rhC(t[0])), this.GetSprite(22), !1), this
                .SetSpriteByPath(i.GetResourcePath(this.rhC(t[1])), this.GetSprite(24), !1), ModelManager_1
                .ModelManager.FlagChallengeModel.GetTotalLevel(this.LOe)),
            t = this.Pe.GetStrongholdData(this.fhC),
            i = (this.GetItem(31)
                .SetUIActive(!t.IsPass && i < t.StrongholdConfig.RecommendLevel), this.GetText(37)
                .ShowTextNew("Morale_32_Region_NickName_" + t.GetIndex()), this.Pe.GetAreaData(t
                    .StrongholdConfig.AreaId)),
            t = (this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_MoraleRome" + i.Config.UiPos), this.GetSprite(38), !1), e.IsCompleted());
        this.GetItem(29)
            .SetUIActive(!t), this.GetButton(27)
            .RootUIComp.SetUIActive(!t), this.GetButton(28)
            .RootUIComp.SetUIActive(!t), this.GetItem(39)
            .SetUIActive(t)
    }
    rhC(e) {
        switch (ModelManager_1.ModelManager.FlagChallengeModel.GetLevelDiffType(this.LOe, e)) {
            case 0:
                return "SP_MoralePowerGreen";
            case 1:
                return "SP_MoralePowerYellow";
            case 2:
                return "SP_MoralePowerRed"
        }
        return "SP_MoralePowerGreen"
    }
    yhC(e = !0) {
        if (e) {
            this.mhC.clear();
            var t, i, e = this.Pe.GetLevelAreaDataList(this.oMg);
            this.dhC.forEach(e => {
                e.SetUiActive(!1)
            });
            for ([t, i] of e.entries()) {
                var s = i.GetAreaItemPos(),
                    s = this.dhC[s - 1];
                s && (s.Refresh(i, t + 1), s.SetUiActive(!0), this.mhC.set(i.Id, s))
            }
        } else this.mhC.forEach(e => {
            e.RefreshView()
        })
    }
}
exports.FlagChallengeMainView = FlagChallengeMainView;
//# sourceMappingURL=FlagChallengeMainView.js.map
