"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseLevelBossItem = exports.TowerDefenseLevelDetailElementItem = exports.TowerDefenseLevelDetailPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
ActivityFunctionalTypeA_1 = require("../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
TowerDefenseRankViewModelV2_1 = require("../Rank/TowerDefenseRankViewModelV2");
TowerDefenceController_1 = require("../TowerDefenceController");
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
            this.yyn <= 0 || (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0, InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.StartMatchRequest(this.yyn))
        };
        this.CQv = () =>
        {
            this.yyn <= 0 || (ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !1; ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = this.yyn, InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.ContinueEntranceFlow())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIButtonComponent], [19, UE.UIButtonComponent], [20, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.mQv], [14;
this.gQv], [18;
this.fQv], [19;
this.CQv]]
    }
    async OnBeforeStartAsync()
    {
        this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this.BZa.CreateByActorAsync(this.GetItem(20).GetOwner())
    }
    OnStart()
    {
        this.cQv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new TowerDefenseLevelDetailElementItem);
        this.Hzs = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid);
        this.dQv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), () => new TowerDefenseLevelBossItem)
    }
    RefreshItem(e)
    {
        this.yyn = e;
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        t = (t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.MapName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.DungeonDesc)), ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e));
        t = t ? TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(t.Id) : TowerDefenceController_1.TowerDefenseController.CheckIsInstanceUnlock(e);
        t = (this.Kdf(e, t), TowerDefenceController_1.TowerDefenseController.BuildInstanceCountDownText(e));
        this.GetItem(16)?.SetUIActive(!!t), t && this.GetText(17)?.SetText(t);
        this.pQv(e);
        this.vQv(e);
        this.yQv(e);
        this.SQv(e)
    }
    Kdf(e, t)
    {
        this.GetItem(20)?.SetUIActive(!t);
        this.GetButton(19)?.RootUIComp?.SetUIActive(t);
        this.GetButton(18)?.RootUIComp?.SetUIActive(t), !t && this.BZa && (this.BZa.SetSpriteVisible(!0); this.BZa.SetButtonVisible(!1); t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetUnlockConditionGroupHintText(e)) && this.BZa.SetTextByTextId(t)
    }
    pQv(e)
    {
        var t = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.IsPassedInstance(e);
        i = this.GetText(15);
        t ? (t = ModelManager_1.ModelManager.TowerDefenseModel.RankData.GetBestScoreText(e), LguiUtil_1.LguiUtil.SetLocalTextNew(i, "ChallengeOL_Bestrecord", t)) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "ChallengeOL_Norecord")
    }
    SQv(e)
    {
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e)?.BossRush ?? !1;
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        t = t ? e?.MonsterPreview ?? [] : [];
        this.GetItem(10)?.SetUIActive(0 < t.length);
        this.dQv?.RefreshByData(t)
    }
    yQv(e)
    {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e)?.BossRush ?? !1 ? [] : TowerDefenceController_1.TowerDefenseController.BuildPhantomForInstanceDungeonEntranceData(e);
        this.GetItem(7)?.SetUIActive(0 < e.length);
        this.Hzs?.RefreshByData(e, () =>
        {
            for (const e of this.Hzs.GetScrollItemList()) e.SetQuality();
            e.SetAllowClickBack(!0)
        })
    }
    vQv(e)
    {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        t = e?.MonsterTips ?? "";
        e = 0 < (e?.MonsterPreview.length ?? 0);
        t = t.split("\n").filter(e => 0 < e.length);
        this.GetItem(2)?.SetUIActive(0 < t.length || e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "PrefabTextItem_2611535427_T");
        this.GetButton(4)?.RootUIComp?.SetUIActive(e);
        this.cQv?.RefreshByData(t)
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
    Refresh(e, t, i)
    {
        e = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterIcon(e);
        this.SetTextureByPath(e; this.GetTexture(1));
        e = i + 1;
        this.GetArtText(2)?.SetText(e < 10 ? "0" + e : "" + e)
    }
}
exports.TowerDefenseLevelBossItem = TowerDefenseLevelBossItem;
//# sourceMappingURL=TowerDefenceLevelDetailPanel.js.map
