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
        super(...arguments), this.Pe = void 0, this.tkC = void 0, this.$be = void 0, this.ikC = [], this.ucc = void 0, this.uVd = void 0, this.vke = () => {
            return new PinballLevelInfoStarItem_1.PinballLevelInfoStarItem
        }, this.W2e = () => {
            var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return i.ShowReceivedCallBack = this.utp, i
        }, this.utp = i => !!this.Pe && (this.Pe.RewardReceived ?? !1), this.rkC = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMonsterDetailView(this.Pe.RealLevelId)
        }, this.Qho = () => {
            var i = {
                LevelId: this.Pe.LevelId
            };
            UiManager_1.UiManager.OpenView("PinballFormationView", i)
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
            [20, UE.UITexture]
        ], this.BtnBindInfo = [
            [12, this.rkC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem,
            e = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem,
            t = new PinballLevelInfoScoreItem_1.PinballLevelInfoScoreItem;
        this.ucc = new ButtonItem_1.ButtonItem, this.uVd = new ActivityFunctionalTypeA_1.FunctionalPanelConditionActivate, await Promise.all([i.CreateThenShowByActorAsync(this.GetItem(7).GetOwner()), e.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetButton(13).GetOwner()), this.uVd.CreateThenShowByActorAsync(this.GetItem(17).GetOwner())]), this.ikC.push(i, e, t), this.ucc.SetFunction(this.Qho), this.ucc.SetRedDotVisible(!1)
    }
    OnStart() {
        this.tkC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this.W2e), this.$be = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(14), this.vke, this.GetItem(15).GetOwner())
    }
    TZc(e) {
        var t = this.Pe.LevelScore ?? 0,
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Pinball_Level_Score", t), Array.from(e.keys()).sort((i, e) => i - e)),
            n = [this.GetSprite(5), this.GetSprite(6)];
        for (let i = 0; i < r.length; i++) {
            var o = r[i],
                s = e.get(o);
            this.ikC[i].Refresh({
                CurScore: t,
                ConfigScore: o,
                ConfigDropId: s
            }), 0 !== i && (s = r[i - 1], o = Math.min(1, Math.max(0, (t - s) / (o - s))), n[i - 1].SetFillAmount(o))
        }
    }
    okC(i, e) {
        var t = [];
        for (const n of e) {
            var r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelTargetConfigById(n),
                r = {
                    ConditionId: n,
                    Passed: i.includes(n),
                    ConfigConditionDesc: r.CondDesc,
                    ConfigTargetValue: r.NeedNum
                };
            t.push(r)
        }
        this.$be.RefreshByData(t)
    }
    nkC(i) {
        i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i);
        this.tkC.RefreshByData(i)
    }
    Refresh(i) {
        this.Pe = i;
        var e, t, r, n, o, s, l, a, h = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i.LevelId);
        h && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), h.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), h.Desc), l = this.GetText(2), a = this.GetVerticalLayout(14).RootUIComp, e = this.GetItem(16), t = this.GetItem(3), r = this.GetButton(13), n = this.GetText(18), o = this.GetText(19), s = this.GetTexture(20), l.SetUIActive(i.ShowDesc ?? !1), i.ShowDesc && !StringUtils_1.StringUtils.IsBlank(h.ScoreDesc) && LguiUtil_1.LguiUtil.SetLocalTextNew(l, h.ScoreDesc), a.SetUIActive(i.ShowStar ?? !1), i.ShowStar && void 0 !== i.LevelStarConditionIds && this.okC(i.LevelStarConditionIds, h.StarCond), e.SetUIActive(i.ShowReward ?? !1), i.ShowReward && (l = i.RewardDropId ?? h.FirstClearDropId, this.nkC(l)), t.SetUIActive(i.ShowScore ?? !1), i.ShowScore && this.TZc(h.ScoreLevelReward), i.RewardClearTitle && LguiUtil_1.LguiUtil.SetLocalTextNew(n, i.RewardClearTitle), o.SetUIActive(!1), s.SetUIActive(!1), a = i.LevelLock ?? !1, r.RootUIComp.SetUIActive(!a), this.uVd.SetUiActive(a), this.uVd.SetTextByTextId("Pinball_Level_UnlockInfo", i.LevelLockTexts ?? ""))
    }
}
exports.PinballLevelInfoPanel = PinballLevelInfoPanel;
//# sourceMappingURL=PinballLevelInfoPanel.js.map