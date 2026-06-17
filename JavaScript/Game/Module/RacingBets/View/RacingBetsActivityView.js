"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsActivityView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityDescriptionTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Content/ActivityDescriptionTypeA"),
    ActivityRewardList_1 = require("../../Activity/ActivityContent/UniversalComponents/Content/ActivityRewardList"),
    ActivityButtonItem_1 = require("../../Activity/ActivityContent/UniversalComponents/Functional/ActivityButtonItem"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Title/ActivityTitleTypeA"),
    ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RacingBetsActivityView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.GDC = void 0, this.gLt = void 0, this.nnl = void 0, this.snl = void 0, this
            .anl = void 0, this.Vxc = void 0, this.Myc = void 0, this.iop = void 0, this.rop = !1, this.BNe =
        () => {
                this.anl.FunctionButton.SetRedDotVisible(this.GDC.RedPointShowState)
            }, this.FDC = () => {}, this.DFe = () => {
                this.GDC.GetIfFirstOpen() && ControllerHolder_1.ControllerHolder.ActivityController
                    .RequestReadActivity(this.GDC);
                this.GDC.GetPreGuideQuestFinishState() || UiManager_1.UiManager.OpenView("QuestView", this.GDC
                    .GetUnFinishPreGuideQuestId());
                var t = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
                InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(t.GetSeasonConfig()
                        .DungeonInstanceId, [ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId()], t
                        .GetSeasonConfig()
                        .DungeonEntranceId, 0), ModelManager_1.ModelManager.RacingBetsModel
                    .SetIsFromActivityOpenDungeon()
            }, this.jxc = () => {
                var t = this.GDC?.GetGroupRewardData(1),
                    i = this.GDC?.GetGroupRewardData(3);
                UiManager_1.UiManager.OpenView("RacingBetsActivityRewardView", [t, i])
            }, this.Hxc = () => {
                var t = this.GDC?.GetGroupRewardData(2);
                UiManager_1.UiManager.OpenView("RacingBetsRewardView", [t])
            }
    }
    OnSetData() {
        this.GDC = this.ActivityBaseData
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsPlayerInfoUpdate, this.FDC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsRewardRefresh, this.BNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsPlayerInfoUpdate, this.FDC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsRewardRefresh, this.BNe)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.SpineSkeletonAnimationComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UISprite],
            [13, UE.UITexture],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIArtText],
            [18, UE.UIText],
            [19, UE.UIItem],
            [20, UE.UIText],
            [21, UE.UITexture],
            [22, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.gLt = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.gLt.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.nnl = new ActivityDescriptionTypeA_1.ActivityDescriptionTypeA, await this.nnl
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.snl = new ActivityRewardList_1.ActivityRewardList, await this.snl
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.anl = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this
                .ActivityBaseData), await this.anl.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.Vxc = new ActivityButtonItem_1.ActivityButtonItem, await this.Vxc
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.Myc = new ActivityButtonItem_1.ActivityButtonItem, await this.Myc
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.iop = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(22))
    }
    OnStart() {
        var t, i, e = this.GDC.LocalConfig;
        e && (this.gLt.SetActivityBaseData(this.GDC), this.gLt.SetTitleByText(this.GDC.GetTitle()), i = e
            .DescTheme, t = !StringUtils_1.StringUtils.IsEmpty(i), this.gLt.SetSubTitleVisible(t), t && (
                this.gLt.SetSubTitleByTextId(i), t = e.DescThemeIcon) && this.gLt.SetSubTitleIconByPath(t),
            this.nnl.SetContentByTextId(e.Desc), i = this.GDC.GetPreviewReward(), this.snl.SetTitleByTextId(
                "CollectActivity_reward"), this.snl.InitGridLayout(this.snl.InitCommonGridItem), this.snl
            .RefreshItemLayout(i), this.anl.FunctionButton.SetFunction(this.DFe), this.Vxc.BindRedDot(
                "RedDotRacingBetsActivityInternalReward"), this.Vxc.SetFunction(this.Hxc), this.Myc
            .BindRedDot("RedDotRacingBetsActivityReward"), this.Myc.SetFunction(this.jxc))
    }
    OnBeforeShow() {
        this.GetSpine(6)
            .SetAnimation(0, "start", !1)
            .AnimationComplete.Add(() => {
                this.GetSpine(6)
                    .SetAnimation(0, "idle", !0)
            })
    }
    OnBeforeHide() {
        this.GetSpine(6)
            .ClearTracks()
    }
    OnRefreshView() {
        var t = this.GDC.IsUnLock();
        this.anl.SetPanelConditionVisible(!t), this.NDC(), t || this.anl.SetPerformanceConditionLock(this.GDC
                .ConditionGroupId, this.GDC.Id), this.anl.FunctionButton.SetUiActive(t), this.anl.FunctionButton
            .SetRedDotVisible(this.GDC.RedPointShowState), this.VDC()
    }
    OnTimer(t) {
        this.NDC(), this.VDC()
    }
    NDC() {
        var [, t] = this.GetTimeVisibleAndRemainTime();
        this.gLt.SetTimeTextByText(t)
    }
    VDC() {
        var t = this.GDC.GetCurLegMatchData();
        t && (ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(t.Id) && t.IsLegMatchFinished() ? (
            this.GetItem(19)
            .SetUIActive(!0), this.GetItem(8)
            .SetUIActive(!1), this.HDC(t)) : (this.GetItem(19)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!0), (t = this.GDC.GetLegMatchDataForMatchStateText()) && this.jDC(t)))
    }
    HDC(t) {
        t = t.GetChampionDangoId(), t = ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(t);
        t && (this.SetTextureByPath(t.Icon, this.GetTexture(21)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(20), "DangoFinalChampionName", new LguiUtil_1.TableTextArgNew(t.Name)), this.rop ||
            (this.rop = !0, this.iop.PlaySequencePurely("Win")))
    }
    jDC(t) {
        var i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
        const e = t.ParentGroupMatchData;
        var s, n, a, r, h, i = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigBySeasonId(i
                .Id)
            .find(t => t.GroupMatchList.includes(e.Id));
        i ? (this.GetText(10)
            .ShowTextNew(i.Name), this.GetText(11)
            .ShowTextNew(t.ShortName), i = t.GetLegMatchState(), s = ModelManager_1.ModelManager
            .RacingBetsModel.IsFinalLegMatch(t.Id), i = 4 === i, n = t.BetDangoId, h = (a = 0 !== t
                .BetDangoId) ? "T_RaceBannerBlue" : "T_RaceBannerGreen", h = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(h), this.SetTextureByPath(h, this.GetTexture(9)), a ? (h =
                ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(n), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(14), "Dango_MainPage_BetStatus_Bet", new LguiUtil_1
                    .TableTextArgNew(h.Name))) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14),
                "Dango_MainPage_BetStatus_NotBet"), i ? (h = t.GetChampionDangoId(), i = ConfigManager_1
                .ConfigManager.DangoConfig.GetDangoById(h), a ? (r = ConfigManager_1.ConfigManager
                    .DangoConfig.GetDangoById(n), this.SetTextureByPath(r.Icon, this.GetTexture(13)), (r =
                        n === h) || this.GetArtText(17)
                    .SetText(t.GetBetDangoRank()
                        .toString()), this.GetItem(16)
                    .SetUIActive(!r), this.GetItem(15)
                    .SetUIActive(r)) : (this.SetTextureByPath(i.Icon, this.GetTexture(13)), this.GetItem(15)
                    .SetUIActive(!0), this.GetItem(16)
                    .SetUIActive(!1)), this.GetSprite(12)
                .SetUIActive(!1), this.GetTexture(13)
                .SetUIActive(!0)) : (a && (h = ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(n),
                    this.SetTextureByPath(h.Icon, this.GetTexture(13))), this.GetItem(15)
                .SetUIActive(!1), this.GetItem(16)
                .SetUIActive(!1), this.GetTexture(13)
                .SetUIActive(a), this.GetSprite(12)
                .SetUIActive(!a)), this.GetText(18)
            .SetText(this.GDC.GetMatchStateDisplayTextForLeg(t)), this.GetText(11)
            .SetUIActive(!s)) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78,
            "赌马赛程|RacingBetsMatch未找到比赛配置", ["legMatchDataId", t.Id])
    }
}
exports.RacingBetsActivityView = RacingBetsActivityView;
//# sourceMappingURL=RacingBetsActivityView.js.map
