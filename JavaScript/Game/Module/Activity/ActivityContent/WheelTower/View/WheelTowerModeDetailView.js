"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerModeDetailView = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerBossHandBookButtonItem_1 = require("../Component/HandBook/WheelTowerBossHandBookButtonItem"),
    WheelTowerNewTeamItem_1 = require("../Component/RoundSelect/WheelTowerNewTeamItem"),
    WheelTowerSmallBossItem_1 = require("../Component/RoundSelect/WheelTowerSmallBossItem"),
    WheelTowerTitleItem_1 = require("../Component/WheelTowerTitleItem"),
    NORMAL_MODE_TEAM_MAX_NUM = 3;
class WheelTowerModeDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.BossScrollView = void 0, this.TeamScrollView = void 0, this
            .wH1 = void 0, this.BossHandBookButtonItem = void 0, this.gXg = (e, t) => {
                this.BossScrollView?.SelectGridProxy(e)
            }, this.CXg = e => {
                this.PlayOrReplaySequence("Switch"), this.rLn(e)
            }, this.AMo = () => {
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && !UiManager_1.UiManager
                    .IsViewHide("WheelTowerMainView") ? UiManager_1.UiManager.CloseAndOpenView(this.Info.Name,
                        "WheelTowerMainView") : this.CloseMe()
            }, this.yjt = () => {
                0 === ModelManager_1.ModelManager.WheelTowerModel.GetTotalScore() ? ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_NoRecord") :
                    UiManager_1.UiManager.OpenView("WheelTowerRecordView")
            }, this.pXg = () => {
                UiManager_1.UiManager.OpenView("WheelTowerScoreLevelRuleView")
            }, this.vXg = () => {
                var e;
                ModelManager_1.ModelManager.WheelTowerModel.HasChallengeAnyRound() && ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(409))
                    .FunctionMap.set(2, () => {
                        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord();
                        ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
                            .RequestResetLevelRecord(e.gG_)
                            .then(() => {
                                this.uof()
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.xMo = () => {
                var e = ModelManager_1.ModelManager.WheelTowerModel;
                e.IsRoundChallenged(e.SelectedRound) ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(458))
                        .FunctionMap.set(2, () => {
                            UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                    UiManager_1.UiManager.OpenView("WheelTowerPrepareView")
            }, this.oof = () => {
                var e = new WheelTowerSmallBossItem_1.WheelTowerSmallBossItem;
                return e.IsSmall = !0, e.SetClickCallback(this.gXg), e
            }, this.Grf = () => {
                var e = new WheelTowerNewTeamItem_1.WheelTowerNewTeamItem;
                return e.OnToggleCallback = this.CXg, e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIScrollViewWithScrollbarComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIButtonComponent],
            [16, UE.UIItem],
            [17, UE.UITexture],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UITexture],
            [22, UE.UITexture],
            [23, UE.UIButtonComponent],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UISprite],
            [27, UE.UISprite],
            [28, UE.UITexture]
        ], this.BtnBindInfo = [
            [10, this.yjt],
            [5, this.pXg],
            [15, this.vXg]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.BossScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(9), this.oof), this.TeamScrollView = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this.Grf);
        var e = [],
            t = new WheelTowerTitleItem_1.WheelTowerTitleItem,
            i = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            t = (e.push(t.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner(), i)), this.wH1 = new ButtonItem_1.ButtonItem, this.wH1.SetFunction(this.xMo), e
                .push(this.wH1.CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner())), this.yXg()),
            t = (e.push(this.TeamScrollView.RefreshByDataAsync(t, !0)), this.BossHandBookButtonItem =
                new WheelTowerBossHandBookButtonItem_1.WheelTowerBossHandBookButtonItem, e.push(this
                    .BossHandBookButtonItem.CreateThenShowByActorAsync(this.GetButton(23)
                        .RootUIComp.GetOwner())), await Promise.all(e), this._rm(), this.GetItem(24)
                ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetItem(25)
                ?.SetUIActive(!ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetSprite(7)),
            e = (t?.SetChangeColor(i, t.changeColor), this.GetSprite(26)
                ?.SetUIActive(i), this.GetSprite(27)
                ?.SetUIActive(!i), this.GetTexture(28));
        e?.SetChangeColor(i, e.changeColor), ModelManager_1.ModelManager.WheelTowerModel.ActivityData
            .ReadRedDot()
    }
    OnBeforeShow() {
        this.BossHandBookButtonItem?.RefreshRedDot(), this.uof(), ModelManager_1.ModelManager.WheelTowerModel
            .EndlessMode && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                "WheelTowerModeDetailEndless")
    }
    yXg() {
        var e = [...ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord()
            .Qif
        ];
        if (ModelManager_1.ModelManager.WheelTowerModel.EndlessMode) e.push(void 0);
        else
            for (; e.length < NORMAL_MODE_TEAM_MAX_NUM;) e.push(void 0);
        return e
    }
    uof() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetMaxChallengeRound(),
            t = this.OpenParam;
        let i = e;
        void 0 !== t && (i = MathUtils_1.MathUtils.Clamp(t, 0, e)), this.rLn(i)
    }
    rLn(t, e = !0) {
        var i, r;
        !e && t === ModelManager_1.ModelManager.WheelTowerModel.SelectedRound || ((r = ModelManager_1
                .ModelManager.WheelTowerModel)
            .UpdateSelectRound(t, e), e = this.yXg(), this.TeamScrollView?.SelectGridProxy(-1), this
            .TeamScrollView?.RefreshByData(e, () => {
                this.TeamScrollView?.SelectGridProxy(t);
                var e = this.TeamScrollView.GetItemByIndex(t);
                this.TeamScrollView?.LateScrollTo(e)
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelTower_RoundSelect_ScoreTitle",
                t + 1), e = r.GetRoundTotalScore(t), this.GetText(4)
            ?.SetText(e.toString()), i = r.GetTotalScoreLevel(e), [i, r] = (this.qSC(i), r.GetScoreRange(
            e)), this.GetText(6)
            ?.SetText(r.toString()), e = (e - i) / (r - i), this.GetSprite(7)
            ?.SetFillAmount(e), this.cof(t), this.ZGe(t))
    }
    qSC(e) {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(e),
            t = (this.SetTextureByPath(t.Icon, this.GetTexture(2)), this.GetTexture(17)
                ?.SetColor(UE.Color.FromHex(t.GridColor)), this.GetTexture(18)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(19)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(20)
                ?.SetColor(UE.Color.FromHex(t.BgColor)), this.GetTexture(21)
                ?.SetColor(UE.Color.FromHex(t.BgLightColor)), 7 === e);
        this.GetTexture(21)
            ?.SetUIActive(!t), this.GetTexture(22)
            ?.SetUIActive(t)
    }
    cof(e) {
        const t = ModelManager_1.ModelManager.WheelTowerModel.GetRoundBossInfo(e);
        var i, [r, o] = ModelManager_1.ModelManager.WheelTowerModel.GetBossProgress(e);
        ModelManager_1.ModelManager.WheelTowerModel.EndlessMode ? (i = ModelManager_1.ModelManager
            .WheelTowerModel.GetBossInfoByRound(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8),
                "WheelTower_Endless_CurProgress", i.UJ_, r, o)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(8), "WheelTower_BossProgress_Normal", r, o);
        const s = ModelManager_1.ModelManager.WheelTowerModel.GetPrevRoundBossInfo(e),
            a = [];
        t.forEach((e, t) => {
            t = s[t];
            a.push({
                BossInfo: e,
                StartPercent: t.HpPercentage
            })
        });
        let n = t.findIndex(e => 0 < e.HpPercentage);
        n < 0 && (n = t.length - 1), this.BossScrollView?.SelectGridProxy(-1), this.BossScrollView
            ?.RefreshByData(a, () => {
                this.BossScrollView?.SelectGridProxy(n), this.BossHandBookButtonItem?.SetJumpInfo(t[n]
                    .WaveConfigId, ModelManager_1.ModelManager.WheelTowerModel.SelectedRound,
                    ModelManager_1.ModelManager.WheelTowerModel.EndlessMode)
            })
    }
    ZGe(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.HasChallengeAnyRound(),
            t = (this.GetButton(15)
                ?.RootUIComp.SetUIActive(t), ModelManager_1.ModelManager.WheelTowerModel.IsRoundChallenged(e)),
            e = (this.wH1?.SetLocalTextNew(t ? "WheelTower_RoundSelect_Retry" : "WheelTower_RoundSelect_Start"),
                ModelManager_1.ModelManager.WheelTowerModel.IsTeamRoundCanChallenge(e));
        this.wH1?.SetEnableClick(e), this.GetItem(13)
            ?.SetUIActive(t)
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() &&
                await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest()
        })
    }
}
exports.WheelTowerModeDetailView = WheelTowerModeDetailView;
//# sourceMappingURL=WheelTowerModeDetailView.js.map
