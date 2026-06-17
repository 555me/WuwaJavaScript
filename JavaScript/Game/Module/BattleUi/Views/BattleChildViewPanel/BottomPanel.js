"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BottomPanel = void 0;
const UE = require("ue");
Stats_1 = require("../../../../../Core/Common/Stats");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
FlagChallengeTempExpView_1 = require("../../../Battle/FlagChallenge/View/FlagChallengeTempExpView");
MoraleTempExpView_1 = require("../../../Battle/Morale/View/MoraleTempExpView");
HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil");
ConcertoResponseItem_1 = require("../ConcertoResponseItem");
FishingStateView_1 = require("../FishingStateView");
HonamiStoryMainQuestView_1 = require("../HonamiStory/HonamiStoryMainQuestView");
HonamiStoryView_1 = require("../HonamiStory/HonamiStoryView");
RoleBuffView_1 = require("../RoleBuffView");
RoleStateView_1 = require("../RoleStateView");
RoleUniqueBuffView_1 = require("../RoleUniqueBuffView");
SpecialEnergyBarContainer_1 = require("../SpecialEnergy/SpecialEnergyBarContainer");
BattleChildViewPanel_1 = require("./BattleChildViewPanel");
class BottomPanel extends BattleChildViewPanel_1.BattleChildViewPanel
{

