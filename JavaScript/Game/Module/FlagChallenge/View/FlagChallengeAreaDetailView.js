"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeAreaDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FlagChallengeDefine_1 = require("../FlagChallengeDefine"),
    FlagChallengeAreaPageDotItem_1 = require("./FlagChallengeAreaPageDotItem"),
    FlagChallengeAreaStrongholdContainer_1 = require("./FlagChallengeAreaStrongholdContainer"),
    FlagChallengeAreaStrongholdPanel_1 = require("./FlagChallengeAreaStrongholdPanel"),
    FlagChallengeLevelInfoItem_1 = require("./FlagChallengeLevelInfoItem"),
    strongholdItemList = [3, 4, 5, 6, 7],
    bgColor = {
        [1]: "#040811",
        2: "#090709",
        3: "#0A0510",
        4: "#0A0510"
    },
    centerBgColor = {
        [1]: "#6AD6ED",
        2: "#E2B083",
        3: "#FF83E9",
        4: "#FF83E9"
    },
    gridColor = {
        [1]: "#DAE6FE",
        2: "#FEF9DA",
        3: "#FEDAF9",
        4: "#FEDAF9"
    },
    frameBgStretch = {
        [1]: {
            Left: -38,
            Top: -16
        },
        2: {
            Left: -14,
            Top: -8
        },
        3: {
            Left: -14,
            Top: -26
        },
        4: {
            Left: -50,
            Top: -90
        },
        5: {
            Left: -57,
            Top: -43
        }
    };
class FlagChallengeAreaDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.LOe = void 0, this.yq = void 0,
            this.L9e = void 0, this.HaC = void 0, this.Pe = void 0, this.zOl = void 0, this.jaC = void 0, this
            .$aC = void 0, this.WaC = void 0, this.bmC = new Map, this.mwn = void 0, this.$pt = void 0, this
            .wmC = () => new FlagChallengeAreaPageDotItem_1.FlagChallengeAreaPageDotItem, this.lPe = () => {
                this.CloseMe()
            }, this._ti = () => {
                var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaDetailViewHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.KaC = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeBuffView(this.LOe)
            }, this.QaC = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeTaskView(this.LOe)
            }, this.PmC = () => {
                var e = this.zOl,
                    t = e.length,
                    i = e.findIndex(e => e.Id === this.L9e),
                    e = e[(i - 1 + t) % t].Id;
                this.dIC(e)
            }, this.UmC = () => {
                var e = this.zOl,
                    t = e.length,
                    i = e.findIndex(e => e.Id === this.L9e),
                    e = e[(i + 1) % t].Id;
                this.dIC(e)
            }, this.XaC = e => {
                this.YaC(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UITexture],
            [15, UE.UITexture],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIButtonComponent],
            [19, UE.UIHorizontalLayout],
            [20, UE.UIItem],
            [21, UE.UISprite],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIText],
            [26, UE.UIItem],
            [27, UE.UIItem]
        ], this.BtnBindInfo = [
            [11, this.KaC],
            [12, this.QaC],
            [17, this.PmC],
            [18, this.UmC]
        ]
    }
    async OnBeforeStartAsync() {
        this.JaC(), this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.jaC = new FlagChallengeLevelInfoItem_1.FlagChallengeLevelInfoItem(this.LOe),
            await this.jaC.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner()), this.$aC = new FlagChallengeAreaStrongholdPanel_1
            .FlagChallengeAreaStrongholdPanel(this.LOe), await this.$aC.CreateThenShowByActorAsync(this.GetItem(
                    2)
                .GetOwner()), this.ksd(), await this.xmC(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(
                this.GetItem(0)), this.lqe.SetCloseCallBack(this.lPe);
        ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaDetailViewHelpId() ? (this.lqe
            .SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this._ti)) : this.lqe.SetHelpBtnActive(!1);
        var e = void 0 !== UiManager_1.UiManager.GetViewByName("FlagChallengeSettleView");
        ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon && e && this
            .UiBehaviourHomeBtn?.AddExtraCallback(() => {
                ControllerHolder_1.ControllerHolder.FlagChallengeBattleController.OpenSettleView()
            })
    }
    OnStart() {
        var e = this.Pe.GetLevelData(this.yq)
            .GetUiStyle(),
            e = (this.GetTexture(9)
                .SetColor(UE.Color.FromHex(gridColor[e])), this.GetTexture(8)
                .SetColor(UE.Color.FromHex(centerBgColor[e])), this.GetTexture(14)
                .SetColor(UE.Color.FromHex(bgColor[e])), FlagChallengeDefine_1.flagChallengeStyleRes[e]);
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e
                .LevelSetOffLight), this.GetTexture(15)), this.SetTextureByPath(ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(e.MaskBg), this.GetTexture(1)), this.AmC(this.HaC), this.jaC
            .RefreshView(), this.Yqf(), RedDotController_1.RedDotController.BindRedDot(
                "RedDotFlagChallengeActivityReward", this.GetItem(26), void 0, this.LOe), RedDotController_1
            .RedDotController.BindRedDot("RedDotFlagChallengeActivityBuffNewlyUnlocked", this.GetItem(27),
                void 0, this.LOe)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotFlagChallengeActivityReward", this.GetItem(26),
            this.LOe), RedDotController_1.RedDotController.UnBindGivenUi(
            "RedDotFlagChallengeActivityBuffNewlyUnlocked", this.GetItem(27), this.LOe)
    }
    JaC() {
        this.LOe = this.OpenParam.ActivityId, this.yq = this.OpenParam.LevelId, this.L9e = this.OpenParam
            .AreaId, this.Pe = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe),
            this.zOl = this.Pe.GetLevelAreaDataList(this.yq), this.HaC = this.OpenParam.StrongholdId
    }
    async xmC() {
        1 < this.zOl.length ? await this.dIC(this.L9e) : await this.DmC(this.L9e)
    }
    ksd() {
        this.zOl.length <= 1 ? this.GetItem(16)
            .SetUIActive(!1) : (this.GetItem(16)
                .SetUIActive(!0), this.mwn = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(19),
                    this.wmC))
    }
    Yqf() {
        this.GetText(25)
            ?.SetText(this.Pe.GetTaskProgressText())
    }
    YaC(e) {
        this.$aC.SetUiActive(!0), this.$aC.RefreshView(e);
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetStrongholdData(e),
            t = ModelManager_1.ModelManager.FlagChallengeModel.GetTotalLevel(this.LOe);
        this.GetItem(13)
            .SetUIActive(!e.IsPass && t < e.StrongholdConfig.RecommendLevel), this.$pt
            .StopCurrentSequenceByName("Switch", !1, !0), this.$pt.PlayOrReplaySequenceByName("Switch")
    }
    AmC(e) {
        e ? this.WaC.SetItemSelect(e) : this.$aC.SetUiActive(!1), this.HaC = e
    }
    async DmC(e) {
        this.L9e = e;
        const i = this.Pe.GetAreaData(this.L9e)
            .Config.UiPos;
        let t = this.bmC.get(e);
        t || (await (t = new FlagChallengeAreaStrongholdContainer_1.FlagChallengeAreaStrongholdContainer(this
                .LOe, this.yq, this.L9e))
            .CreateThenShowByResourceIdAsync("UiItem_MapDetail", this.GetItem(strongholdItemList[i - 1])), t
            .SetItemSelectChangeCallback(this.XaC), this.bmC.set(e, t)), strongholdItemList.forEach((e,
            t) => {
                this.GetItem(e)
                    .SetUIActive(t === i - 1)
            }), this.WaC = t, this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath("T_MoraleLevel" + i), this.GetTexture(8));
        var e = this.GetTexture(9),
            h = frameBgStretch[i],
            h = (h ? (e.SetStretchLeft(h.Left), e.SetStretchTop(h.Top)) : (e.SetStretchLeft(0), e.SetStretchTop(
                    0)), e.SetStretchRight(0), e.SetStretchBottom(0), ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(1 === i ? "T_GridLine1" : "T_GridLine0"));
        this.SetTextureByPath(h, e);
        h = this.Pe.GetLevelData(this.yq)
            .GetUiStyle();
        this.GetItem(22)
            .SetUIActive(1 === h), this.GetItem(23)
            .SetUIActive(2 === h), this.GetItem(24)
            .SetUIActive(3 === h || 4 === h)
    }
    QRo(t) {
        if (this.mwn) {
            const i = [];
            this.zOl.forEach(e => {
                i.push({
                    IsHighlight: e.Id === t
                })
            }), this.mwn.RefreshByData(i)
        }
    }
    async dIC(e) {
        var t = this.Pe.GetAreaData(e),
            i = ModelManager_1.ModelManager.FlagChallengeModel.GetAreaRecommendStrongholdId(this.LOe, e);
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_MoraleRome" + t
                .Config.UiPos), this.GetSprite(21), !1), await this.DmC(e), this.AmC(i), this.QRo(e), this.$pt
            .StopCurrentSequenceByName("SwitchZ", !1), this.$pt.PlayOrReplaySequenceByName("SwitchZ")
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return "Boss" === e[0] && (e = this.WaC?.GetBossStrongholdItem()
            ?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.FlagChallengeAreaDetailView = FlagChallengeAreaDetailView;
//# sourceMappingURL=FlagChallengeAreaDetailView.js.map
