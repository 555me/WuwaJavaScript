"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLevelInfoPanel = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    ActivityFunctionalTypeA_1 = require("../../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    PinballLevelInfoScoreItem_1 = require("./PinballLevelInfoScoreItem"),
    PinballLevelInfoStarItem_1 = require("./PinballLevelInfoStarItem");
class PinballLevelInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.SNC = void 0, this.$be = void 0, this.MNC = [], this.ucc =
            void 0, this.uVd = void 0, this.vke = () => {
                return new PinballLevelInfoStarItem_1.PinballLevelInfoStarItem
            }, this.W2e = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = this.nmp, e
            }, this.nmp = e => !!this.Pe && (this.Pe.RewardReceived ?? !1), this.ENC = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMonsterDetailView(this
                    .Pe.RealLevelId)
            }, this.Qho = () => {
                var e = {
                    LevelId: this.Pe.LevelId
                };
                UiManager_1.UiManager.OpenView("PinballFormationView", e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [16, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIVerticalLayout],
            [15, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIText],
            [20, UE.UITexture],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.ENC]
        ]
    }
    async OnBeforeStartAsync() {
        var e = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem,
            i = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem,
            t = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem;
        this.ucc = new ButtonItem_1.ButtonItem, this.uVd = new ActivityFunctionalTypeA_1
            .FunctionalPanelConditionActivate, await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), i.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetButton(13)
                .GetOwner()), this.uVd.CreateThenShowByActorAsync(this.GetItem(17)
                .GetOwner())]), this.MNC.push(e, i, t), this.ucc.SetFunction(this.Qho), this.ucc
            .SetRedDotVisible(!1)
    }
    OnStart() {
        this.SNC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this
            .W2e), this.$be = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(14), this.vke, this
            .GetItem(15)
            .GetOwner())
    }
    TZc(i) {
        var t = this.Pe.LevelScore ?? 0,
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Pinball_Level_Score", t), Array.from(i
                    .keys())
                .sort((e, i) => e - i)),
            n = [this.GetSprite(5), this.GetSprite(6)];
        for (let e = 0; e < r.length; e++) {
            var s = r[e],
                o = i.get(s);
            this.MNC[e].Refresh({
                CurScore: t,
                ConfigScore: s,
                ConfigDropId: o
            }), 0 !== e && (o = r[e - 1], s = Math.min(1, Math.max(0, (t - o) / (s - o))), n[e - 1]
                .SetFillAmount(s))
        }
    }
    INC(e, i) {
        var t = [];
        for (const n of i) {
            var r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelTargetConfigById(n),
                r = {
                    ConditionId: n,
                    Passed: e.includes(n),
                    ConfigConditionDesc: r.CondDesc,
                    ConfigTargetValue: r.NeedNum
                };
            t.push(r)
        }
        this.$be.RefreshByData(t)
    }
    TNC(e) {
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e);
        this.SNC.RefreshByData(e)
    }
    Refresh(e) {
        this.Pe = e;
        var i, t, r, n, s, o, a, l, h = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e
            .LevelId);
        h && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), h.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(1), h.Desc), a = this.GetText(2), l = this.GetVerticalLayout(14)
            .RootUIComp, i = this.GetItem(16), t = this.GetItem(3), r = this.GetButton(13), n = this
            .GetText(18), s = this.GetText(19), o = this.GetTexture(20), a.SetUIActive(e.ShowDesc ?? !1), e
            .ShowDesc && !StringUtils_1.StringUtils.IsBlank(h.ScoreDesc) && LguiUtil_1.LguiUtil
            .SetLocalTextNew(a, h.ScoreDesc), l.SetUIActive(e.ShowStar ?? !1), e.ShowStar && void 0 !== e
            .LevelStarConditionIds && this.INC(e.LevelStarConditionIds, h.StarCond), i.SetUIActive(e
                .ShowReward ?? !1), e.ShowReward && (a = e.RewardDropId ?? h.FirstClearDropId, this.TNC(a)),
            t.SetUIActive(e.ShowScore ?? !1), e.ShowScore && this.TZc(h.ScoreLevelReward), e
            .RewardClearTitle && LguiUtil_1.LguiUtil.SetLocalTextNew(n, e.RewardClearTitle), s.SetUIActive(!
                1), o.SetUIActive(!1), l = e.LevelLock ?? !1, r.RootUIComp.SetUIActive(!l), this.uVd
            .SetUiActive(l), this.uVd.SetTextByText(e.LevelLockTexts ?? ""))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        let i = void 0;
        switch (e[0]) {
            case "BtnGo":
                i = this.GetButton(13)
                    .RootUIComp;
                break;
            case "BtnDetail":
                i = this.GetButton(12)
                    .RootUIComp;
                break;
            case "Reward":
                i = this.GetScrollViewWithScrollbar(10)
                    .RootUIComp;
                break;
            case "Scroll":
                i = this.GetItem(21);
                break;
            case "RewardProgress":
                i = this.GetItem(3)
        }
        return i ? [i, i] : void 0
    }
}
exports.PinballLevelInfoPanel = PinballLevelInfoPanel;
//# sourceMappingURL=PinballLevelInfoPanel.js.map