    constructor()
    {

        super(...arguments);
        this.lJe = void 0;
        this._Je = void 0;
        this.uJe = void 0;
        this.cJe = void 0;
        this.m4u = void 0;
        this.DF_ = void 0;
        this.n$1 = void 0;
        this.oaC = void 0;
        this.oQd = void 0;
        this.Pdm = void 0;
        this.s$1 = !1;
        this.naC = !1;
        this.hWd = () =>
        {

            var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            this.f4u(e)
        };
        this.mJe = e =>
        {

            this.uJe?.RefreshVisible()
        };
        this.xie = () =>
        {

            var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            e && (BottomPanel.kQe.Start(), e.IsPhantom() && 0 < e.RoleConfig.SpecialEnergyBarId && e.MorphShowSpecialEnergyBar ? (this.lJe.Refresh(void 0); this.uJe.Refresh(void 0)) : (this.lJe.Refresh(e); this.uJe.Refresh(e)); this.cJe.OnChangeRole(e.MorphShowSpecialEnergyBar ? e : void 0); this.f4u(e), BottomPanel.kQe.Stop())
        };
        this.klu = e =>
        {

            var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            t && (BottomPanel.kQe.Start(), t.IsPhantom() && !e ? (this.lJe.Refresh(void 0); this.uJe.Refresh(void 0)) : (this.lJe.Refresh(t); this.uJe.Refresh(t)); this.cJe.OnChangeRole(e ? t : void 0), BottomPanel.kQe.Stop())
        };
        this.zpe = e =>
        {

            this.lJe.GetEntityId() === e.Id && this.lJe.Refresh(void 0);
            this.uJe.GetEntityId() === e.Id && this.uJe.Refresh(void 0);
            this._Je.GetEntityId() === e.Id && this.f4u(void 0);
            this.m4u.OnRemoveEntity(e.Id);
            this.cJe.OnRemoveEntity(e.Id)
        };
        this.dJe = (e, t) =>
        {

            var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            if (i?.Valid && t && i.Id === e)
                for (const s of t.GSs) s.tSs === CharacterAttributeTypes_1.EAttributeId.Proto_Life && this.lJe.RefreshHpAndShield(!0)
        };
        this.AQe = (e, t, i, s) =>
        {

            this._Je.GetEntityId() === e && (24 === t.CueType ? i ? this.m4u.AddBuff(t, s) : this.m4u.RemoveBuff(t, s) : i ? this._Je.AddBuff(t, s) : this._Je.RemoveBuff(t, s))
        };
        this.Gd_ = e =>
        {

            this.BF_(2, !e);
            this.kF_(e)
        };
        this.Zpe = e =>
        {

            ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() && this.a$1(e);
            var t = ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsFlagChallengeBattleActive();
            t && this.saC(e)
        };
        this.h$1 = e =>
        {

            e ? ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.a$1(!0) : this.a$1(!1)
        };
        this.aaC = e =>
        {

            e ? ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.saC(!0) : this.saC(!1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    async InitializeAsync()
    {

        await Promise.all([this.CJe();
this.gJe();
this.fJe();
this.pJe();
this.NXa();
this.nQd()]);
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        e = (this.lJe.Refresh(e); this.uJe.Refresh(e); this.cJe.OnChangeRole(e); this.f4u(e), ControllerHolder_1.ControllerHolder.FishingController.IsInFishingShip());
        this.BF_(2, !e);
        this.kF_(e)
    }
    f4u(e)
    {

        this._Je.Refresh(e);
        this.m4u.Refresh(e)
    }
    Reset()
    {

        this.lJe = void 0;
        this.uJe = void 0;
        this._Je = void 0;
        this.cJe = void 0;
        this.m4u = void 0;
        this.kF_(!1), super.Reset()
    }
    OnShowBattleChildViewPanel()
    {

        this.lJe?.SetNiagaraActive(!1)
    }
    OnTickBattleChildViewPanel(e)
    {

        BottomPanel.vJe.Start();
        this.lJe?.Tick(e);
        this._Je?.Tick(e);
        this.cJe?.Tick(e);
        this.m4u?.Tick(e), BottomPanel.vJe.Stop()
    }
    async CJe()
    {

        var e = this.GetItem(0);
        this.lJe = await this.NewStaticChildViewAsync(e.GetOwner(), RoleStateView_1.RoleStateView);
        this.lJe.ShowBattleVisibleChildView()
    }
    async fJe()
    {

        var e = this.GetItem(1);
        this.uJe = await this.NewStaticChildViewAsync(e.GetOwner(), ConcertoResponseItem_1.ConcertoResponseItem);
        this.uJe.ShowBattleVisibleChildView()
    }
    async gJe()
    {

        var e = this.GetItem(3);
        this._Je = await this.NewStaticChildViewAsync(e.GetOwner(), RoleBuffView_1.RoleBuffView);
        this._Je.ShowBattleVisibleChildView()
    }
    async pJe()
    {

        var e = this.GetItem(2);
        this.cJe = await this.NewStaticChildViewAsync(e.GetOwner(), SpecialEnergyBarContainer_1.SpecialEnergyBarContainer; this.GetItem(4));
        this.cJe.ShowBattleVisibleChildView()
    }
    async NXa()
    {

        var e = this.GetItem(5);
        this.m4u = await this.NewStaticChildViewAsync(e.GetOwner(), RoleUniqueBuffView_1.RoleUniqueBuffView);
        this.m4u.ShowBattleVisibleChildView()
    }
    async nQd()
    {

        var e;
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && (e = this.GetItem(6); this.oQd = await this.NewDynamicChildViewByResourceId(e, "UiItem_HonamiStoryMainBar", HonamiStoryView_1.HonamiStoryView); this.oQd.ShowBattleVisibleChildView(), ModelManager_1.ModelManager.FunctionModel.IsOpen(10105) || (this.Pdm = await this.NewDynamicChildViewByResourceId(e, "UiItem_HonamiStoryMainQuestBar", HonamiStoryMainQuestView_1.HonamiStoryMainQuestView); this.Pdm.ShowBattleVisibleChildView()))
    }
    AddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiEnergyBarVisible; this.klu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiRemoveRoleData; this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddUITexture; this.AQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnServerAttributeChange; this.dJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnConcertoResponseOpen; this.mJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DriveFishingShipStateChanged; this.Gd_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMoraleActiveChanged; this.h$1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged; this.aaC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SeamlessTravelUIRefresh; this.hWd)
    }
    RemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiEnergyBarVisible; this.klu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiRemoveRoleData; this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnServerAttributeChange; this.dJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnBuffAddUITexture; this.AQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnConcertoResponseOpen; this.mJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DriveFishingShipStateChanged; this.Gd_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleActiveChanged; this.h$1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged; this.aaC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SeamlessTravelUIRefresh; this.hWd)
    }
    BF_(e, t)
    {

        this.lJe?.SetVisible(e, t);
        this.uJe?.SetVisible(e, t);
        this._Je?.SetVisible(e, t);
        this.cJe?.SetVisible(e, t);
        this.m4u?.SetVisible(e, t)
    }
    kF_(e)
    {

        e ? this.DF_ || (this.DF_ = this.NewDynamicChildViewByResourceIdWithCallback(this.RootItem, "UiItem_NavigationFightHp", FishingStateView_1.FishingStateView)) : this.DF_ && (this.DF_.Destroy(); this.DF_ = void 0)
    }
    async l$1()
    {

        var e;
        this.n$1 || this.s$1 || (e = this.GetItem(6); this.s$1 = !0; this.n$1 = await this.NewDynamicChildViewByResourceId(e, "UiItem_MoraleFightBar", MoraleTempExpView_1.MoraleTempExpView); this.s$1 = !1)
    }
    a$1(e)
    {

        e ? this.n$1 ? this.n$1?.ShowBattleVisibleChildView() : this.l$1().then(() =>
        {

            ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() && ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.n$1?.ShowBattleVisibleChildView()
        }) : this.n$1?.HideBattleVisibleChildView()
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        return e && !(e.length <= 0) && "MoraleTempExp" === e[0] && (e = this.n$1?.GetRootItem()) ? [e, e] : void 0
    }
    async haC()
    {

        var e;
        this.oaC || this.naC || (e = this.GetItem(6); this.naC = !0; this.oaC = await this.NewDynamicChildViewByResourceId(e, "UiItem_FlagChallengeFightBar", FlagChallengeTempExpView_1.FlagChallengeTempExpView); this.naC = !1)
    }
    saC(e)
    {

        e ? this.oaC ? this.oaC?.ShowBattleVisibleChildView() : this.haC().then(() =>
        {

            ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsFlagChallengeBattleActive() && ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.oaC?.ShowBattleVisibleChildView()
        }) : this.oaC?.HideBattleVisibleChildView()
    }
}(exports.BottomPanel = BottomPanel).vJe = Stats_1.Stat.Create("[BattleView]BottomPanelTick");
BottomPanel.kQe = Stats_1.Stat.Create("[ChangeRole]BottomPanel");
//# sourceMappingURL=BottomPanel.js.map
