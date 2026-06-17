"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerPrepareView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RoleDefine_1 = require("../../../../RoleUi/RoleDefine"),
    FormationRoleSkillBranchPopView_1 = require("../../../../RoleUi/RoleSkill/FormationRoleSkillBranchPopView"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerBossAttrItem_1 = require("../Component/HandBook/WheelTowerBossAttrItem"),
    WheelTowerBossHandBookButtonItem_1 = require("../Component/HandBook/WheelTowerBossHandBookButtonItem"),
    WheelTowerBossBuffSmallItem_1 = require("../Component/RoundSelect/WheelTowerBossBuffSmallItem"),
    WheelTowerSmallBossItem_1 = require("../Component/RoundSelect/WheelTowerSmallBossItem"),
    WheelTowerTeamFeatureItem_1 = require("../Component/RoundSelect/WheelTowerTeamFeatureItem"),
    WheelTowerTeamInfoPanel_1 = require("../Component/RoundSelect/WheelTowerTeamInfoPanel"),
    WheelTowerTitleItem_1 = require("../Component/WheelTowerTitleItem"),
    NORMAL_TEAM_BG_LIGHT_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/LevelMode/Normal/T_LevelModeNormalTeamBgLight.T_LevelModeNormalTeamBgLight",
    ENDLESS_TEAM_BG_LIGHT_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity32/MowingTower/LevelMode/Endless/T_LevelModeEndlessTeamBgLight.T_LevelModeEndlessTeamBgLight",
    TEXT_SCORE_MULTI_DESC = "NewTower_Scorept";
class WheelTowerPrepareView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.ozg = void 0, this.nV_ = void 0, this.BossScrollView =
            void 0, this.BossHandBookButtonItem = void 0, this.BossBuffLayout = void 0, this.TeamFeatureLayout =
            void 0, this.AMo = () => {
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && !UiManager_1.UiManager
                    .IsViewHide("WheelTowerModeDetailView") ? UiManager_1.UiManager.CloseAndOpenView(this.Info
                        .Name, "WheelTowerModeDetailView") : this.CloseMe()
            }, this.tPu = () => {
                var e = ModelManager_1.ModelManager.WheelTowerModel;
                e.CheckSelectedRoleEnergyEnough() ? e.CheckBuffIsSelected() ? e.CheckSelectedIsConflict() ? ((
                            e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(420))
                        .FunctionMap.set(2, () => {
                            this.U0f()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                    this.U0f() : ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(408)) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("WheelBattleTips_NoFatiguevalue")
            }, this.gXg = (e, t) => {
                this.BossScrollView?.SelectGridProxy(e), this.MXg(t);
                e = ModelManager_1.ModelManager.WheelTowerModel;
                this.BossHandBookButtonItem?.SetJumpInfo(t, e.SelectedRound, e.EndlessMode)
            }, this.HOf = () => {
                UiManager_1.UiManager.OpenView("WheelTowerTeamSelectView", void 0, (e, t) => {
                    e && this.AddChildViewById(t)
                })
            }, this.$Ge = e => {
                "WheelTowerTeamSelectView" !== e && "WheelTowerRecommendView" !== e &&
                    "RoleSkillBranchPopView" !== e || this.lof()
            }, this.oof = () => {
                var e = new WheelTowerSmallBossItem_1.WheelTowerSmallBossItem;
                return e.SetClickCallback(this.gXg), e
            }, this.YxC = () => {
                var e = this.zxC();
                UiManager_1.UiManager.OpenView("RoleSkillBranchPopView", e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UILayoutBase],
            [11, UE.UIVerticalLayout],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UITexture],
            [16, UE.UITexture],
            [17, UE.UITexture],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIText],
            [24, UE.UITexture],
            [25, UE.UITexture],
            [23, UE.UIButtonComponent],
            [26, UE.UISprite],
            [29, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIText]
        ], this.BtnBindInfo = [
            [13, this.tPu],
            [23, this.YxC]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    async OnBeforeStartAsync() {
        this.NjC();
        var e = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
                    this.AMo), this.BossScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                    .GetScrollViewWithScrollbar(8), this.oof), this.BossScrollView.BindLateUpdate(e => {
                    TimerSystem_1.GameplayTimerSystem.Next(() => {
                        this.GetItem(29) && this.GetItem(29)
                            .SetWidth(this.BossScrollView.ContentItem.Width)
                    }), this.BossScrollView?.UnBindLateUpdate()
                }), this.BossBuffLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(10), () =>
                    new WheelTowerBossBuffSmallItem_1.WheelTowerBossBuffSmallItem), this.TeamFeatureLayout =
                new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), () =>
                    new WheelTowerTeamFeatureItem_1.WheelTowerTeamFeatureItem), []),
            i = new WheelTowerTitleItem_1.WheelTowerTitleItem,
            i = (t.push(i.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner(), e)), this.ozg = new WheelTowerBossAttrItem_1.WheelTowerBossAttrItem, t.push(
                    this.ozg.CreateThenShowByActorAsync(this.GetItem(9)
                        .GetOwner())), this.nV_ = new WheelTowerTeamInfoPanel_1.WheelTowerTeamInfoPanel, this
                .nV_.ClickCallback = this.HOf, t.push(this.nV_.CreateThenShowByActorAsync(this.GetItem(12)
                    .GetOwner())), this.BossHandBookButtonItem = new WheelTowerBossHandBookButtonItem_1
                .WheelTowerBossHandBookButtonItem, t.push(this.BossHandBookButtonItem
                    .CreateThenShowByActorAsync(this.GetButton(14)
                        .RootUIComp.GetOwner())), ModelManager_1.ModelManager.WheelTowerModel.SelectedRound),
            r = ModelManager_1.ModelManager.WheelTowerModel.GetRoundBossInfo(i);
        const o = ModelManager_1.ModelManager.WheelTowerModel.GetPrevRoundBossInfo(i),
            a = [];
        r.forEach((e, t) => {
                t = o[t];
                a.push({
                    BossInfo: e,
                    StartPercent: t.HpPercentage
                })
            }), t.push(this.BossScrollView.RefreshByDataAsync(a, !0)), await Promise.all(t), this._rm(), this
            .GetItem(20)
            ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetItem(21)
            ?.SetUIActive(!ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetTexture(24)
            ?.SetChangeColor(e, this.GetTexture(24)
                ?.changeColor);
        i = e ? ENDLESS_TEAM_BG_LIGHT_PATH : NORMAL_TEAM_BG_LIGHT_PATH;
        this.SetTextureByPath(i, this.GetTexture(25)), this.GetSprite(26)
            ?.SetChangeColor(e, this.GetSprite(26)
                ?.changeColor)
    }
    NjC() {
        ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("WheelTower");
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo;
        for (const i of ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList) {
            var t = e.SkillBranchMap.get(i) ?? 0;
            ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(i, t, "WheelTower")
        }
    }
    OnBeforeShow() {
        this.BossHandBookButtonItem?.RefreshRedDot(), this.Og(), ActivityControllerHolder_1
            .ActivityControllerHolder.WheelTowerController.TryOpenOverridePopupView(() => {
                var e = ModelManager_1.ModelManager.WheelTowerModel;
                e.UpdateSelectRound(e.SelectedRound, !0), this.Og()
            })
    }
    Og() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            t = e.GetTotalScore(),
            t = (this.GetText(4)
                ?.SetText(t.toString()), e.GetTotalScoreLevel(t)),
            t = (this.qSC(t), e.SelectedRound),
            i = e.GetRoundScore(t),
            i = (this.GetText(5)
                ?.SetText(i.toString()), ModelManager_1.ModelManager.WheelTowerModel.EndlessMode),
            e = (this.GetText(6)
                ?.SetUIActive(i), e.GetRoundBossRound(t)),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "WheelTower_Endless_CurProgress", e), i ?
                "WheelTower_BossListTitle_Endless" : "WheelTower_BossListTitle_Normal");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t), this.lof(), this.cof()
    }
    qSC(e) {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(e),
            e = (this.SetTextureByPath(t.Icon, this.GetTexture(3)), this.GetTexture(15)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(16)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(17)
                ?.SetColor(UE.Color.FromHex(t.BgColor)), this.GetTexture(18)
                ?.SetColor(UE.Color.FromHex(t.BgLightColor)), 7 === e);
        this.GetTexture(18)
            ?.SetUIActive(!e), this.GetTexture(19)
            ?.SetUIActive(e), this.GetText(4)
            ?.SetColor(UE.Color.FromHex(t.TextColor))
    }
    lof() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList;
        const r = [];
        for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) r.push(
            new RoleDefine_1.RoleDataWithBranch(0, 0));
        e.forEach((e, t) => {
            var i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(e);
            r[t] = new RoleDefine_1.RoleDataWithBranch(e, i)
        }), this.nV_?.RefreshRoleList(r), this.nV_?.RefreshBuff(ModelManager_1.ModelManager.WheelTowerModel
            .SelectedBuff), this.JxC();
        var t = ModelManager_1.ModelManager.WheelTowerModel.CheckSelectTeamIsFull(),
            i = ModelManager_1.ModelManager.WheelTowerModel.CheckSelectedIsConflict(),
            t = (this.GetButton(13)
                ?.SetSelfInteractive(t && !i), ModelManager_1.ModelManager.WheelTowerModel.GetRoleCost(e[0]));
        this.GetText(22)
            ?.SetText(t.toString())
    }
    cof() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound;
        const t = ModelManager_1.ModelManager.WheelTowerModel.GetRoundBossInfo(e),
            i = ModelManager_1.ModelManager.WheelTowerModel.GetPrevRoundBossInfo(e),
            r = [];
        t.forEach((e, t) => {
            t = i[t];
            r.push({
                BossInfo: e,
                StartPercent: t.HpPercentage
            })
        });
        let o = t.findIndex(e => 0 < e.HpPercentage);
        o < 0 && (o = t.length - 1), this.BossScrollView?.SelectGridProxy(-1), this.BossScrollView
            ?.RefreshByData(r, () => {
                this.gXg(o, t[o].WaveConfigId)
            })
    }
    MXg(e) {
        ModelManager_1.ModelManager.WheelTowerModel.SelectedBossId = e;
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(e),
            t = (this.SetTextureShowUntilLoaded(e.MonsterPortrait, this.GetTexture(1)), {
                AttrName: e.Name,
                AttrLevel: e.MonsterLevel,
                ElementId: e.ElementId,
                TagIdList: e.TagIdList
            });
        this.ozg.Refresh(t), this.BossBuffLayout?.RefreshByData(e.ShowBuffIds), this.TeamFeatureLayout
            ?.RefreshByData(e.RecommendTeamFeature), this.Ssv()
    }
    U0f() {
        ModelManager_1.ModelManager.RoleModel.ClearGamePlayRoleEdit("WheeTowerLoading");
        for (const t of ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList) {
            var e = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(t);
            ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(t, e, "WheeTowerLoading")
        }
        ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestSelectedRoundChallenge()
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() &&
                await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest()
        })
    }
    zxC() {
        var e = new FormationRoleSkillBranchPopView_1.RoleSkillBranchPopViewParams;
        return e.Load([ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList]), e
    }
    ZxC() {
        return ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList.some(e => -1 < ModelManager_1
            .ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(e))
    }
    JxC() {
        this.GetButton(23)
            .RootUIComp.SetUIActive(this.ZxC())
    }
    Ssv() {
        var e, t = ModelManager_1.ModelManager.WheelTowerModel.SelectedBossId;
        !(t <= 0) && (t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(t)) ? (e = 0 < (t = t
                .DamegaRateShow), this.GetItem(27)
            ?.SetUIActive(e), e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(28), TEXT_SCORE_MULTI_DESC,
                t)) : this.GetItem(27)
            ?.SetUIActive(!1)
    }
}
exports.WheelTowerPrepareView = WheelTowerPrepareView;
//# sourceMappingURL=WheelTowerPrepareView.js.map
