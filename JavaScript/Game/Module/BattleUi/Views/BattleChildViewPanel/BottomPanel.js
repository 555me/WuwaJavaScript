"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BottomPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    FlagChallengeTempExpView_1 = require("../../../Battle/FlagChallenge/View/FlagChallengeTempExpView"),
    MoraleTempExpView_1 = require("../../../Battle/Morale/View/MoraleTempExpView"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil"),
    BossBuffNumItem_1 = require("../BossBuffNumItem"),
    ConcertoResponseItem_1 = require("../ConcertoResponseItem"),
    FishingStateView_1 = require("../FishingStateView"),
    HonamiStoryMainQuestView_1 = require("../HonamiStory/HonamiStoryMainQuestView"),
    HonamiStoryView_1 = require("../HonamiStory/HonamiStoryView"),
    RoleBuffView_1 = require("../RoleBuffView"),
    RoleStateView_1 = require("../RoleStateView"),
    RoleUniqueBuffView_1 = require("../RoleUniqueBuffView"),
    SpecialEnergyBarContainer_1 = require("../SpecialEnergy/SpecialEnergyBarContainer"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel");
class BottomPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.lJe = void 0, this._Je = void 0, this.uJe = void 0, this.cJe = void 0, this
                .m4u = void 0, this.DF_ = void 0, this.n$1 = void 0, this.oaC = void 0, this.oQd = void 0, this
                .Pdm = void 0, this.s$1 = !1, this.naC = !1, this.YW0 = void 0, this.zW0 = !1, this.hWd = () => {
                    var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                    this.f4u(t)
                }, this.mJe = t => {
                    this.uJe?.RefreshVisible()
                }, this.xie = () => {
                    var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                    t && (BottomPanel.kQe.Start(), t.IsPhantom() && 0 < t.RoleConfig.SpecialEnergyBarId && t
                        .MorphShowSpecialEnergyBar ? (this.lJe.Refresh(void 0), this.uJe.Refresh(void 0)) : (
                            this.lJe.Refresh(t), this.uJe.Refresh(t)), this.cJe.OnChangeRole(t
                            .MorphShowSpecialEnergyBar ? t : void 0), this.f4u(t), BottomPanel.kQe.Stop())
                }, this.klu = t => {
                    var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                    e && (BottomPanel.kQe.Start(), e.IsPhantom() && !t ? (this.lJe.Refresh(void 0), this.uJe
                            .Refresh(void 0)) : (this.lJe.Refresh(e), this.uJe.Refresh(e)), this.cJe
                        .OnChangeRole(t ? e : void 0), BottomPanel.kQe.Stop())
                }, this.zpe = t => {
                    this.lJe.GetEntityId() === t.Id && this.lJe.Refresh(void 0), this.uJe.GetEntityId() === t.Id &&
                        this.uJe.Refresh(void 0), this._Je.GetEntityId() === t.Id && this.f4u(void 0), this.m4u
                        .OnRemoveEntity(t.Id), this.cJe.OnRemoveEntity(t.Id)
                }, this.dJe = (t, e) => {
                    var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                    if (i?.Valid && e && i.Id === t)
                        for (const s of e.GSs) s.tSs === CharacterAttributeTypes_1.EAttributeId.Proto_Life && this
                            .lJe.RefreshHpAndShield(!0)
                }, this.AQe = (t, e, i, s) => {
                    38 === e.CueType ? this.JW0(e, i, s, t) : this._Je.GetEntityId() === t && (24 === e.CueType ?
                        i ? this.m4u.AddBuff(e, s) : this.m4u.RemoveBuff(e, s) : i ? this._Je.AddBuff(e, s) :
                        this._Je.RemoveBuff(e, s))
                }, this.Gd_ = t => {
                    this.BF_(2, !t), this.kF_(t)
                }, this.Zpe = t => {
                    ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() && this.a$1(t);
                    var e = ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsFlagChallengeBattleActive();
                    e && this.saC(t)
                }, this.h$1 = t => {
                    t ? ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.a$1(!
                        0) : this.a$1(!1)
                }, this.aaC = t => {
                    t ? ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.saC(!
                        0) : this.saC(!1)
                }, this.ZW0 = []
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem]
            ]
        }
        async InitializeAsync() {
            await Promise.all([this.CJe(), this.gJe(), this.fJe(), this.pJe(), this.NXa(), this.nQd()]);
            var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData(),
                t = (this.lJe.Refresh(t), this.uJe.Refresh(t), this.cJe.OnChangeRole(t), this.f4u(t),
                    ControllerHolder_1.ControllerHolder.FishingController.IsInFishingShip());
            this.BF_(2, !t), this.kF_(t)
        }
        f4u(t) {
            this._Je.Refresh(t), this.m4u.Refresh(t)
        }
        Reset() {
            this.lJe = void 0, this.uJe = void 0, this._Je = void 0, this.cJe = void 0, this.m4u = void 0, this
                .YW0 = void 0, this.ZW0.length = 0, this.kF_(!1), super.Reset()
        }
        OnShowBattleChildViewPanel() {
            this.lJe?.SetNiagaraActive(!1)
        }
        OnTickBattleChildViewPanel(t) {
            BottomPanel.vJe.Start(), this.lJe?.Tick(t), this._Je?.Tick(t), this.cJe?.Tick(t), this.m4u?.Tick(t),
                this.YW0?.Tick(t), BottomPanel.vJe.Stop()
        }
        async CJe() {
            var t = this.GetItem(0);
            this.lJe = await this.NewStaticChildViewAsync(t.GetOwner(), RoleStateView_1.RoleStateView), this.lJe
                .ShowBattleVisibleChildView()
        }
        async fJe() {
            var t = this.GetItem(1);
            this.uJe = await this.NewStaticChildViewAsync(t.GetOwner(), ConcertoResponseItem_1
                .ConcertoResponseItem), this.uJe.ShowBattleVisibleChildView()
        }
        async gJe() {
            var t = this.GetItem(3);
            this._Je = await this.NewStaticChildViewAsync(t.GetOwner(), RoleBuffView_1.RoleBuffView), this._Je
                .ShowBattleVisibleChildView()
        }
        async pJe() {
            var t = this.GetItem(2);
            this.cJe = await this.NewStaticChildViewAsync(t.GetOwner(), SpecialEnergyBarContainer_1
                .SpecialEnergyBarContainer, this.GetItem(4)), this.cJe.ShowBattleVisibleChildView()
        }
        async NXa() {
            var t = this.GetItem(5);
            this.m4u = await this.NewStaticChildViewAsync(t.GetOwner(), RoleUniqueBuffView_1.RoleUniqueBuffView),
                this.m4u.ShowBattleVisibleChildView()
        }
        async nQd() {
            var t;
            HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && (t = this.GetItem(6), this.oQd =
                await this.NewDynamicChildViewByResourceId(t, "UiItem_HonamiStoryMainBar", HonamiStoryView_1
                    .HonamiStoryView), this.oQd.ShowBattleVisibleChildView(), ModelManager_1.ModelManager
                .FunctionModel.IsOpen(10105) || (this.Pdm = await this.NewDynamicChildViewByResourceId(t,
                        "UiItem_HonamiStoryMainQuestBar", HonamiStoryMainQuestView_1.HonamiStoryMainQuestView),
                    this.Pdm.ShowBattleVisibleChildView()))
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick, this.xie),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiEnergyBarVisible, this.klu),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiRemoveRoleData, this.zpe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddUITexture, this.AQe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnServerAttributeChange, this.dJe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnConcertoResponseOpen, this.mJe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DriveFishingShipStateChanged, this.Gd_),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMoraleActiveChanged, this.h$1),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, this
                    .aaC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SeamlessTravelUIRefresh, this.hWd)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChangedNextTick, this.xie),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiEnergyBarVisible, this.klu),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiRemoveRoleData, this.zpe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnServerAttributeChange, this.dJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnBuffAddUITexture, this.AQe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnConcertoResponseOpen, this.mJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DriveFishingShipStateChanged, this.Gd_),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.Zpe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleActiveChanged, this.h$1),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeDungeonActiveChanged, this
                    .aaC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SeamlessTravelUIRefresh, this
                    .hWd)
        }
        BF_(t, e) {
            this.lJe?.SetVisible(t, e), this.uJe?.SetVisible(t, e), this._Je?.SetVisible(t, e), this.cJe
                ?.SetVisible(t, e), this.m4u?.SetVisible(t, e)
        }
        kF_(t) {
            t ? this.DF_ || (this.DF_ = this.NewDynamicChildViewByResourceIdWithCallback(this.RootItem,
                "UiItem_NavigationFightHp", FishingStateView_1.FishingStateView)) : this.DF_ && (this.DF_
                .Destroy(), this.DF_ = void 0)
        }
        async l$1() {
            var t;
            this.n$1 || this.s$1 || (t = this.GetItem(6), this.s$1 = !0, this.n$1 = await this
                .NewDynamicChildViewByResourceId(t, "UiItem_MoraleFightBar", MoraleTempExpView_1
                    .MoraleTempExpView), this.s$1 = !1)
        }
        a$1(t) {
            t ? this.n$1 ? this.n$1?.ShowBattleVisibleChildView() : this.l$1()
                .then(() => {
                    ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() && ControllerHolder_1
                        .ControllerHolder.FormationDataController.GlobalIsInFight && this.n$1
                        ?.ShowBattleVisibleChildView()
                }) : this.n$1?.HideBattleVisibleChildView()
        }
        GetGuideUiItemAndUiItemForShowEx(t) {
            return t && !(t.length <= 0) && "MoraleTempExp" === t[0] && (t = this.n$1?.GetRootItem()) ? [t, t] :
                void 0
        }
        async haC() {
            var t;
            this.oaC || this.naC || (t = this.GetItem(6), this.naC = !0, this.oaC = await this
                .NewDynamicChildViewByResourceId(t, "UiItem_FlagChallengeFightBar", FlagChallengeTempExpView_1
                    .FlagChallengeTempExpView), this.naC = !1)
        }
        saC(t) {
            t ? this.oaC ? this.oaC?.ShowBattleVisibleChildView() : this.haC()
                .then(() => {
                    ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsFlagChallengeBattleActive() &&
                        ControllerHolder_1.ControllerHolder.FormationDataController.GlobalIsInFight && this.oaC
                        ?.ShowBattleVisibleChildView()
                }) : this.oaC?.HideBattleVisibleChildView()
        }
        JW0(t, e, i, s) {
            e && !this.eK0(s, i) || (t = 0 < (t = t.Parameters)
                .length && "1" === t[0] ? 1 : 0, this.YW0 ? this.YW0.OnCueChanged(i, s, t, e) : (this.ZW0.push({
                    HandleId: i,
                    EntityId: s,
                    Mode: t,
                    IsAdd: e
                }), this.tK0()))
        }
        async tK0() {
            if (!this.YW0 && !this.zW0) {
                var t = this.GetItem(6);
                if (t)
                    if (this.zW0 = !0, this.YW0 = await this.NewDynamicChildViewByResourceId(t,
                            "UiItem_BossBuffNum", BossBuffNumItem_1.BossBuffNumItem), this.zW0 = !1, this.YW0) {
                        this.YW0.SetBuffFinder((t, e) => this.Skn(t, e));
                        for (const e of this.ZW0) this.YW0.OnCueChanged(e.HandleId, e.EntityId, e.Mode, e.IsAdd);
                        this.ZW0.length = 0
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102,
                        "BottomPanel.CreateBossBuffNumItem: 异步创建失败")
            }
        }
        Skn(e, i) {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e);
            if (e?.Entity) {
                let t = e.Entity.GetComponent(188)
                    ?.GetBuffByHandle(i);
                return t || (e = e.Entity.GetComponent(206), t = e?.GetFormationBuffComp()
                    ?.GetBuffByHandle(i)), t
            }
        }
        eK0(t, e) {
            var i = this.Skn(t, e);
            return !i || 5 === i.Config?.FormationPolicy || (Log_1.Log.CheckError() && Log_1.Log.Error("Battle",
                102, "BottomPanel: BossBuffNum关联的buff不是编队buff，请检查buff配置", ["buffId", "" + i.Id], [
                    "formationPolicy", "" + i.Config?.FormationPolicy
                ], ["handleId", "" + e], ["entityId", "" + t]), !1)
        }
    }(exports.BottomPanel = BottomPanel)
    .vJe = Stats_1.Stat.Create("[BattleView]BottomPanelTick"), BottomPanel.kQe = Stats_1.Stat.Create(
        "[ChangeRole]BottomPanel");
//# sourceMappingURL=BottomPanel.js.map
