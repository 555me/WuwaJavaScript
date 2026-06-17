"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PeriodicityChallengeItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConditionGroupData_1 = require("../../Activity/ConditionGroupData"),
    RoleDevelopItemRoleBadge_1 = require("../../Common/RoleDevelop/RoleDevelopItemRoleBadge"),
    ShipTowerDefine_1 = require("../../ShipTower/ShipTowerDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    AdventureDefine_1 = require("../AdventureDefine"),
    NewSoundDetectRewardItem_1 = require("./NewSoundDetectRewardItem"),
    PeriodicityChallengeItemTopTips_1 = require("./PeriodicityChallengeItemTopTips"),
    WheelTowerInfoPanel_1 = require("./WheelTowerInfoPanel");
class PeriodicityChallengeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Aam = void 0, this.Dam = void 0, this.LAf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Aam = new PeriodicityChallengeTitleItem, e.push(this.Aam.CreateByActorAsync(this.GetItem(0)
                .GetOwner())), this.Dam = new PeriodicityChallengeDetectionItem, e.push(this.Dam
                .CreateByActorAsync(this.GetItem(2)
                    .GetOwner())), this.LAf = new PeriodicityChallengeItemTopTips_1
            .PeriodicityChallengeItemTopTips, e.push(this.LAf.CreateByActorAsync(this.GetItem(3)
                .GetOwner())), await Promise.all(e)
    }
    Refresh(e, i, t) {
        e.Title ? (this.Aam.SetUiActive(!0), this.Aam.RefreshItem(e.Data)) : this.Aam.SetUiActive(!1), e
            .TopTips ? (this.LAf.SetUiActive(!0), this.LAf.Refresh(e.TopTips)) : this.LAf.SetUiActive(!1), this
            .Dam?.SetUiActive(!0), this.Dam?.RefreshItem(e.Data)
    }
}
exports.PeriodicityChallengeItem = PeriodicityChallengeItem;
class PeriodicityChallengeTitleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.E9 = 0, this.T8e = void 0, this.nQp = void 0, this.gjp =
            void 0, this.YVe = () => {
                return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this
        .YVe);
        var e = this.GetItem(9);
        e && (this.nQp = new RoleDevelopItemRoleBadge_1.RoleDevelopItemRoleBadge, this.nQp.CreateByActor(e
            .GetOwner()))
    }
    RefreshItem(e) {
        this.Pe = e, this.E9 = this.Pe.Conf.PeriodicityChallengeType, this.kxt(), this.h4i(), this.jqe(), this
            .sQp()
    }
    sQp() {
        var e, i;
        this.nQp && (e = ModelManager_1.ModelManager.RoleDevelopModel, i = this.Pe?.Conf, e && i ? (i = i.Id,
            i = 0 !== e.DevTargetRoleId && e.GetDevelopRoleDeficitDetectionIdSet()
            .has(i), this.nQp.SetUiActive(i), i && this.nQp.SetRoleHeadIconPath(e
                .GetDevelopRoleIconPath())) : this.nQp.SetUiActive(!1))
    }
    kxt() {
        var e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDetectionTitlePanelConfig(this.Pe.Conf
            .DetectionTitlePanel);
        e ? (this.SetUiActive(!0), this.SetTextureByPath(e.BgTexture, this.GetTexture(0)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), e.TitleText), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                .GetText(5), e.SubTitleText)) : this.SetUiActive(!1)
    }
    h4i() {
        var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetSecondaryGuideDataConf(this.Pe.Conf
            .Secondary);
        if (t.TimeOutDay && this.Bam()) {
            let e = void 0,
                i = 0;
            3 === this.E9 && (e = ModelManager_1.ModelManager.TowerModel.GetSeasonCountDownData(), i =
                    MathUtils_1.MathUtils.LongToNumber(ModelManager_1.ModelManager.TowerModel.TowerEndTime) -
                    TimeUtil_1.TimeUtil.GetServerTime()), 6 === this.E9 && (e = ModelManager_1.ModelManager
                    .ShipTowerModel.GetSeasonCountDownData(), i = ModelManager_1.ModelManager.ShipTowerModel
                    .GetRemainTime()), 7 === this.E9 && (e = ModelManager_1.ModelManager.WeeklyRogueModel
                    .ActivityDataNew.GetCycleCountDownData(), i = ModelManager_1.ModelManager.WeeklyRogueModel
                    .ActivityDataNew.EndShowTime - TimeUtil_1.TimeUtil.GetServerTime()), ModelManager_1
                .ModelManager.AdventureGuideModel.IsWheelTowerType(this.E9) && (e = ModelManager_1.ModelManager
                    .WheelTowerModel.ActivityData.GetCycleCountDownData(), i = ModelManager_1.ModelManager
                    .WheelTowerModel.ActivityData.EndShowTime - TimeUtil_1.TimeUtil.GetServerTime()), e ? (t =
                    i <= t.TimeOutDay * TimeUtil_1.TimeUtil.OneDaySeconds, this.GetItem(2)
                    .SetUIActive(!0), this.GetItem(3)
                    .SetUIActive(t), this.GetText(4)
                    .SetText(e.CountDownText)) : this.GetItem(2)
                .SetUIActive(!1)
        } else this.GetItem(2)
            .SetUIActive(!1)
    }
    jqe() {
        var e = new Array,
            i = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(this.Pe.Conf.ShowRewardMap);
        if (i && !this.fjp(this.gjp, i)) {
            for (const r of (this.gjp = i)
                    .keys()) {
                var t = [{
                    IncId: 0,
                    ItemId: r
                }, i.get(r)];
                e.push({
                    ItemData: t,
                    HaveFinish: !1
                })
            }
            this.T8e.RefreshByData(e, () => {
                this.T8e?.ContentItem && this.T8e?.ScrollToLeft(0)
            })
        }
    }
    fjp(e, i) {
        if (!e || !i) return e === i;
        if (e.size !== i.size) return !1;
        for (var [t, r] of e)
            if (!i.has(t) || i.get(t) !== r) return !1;
        return !0
    }
    Bam() {
        return 3 === this.E9 || 6 === this.E9 || 7 === this.E9 || 8 === this.E9 || 9 === this.E9
    }
}
class PeriodicityChallengeDetectionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.E9 = 0, this.Oam = void 0, this.Gam = void 0, this.Fam =
            void 0, this.KfC = void 0, this.Nam = () => {
                return new TowerItem
            }, this.Vam = () => {
                return new ShipTowerItem
            }, this.kQa = () => {
                if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
                else {
                    if (7 === this.E9) return (e = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData) ?
                        ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() ? void ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "ErrorCode_600064_Text") : e.GetPreGuideQuestFinishState() ? void UiManager_1
                        .UiManager.OpenView("WeeklyRogueActivityView", 0) : void(0 < (e = e
                            .GetUnFinishPreGuideQuestId()) && UiManager_1.UiManager.OpenView(
                            "QuestView", e)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue",
                            5, "点击周常肉鸽追踪 活动数据为空"));
                    if (ModelManager_1.ModelManager.AdventureGuideModel.IsWheelTowerType(this.E9))
                    return ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() ?
                        void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "ErrorCode_600064_Text") : (e = 9 === this.E9, ModelManager_1.ModelManager
                            .WheelTowerModel.SetEndlessMode(e), void UiManager_1.UiManager.OpenView(
                                "WheelTowerModeDetailView"));
                    if (ModelManager_1.ModelManager.AdventureGuideModel.IsTowerType(this.E9))
                    return ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() ?
                        void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "ErrorCode_600064_Text") : void(3 === this.E9 ? UiManager_1.UiManager.OpenView(
                            "TowerVariationView", void 0, e => {
                                e && ModelManager_1.ModelManager.TowerModel.OpenReviewView()
                            }) : (e = AdventureDefine_1.periodicityChallengeTypeToTarget[this.E9],
                            UiManager_1.UiManager.OpenView("TowerNormalView", e, e => {
                                e && ModelManager_1.ModelManager.TowerModel.OpenReviewView()
                            })));
                    if (ModelManager_1.ModelManager.AdventureGuideModel.IsShipTowerType(this.E9)) {
                        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetShipTowerStateListByType(this
                            .E9);
                        if (0 < e.length) return e = e[0], void ModelManager_1.ModelManager.ShipTowerModel
                            .OpenViewMain({
                                StageId: e
                            })
                    }
                    0 === this.Pe.Type ? this.iql() : this.rql()
                }
            }, this.ru_ = () => {
                var i = [];
                for (const s of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(this.Pe.Conf
                        .LockCon)) {
                    var t, r = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(s);
                    let e = -1;
                    if (!StringUtils_1.StringUtils.IsEmpty(r.Description)) {
                        r.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(r.AccessId),
                            e = t.SkipName);
                        const o = {
                            ConditionId: s,
                            ConditionTextId: r.Description,
                            IsFinished: !1,
                            AccessId: r.AccessId,
                            AccessType: e
                        };
                        i.push(o)
                    }
                }
                const o = new ConditionGroupData_1.ConditionGroupData(this.Pe.Conf.LockCon, i);
                UiManager_1.UiManager.OpenView("CommonConditionView", o)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIScrollViewWithScrollbarComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UITexture],
            [20, UE.UIText]
        ], this.BtnBindInfo = [
            [5, this.kQa],
            [17, this.ru_]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Fam = new ShipTowerItem, e.push(this.Fam.CreateByActorAsync(this.GetItem(16)
            .GetOwner())), this.KfC = new WheelTowerInfoPanel_1.WheelTowerInfoPanel, e.push(this.KfC
            .CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.GetItem(4)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.GetSprite(2)
            .SetUIActive(!1), this.Oam = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7), this.Nam),
            this.Gam = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(13), this
                .Vam)
    }
    RefreshItem(e) {
        this.Pe = e, this.E9 = this.Pe.Conf.PeriodicityChallengeType, this.mGe(), this.jam(), this.Ham()
    }
    mGe() {
        var e = this.Pe.Conf,
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.LeftBgTexture);
        this.SetTextureByPath(i, this.GetTexture(19)), this.SetSpriteByPath(e.LeftBgSprite, this.GetSprite(0), !
                1), this.SetSpriteByPath(e.RightBgSprite, this.GetSprite(1), !1), ModelManager_1.ModelManager
            .AdventureGuideModel.IsWeeklyRogueType(this.E9) ? (i = (ModelManager_1.ModelManager.WeeklyRogueModel
                    ?.ActivityData)
                ?.GetCycleConfig()
                ?.CycleName ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i)) : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(3), e.Name)
    }
    jam() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) || !this.Pe
            .IsLock;
        this.GetButton(5)
            .RootUIComp.SetUIActive(e), this.GetItem(6)
            .SetUIActive(!e)
    }
    Ham() {
        var e, i = ModelManager_1.ModelManager.AdventureGuideModel.IsTowerType(this.E9),
            t = ModelManager_1.ModelManager.AdventureGuideModel.IsShipTowerType(this.E9),
            r = ModelManager_1.ModelManager.AdventureGuideModel.IsWeeklyRogueType(this.E9),
            o = ModelManager_1.ModelManager.AdventureGuideModel.IsWheelTowerType(this.E9);
        this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(i), this.GetScrollViewWithScrollbar(13)
            .RootUIComp.SetUIActive(t), this.Fam.SetUiActive(t), this.GetItem(9)
            .SetUIActive(r), this.KfC?.SetUiActive(o), i ? (i = AdventureDefine_1
                .periodicityChallengeTypeToTarget[this.E9], e = ModelManager_1.ModelManager.TowerModel
                .GetDifficultyAllAreaFirstFloor(i), this.Oam.RefreshByData(e), e = ModelManager_1.ModelManager
                .TowerModel.GetMaxDifficulty(), this.GetItem(4)
                .SetUIActive(e === i)) : t ? (e = ModelManager_1.ModelManager.AdventureGuideModel
                .GetShipTowerStateListByType(this.E9), 5 === this.E9 ? this.Fam.SetUiActive(!1) : (i = e.pop(),
                    this.Fam.SetUiActive(!0), this.Fam.Refresh(i ?? 1)), this.Gam?.RefreshByData(e, () => {
                    var i = this.Gam.GetScrollItemList();
                    for (let e = i.length - 1; 0 <= e; e--) i[e].GetRootItem()
                        .SetHierarchyIndex(0);
                    5 === this.E9 && i[i.length - 1].SetNextItemClose()
                }), ModelManager_1.ModelManager.ShipTowerModel.GetCurrentStage()
                ?.BelongToSeason === ShipTowerDefine_1.SHIP_TOWER_ZERO_SEASON ? this.GetItem(4)
                .SetUIActive(5 === this.E9) : this.GetItem(4)
                .SetUIActive(6 === this.E9)) : r ? (t = ModelManager_1.ModelManager.WeeklyRogueModel
                .ActivityData.GetCycleConfig(), i = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData
                .Score, this.GetText(12)
                ?.SetText(i.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20),
                    "PeriodicityChallengeItem_MaxScoreText", t.MaxScore.toString()), this.GetItem(10)
                .SetUIActive(i < t.MaxScore), this.GetItem(11)
                .SetUIActive(i >= t.MaxScore), this.GetItem(4)
                .SetUIActive(!1)) : o && (e = 9 === this.E9, this.KfC?.Refresh(e), r = ModelManager_1
                .ModelManager.WheelTowerModel.ActivityData.IsLevelUnlocked(!0), this.GetItem(4)
                .SetUIActive(!e && !r || e && r))
    }
    iql() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id),
            i = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e.Conf.DungeonId);
        ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(i.MarkId) && (ModelManager_1
            .ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder
            .AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.sxu, [e.Conf
                .DungeonId], this.Pe.Conf.Id))
    }
    rql() {
        var e = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id);
        ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (
            ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1
            .ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n
                .Proto_SilentArea, e.Conf.LevelPlayList, this.Pe.Conf.Id))
    }
}
class TowerItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        var r, e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.AreaName), r = ModelManager_1.ModelManager
            .TowerModel.GetAreaAllStars(e.Difficulty, e.AreaNum), e = ModelManager_1.ModelManager.TowerModel
            .GetAreaStars(e.Difficulty, e.AreaNum), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                "PeriodicityChallenge_ScoreText", e.toString(), r.toString()), this.GetItem(0)
            .SetUIActive(e < r), this.GetItem(1)
            .SetUIActive(r <= e))
    }
}
class ShipTowerItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem]
        ]
    }
    Refresh(e) {
        var i, t, e = ModelManager_1.ModelManager.ShipTowerModel.GetStageDataById(e);
        e && (e.IsEndLess ? this.GetText(0)
            .SetText("∞") : (t = (t = e.OrderIndex) < 10 ? "0" + t : t.toString(), this.GetText(0)
                .SetText(t)), t = e.IsUnLocked(), this.GetItem(1)
            .SetUIActive(!t), i = e.IsPassed(), this.GetItem(2)
            .SetUIActive(!i && t && !e.IsEndLess), t = void 0 !== (i = e.GetStageGradeResIdByScore(e
                .CurrentScore)), (e = this.GetTexture(3))
            ?.SetUIActive(t), t) && (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i),
            this.SetTextureByPath(t, e))
    }
    SetNextItemClose() {
        this.GetItem(4)
            .SetUIActive(!1)
    }
}
//# sourceMappingURL=PeriodicityChallengeItem.js.map
