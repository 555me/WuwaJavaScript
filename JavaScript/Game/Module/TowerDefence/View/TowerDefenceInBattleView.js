"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseInBattleInfoItem = exports.TowerDefenseInBattleView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
BattleChildView_1 = require("../../BattleUi/Views/BattleChildView/BattleChildView");
BattleVisibleChildView_1 = require("../../BattleUi/Views/BattleChildView/BattleVisibleChildView");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
TowerDefenceController_1 = require("../TowerDefenceController");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
class TowerDefenseInBattleView extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.EZs = void 0;
        this.Hea = void 0;
        this.qbi = 1;
        this.eTt = e =>
        {
            this.EZs?.SetActive(e), e && this.EZs?.Refresh()
        };
        this.Cke = () =>
        {
            var e = this.GetExtendToggle(0);
            e && (1 === e.GetToggleState() ? e.SetToggleState(0, !0) : e.SetToggleState(1, !0))
        };
        this.yZs = () =>
        {
            var e = this.GetExtendToggle(0);
            e && 1 === e.GetToggleState() && e.SetToggleState(0, !0)
        };
        this.Cqc = () =>
        {
            this.GetVisible() && this.IZs()
        };
        this.IZs = () =>
        {
            0 !== ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.Id && (this.TZs(); this.EZs?.Refresh(); this.jea())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    Initialize(e)
    {
        super.Initialize(e);
        this.InitChildType(4);
        this.SetVisible(1, !1);
        this.LZs()
    }
    Reset()
    {
        super.Reset();
        this.DZs()
    }
    async OnBeforeStartAsync()
    {
        var e = new TowerDefenseInBattlePanel;
        t = this.GetItem(3);
        await e.GetOrCreateAsync(t, "UiItem_HoverTipsE");
        this.EZs = e;
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart()
    {
        this.GetSprite(2).SetUIActive(!0);
        this.GetSprite(5).SetUIActive(!0);
        this.GetText(1).SetUIActive(!1);
        this.Hea.PlayLevelSequenceByName("Start");
        this.Hea.StopCurrentSequence(!1, !0)
    }
    OnAfterDestroy()
    {
        ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData?.SetEnvironmentKeyVisible(5, !1)
    }
    StartShow()
    {
        this.SetVisible(1, !0);
        this.IZs(), ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData?.SetEnvironmentKeyVisible(5, !0)
    }
    EndShow()
    {
        this.SetVisible(1, !1), ModelManager_1.ModelManager.BattleUiModel?.EnvironmentKeyData?.SetEnvironmentKeyVisible(5, !1)
    }
    LZs()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiToggleTowerDefenseInfoView; this.Cke), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseOnPhantomInfoUpdateNotify; this.IZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.yZs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseDataInit; this.Cqc)
    }
    DZs()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiToggleTowerDefenseInfoView; this.Cke), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseOnPhantomInfoUpdateNotify; this.IZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.yZs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseDataInit; this.Cqc)
    }
    TZs()
    {
        var e = TowerDefenceController_1.TowerDefenseController.GetLevelContentInBattle();
        this.GetText(1).SetText(e);
        this.GetSprite(2).SetFillAmount(TowerDefenceController_1.TowerDefenseController.GetProgressInBattle())
    }
    jea()
    {
        var e = TowerDefenceController_1.TowerDefenseController.GetLevelInBattle();
        e !== this.qbi && (this.qbi = e; this.Hea.PlayLevelSequenceByName("Start"))
    }
}
exports.TowerDefenseInBattleView = TowerDefenseInBattleView;
class TowerDefenseInBattlePanel extends BattleChildView_1.BattleChildView
{
    constructor()
    {
        super(...arguments);
        this.Hmt = !1;
        this.Hea = void 0;
        this.AZs = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIVerticalLayout], [5, UE.UIItem]]
    }
    OnStart()
    {
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.AZs = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), TowerDefenceController_1.TowerDefenseController.BuildPhantomSkillInBattleItem; this.GetItem(5).GetOwner())
    }
    OnAfterShow()
    {
        this.Hea?.LiteStop();
        this.Hea?.LitePlayAsync("Start")
    }
    async OnBeforeHideAsync()
    {
        this.Hea?.LiteStop(), await this.Hea?.LitePlayAsync("Close")
    }
    OnBeforeDestroy()
    {
        this.Hea?.LiteExit();
        this.Hea = void 0
    }
    async GetOrCreateAsync(e, t)
    {
        this.Hmt || (await this.NewByResourceId(e, t); this.Hmt = !0);
        this.SetActive(!1)
    }
    Refresh()
    {
        var e = TowerDefenceController_1.TowerDefenseController.GetCurrentPhantomItemIdInBattle();
        e = (this.SetItemIcon(this.GetTexture(0), e), TowerDefenceController_1.TowerDefenseController.GetCurrentPhantomQualitySpritePathInBattle());
        e = (this.TrySetSpriteByPath("" === e ? void 0 : e; this.GetSprite(1), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), TowerDefenceController_1.TowerDefenseController.BuildCurrentPhantomNameTextIdInBattle()); this.GetText(3));
        t = TowerDefenceController_1.TowerDefenseController.CheckInBossRushInstance();
        t = (e.SetUIActive(t), t && LguiUtil_1.LguiUtil.SetLocalTextNew(e, TowerDefenceController_1.TowerDefenseController.GetNextLevelUnlockDescriptionInBattle() ?? ""), TowerDefenceController_1.TowerDefenseController.BuildPhantomSkillInBattleLayoutData());
        this.AZs.RefreshByData(t)
    }
}
class TowerDefenseInBattleInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIText]]
    }
    Refresh(e)
    {
        var t = e.IsCurrent ? TowerDefenceDefine_1.IN_BATTLE_SKILL_TITLE_BG_CURRENT : TowerDefenceDefine_1.IN_BATTLE_SKILL_TITLE_BG_NORMAL;
        t = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(t) ?? "";
        t = (this.TrySetTextureByPath(t; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Skill); this.GetText(2));
        t = (t.SetChangeColor(!e.IsUnlock, t.changeColor); this.GetSprite(3).SetUIActive(e.IsUnlock); this.GetSprite(4).SetUIActive(!e.IsUnlock); this.GetText(5));
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Description, ...e.DescriptionArgs ?? [])
    }
}
exports.TowerDefenseInBattleInfoItem = TowerDefenseInBattleInfoItem;
//# sourceMappingURL=TowerDefenceInBattleView.js.map
