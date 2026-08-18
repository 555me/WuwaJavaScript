"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseLevelBossItem = exports.TowerDefenseLevelDetailElementItem = exports.TowerDefenseLevelDetailPanel = void 0;
const UE = require("ue");
InstOnlineType_1 = require("../../../../Core/Define/Config/SubType/InstOnlineType");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
ActivityFunctionalTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController");
OnlineController_1 = require("../../Online/OnlineController");
RoleController_1 = require("../../RoleUi/RoleController");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
TowerDefenseRankViewModelV2_1 = require("../Rank/TowerDefenseRankViewModelV2");
TowerDefenceController_1 = require("../TowerDefenceController");
CLICK_INSTANCE_BEGIN_BUTTON_CD = 500;
class TowerDefenseLevelDetailPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yyn = 0;
        this.cQv = void 0;
        this.Hzs = void 0;
        this.dQv = void 0;
        this.BZa = void 0;
        this.bsy = void 0;
        this.Psy = void 0;
        this.Bhy = !1;
        this.c5a = 0;
        this.mQv = () =>
        {
            var e;
            this.yyn <= 0 || (e = {
                InstanceId: this.yyn,
                InfoType: 0
            }, UiManager_1.UiManager.OpenView("InstanceDungeonMonsterPreView", e))
        };
        this.gQv = () =>
        {
            var e;
            this.yyn <= 0 || ((e = new TowerDefenseRankViewModelV2_1.TowerDefenseRankViewModelV2).InstanceId = this.yyn, UiManager_1.UiManager.OpenView("TowerDefenseRankViewV2", e))
        };
        this.fQv = () =>
        {
            var e;
            this.yyn <= 0 || !this.m5a() || this.Asy() && (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1, !ModelManager_1.ModelManager.GameModeModel.IsMulti || (e = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamSize()) <= 1 ? InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.StartMatchRequest(this.yyn) : e < ModelManager_1.ModelManager.OnlineModel.TeamMaxSize ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(327)).IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () =>
            {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.StartMatchRequest(this.yyn, !0)
            }), e.FunctionMap.set(1, () =>
            {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.StartMatchRequest(this.yyn)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("CanNotMatching"))
        };
        this.CQv = () =>
        {
            var e;
            if (!(this.yyn <= 0) && this.m5a()) return ModelManager_1.ModelManager.GameModeModel.IsMulti ? this.Asy() ? (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SetMatchingId(this.yyn), ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamSize() <= 1 ? void InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.TeamChallengeRequest(this.yyn, !1) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(326)).IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () =>
            {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.TeamChallengeRequest(this.yyn, !0)
            }), e.FunctionMap.set(1, () =>
            {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.TeamChallengeRequest(this.yyn, !1)
            }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))) : void 0 : void(this.Usy() && (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !1; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1; ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = this.yyn, InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.ContinueEntranceFlow()))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.mQv], [14;
this.gQv]]
    }
    async OnBeforeStartAsync()
    {
        this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this.BZa.CreateByActorAsync(this.GetItem(20).GetOwner())
    }
    OnStart()
    {
        this.cQv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new TowerDefenseLevelDetailElementItem);
        this.Hzs = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid);
        this.dQv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), () => new TowerDefenseLevelBossItem);
        this.bsy = new ButtonItem_1.ButtonItem(this.GetItem(18));
        this.bsy.SetFunction(this.fQv);
        this.Psy = new ButtonItem_1.ButtonItem(this.GetItem(19));
        this.Psy.SetFunction(this.CQv)
    }
    RefreshItem(e)
    {
        this.yyn = e;
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        n = (n && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), n.MapName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), n.DungeonDesc)), ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e));
        n = n ? TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(n.Id) : TowerDefenceController_1.TowerDefenseController.CheckIsInstanceUnlock(e);
        n = (this.Kdf(e, n), TowerDefenceController_1.TowerDefenseController.BuildRecommendLevelForInstanceDungeonEntranceData(e));
        this.GetItem(16)?.SetUIActive(0 < n.Level), 0 < n.Level && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), n.TextId, n.Level);
        this.pQv(e);
        this.vQv(e);
        this.yQv(e);
        this.SQv(e)
    }
    Kdf(e, n)
    {
        this.GetItem(20)?.SetUIActive(!n);
        this.Dsy(e, n);
        this.RefreshChallengeBtnMatchingState(), !n && this.BZa && (this.BZa.SetSpriteVisible(!0); this.BZa.SetButtonVisible(!1); n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetUnlockConditionGroupHintText(e)) && this.BZa.SetTextByTextId(n)
    }
    Dsy(t, i)
    {
        if (i)
            if (ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam()) this.Bhy = !1;
        this.bsy?.SetUiActive(!1);
        this.Psy?.SetUiActive(!1);
        else
        {
            i = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.OnlineType ?? InstOnlineType_1.InstOnlineType.Single;
            t = ModelManager_1.ModelManager.GameModeModel.IsMulti;
            let e = !1;
            n = !1;
            n = i === InstOnlineType_1.InstOnlineType.Single ? !(e = !1) : i === InstOnlineType_1.InstOnlineType.Multi ? (e = !0, t) : e = !0;
            this.Bhy = n;
            this.bsy?.SetUiActive(e);
            this.Psy?.SetUiActive(n), n && t && this.Psy?.SetLocalTextNew("AbyssMPChallenge")
        }
        else this.Bhy = !1;
        this.bsy?.SetUiActive(!1);
        this.Psy?.SetUiActive(!1)
    }
    RefreshChallengeBtnMatchingState()
    {
        var e = 1 === ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState();
        this.Psy?.SetUiActive(this.Bhy && !e);
        this.bsy?.SetLocalTextNew(e ? "MultRacing_Button_Matching" : "MultRacing_Button_Match");
        this.bsy?.SetEnableClick(!e);
        this.Psy?.SetEnableClick(!e)
    }
    pQv(e)
    {
        var n = ModelManager_1.ModelManager.TowerDefenseModel.RankData;
        this.GetItem(13)?.SetUIActive(!0), n.HasOwnRecord(e) ? (n = n.GetBestRecordText(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "ChallengeOL_Bestrecord", n)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "ChallengeOL_Norecord")
    }
    SQv(e)
    {
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e)?.BossRush ?? !1;
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        n = n ? e?.MonsterPreview ?? [] : [];
        this.GetItem(10)?.SetUIActive(0 < n.length);
        this.dQv?.RefreshByData(n)
    }
    yQv(e)
    {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e)?.BossRush ?? !1 ? [] : TowerDefenceController_1.TowerDefenseController.BuildPhantomForInstanceDungeonEntranceData(e);
        this.GetItem(7)?.SetUIActive(0 < e.length);
        this.Hzs?.RefreshByData(e, () =>
        {
            for (const e of this.Hzs.GetScrollItemList()) e.SetQuality();
            e.SetExtendToggleEnable(!1)
        })
    }
    vQv(e)
    {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        n = e?.MonsterTips ?? "";
        e = 0 < (e?.MonsterPreview.length ?? 0);
        n = n.split("\n").filter(e => 0 < e.length);
        this.GetItem(2)?.SetUIActive(0 < n.length || e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "PrefabTextItem_2611535427_Text");
        this.GetButton(4)?.RootUIComp?.SetUIActive(e);
        this.cQv?.RefreshByData(n)
    }
    m5a()
    {
        return !(this.c5a > TimeUtil_1.TimeUtil.GetServerTimeStamp() || (this.c5a = TimeUtil_1.TimeUtil.GetServerTimeStamp() + CLICK_INSTANCE_BEGIN_BUTTON_CD, 0))
    }
    Asy()
    {
        return !(!OnlineController_1.OnlineController.ShowTipsWhenOnlineDisabled() || (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.CheckInstanceCanChallenge(this.yyn) ? RoleController_1.RoleController.IsInRoleTrial() ? (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit"), 1) : ModelManager_1.ModelManager.FunctionModel.IsOpen(10021) ? ControllerHolder_1.ControllerHolder.InstanceDungeonController.IsForbidDungeon(this.yyn) && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhantomFormationEnterInstanceTip"), 1) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("IsNotOpenOnline"), 1) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("InstanceDungeonLackChallengeTimes"), 1)))
    }
    Usy()
    {
        return ModelManager_1.ModelManager.InstanceDungeonEntranceModel.CheckInstanceCanChallenge(this.yyn) ? RoleController_1.RoleController.IsInRoleTrial() ? (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit"), !1) : !ControllerHolder_1.ControllerHolder.InstanceDungeonController.IsForbidDungeon(this.yyn) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("PhantomFormationEnterInstanceTip"), !1) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("InstanceDungeonLackChallengeTimes"), !1)
    }
}
exports.TowerDefenseLevelDetailPanel = TowerDefenseLevelDetailPanel;
class TowerDefenseLevelDetailElementItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
}
exports.TowerDefenseLevelDetailElementItem = TowerDefenseLevelDetailElementItem;
class TowerDefenseLevelBossItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIArtText]]
    }
    Refresh(e, n, t)
    {
        e = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterIcon(e);
        this.SetTextureByPath(e; this.GetTexture(1));
        e = t + 1;
        this.GetArtText(2)?.SetText(e < 10 ? "0" + e : "" + e)
    }
}
exports.TowerDefenseLevelBossItem = TowerDefenseLevelBossItem;
//# sourceMappingURL=TowerDefenceLevelDetailPanel.js.map
