"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMainViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TowerDefenseEventController_1 = require("../../TowerDefenseEvent/TowerDefenseEventController"),
    GameMainViewProxy_1 = require("../GameMainViewProxy"),
    TrapDefenseBuildTipsPanel_1 = require("./ChildPanel/TrapDefenseBuildTipsPanel"),
    TrapDefenseCampsiteHpPanel_1 = require("./ChildPanel/TrapDefenseCampsiteHpPanel"),
    TrapDefenseComboPanel_1 = require("./ChildPanel/TrapDefenseComboPanel"),
    TrapDefenseDesktopSkillPanel_1 = require("./ChildPanel/TrapDefenseDesktopSkillPanel"),
    TrapDefenseFunctionalPanel_1 = require("./ChildPanel/TrapDefenseFunctionalPanel"),
    TrapDefenseMachineSelectPanel_1 = require("./ChildPanel/TrapDefenseMachineSelectPanel"),
    TrapDefenseMachineTipsPanel_1 = require("./ChildPanel/TrapDefenseMachineTipsPanel"),
    TrapDefenseMiniMapPanel_1 = require("./ChildPanel/TrapDefenseMiniMapPanel"),
    TrapDefenseMissionPanel_1 = require("./ChildPanel/TrapDefenseMissionPanel"),
    TrapDefenseMobileSkillPanel_1 = require("./ChildPanel/TrapDefenseMobileSkillPanel"),
    TrapDefensePreparationPanel_1 = require("./ChildPanel/TrapDefensePreparationPanel"),
    TrapDefenseInterfaceLogic_1 = require("./TrapDefenseInterfaceLogic");
class TrapDefenseMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy {
    constructor() {
        super(...arguments), this.N6u = new TrapDefenseInterfaceLogic_1.TrapDefenseInterfaceLogic(this), this
            .MiniMap = void 0, this.MissionPanel = void 0, this.MachineSelectPanel = void 0, this
            .PreparationPanel = void 0, this.FunctionalPanel = void 0, this.CampsiteHpPanel = void 0, this
            .BuildTipsPanel = void 0, this.ComboPanel = void 0, this.MobileSkillPanel = void 0, this
            .DesktopSkillPanel = void 0, this.MachineTipsPanel = void 0, this.fJu = 0, this.TouchUiEditGroup =
            1, this.uQc = e => {
                1 === e ? (this.VKu(), this.jKu()) : 2 === e && (this.PreparationPanel
                        .HideBattleChildViewPanel(), this.Yed(), ControllerHolder_1.ControllerHolder
                        .TrapDefenseController.StartChallengeRoundTips()), 2 !== e && this.ComboPanel
                    .HideComboPanel(), this.MiniMap.OnTowerDefenseStepUpdate(e), this.MachineSelectPanel
                    .OnTowerDefenseStepUpdate(e)
            }, this.GHu = e => {
                this.BuildTipsPanel.SetTipsType(e), this.MobileSkillPanel?.RefreshButtonByTipsType(e)
            }, this.tPd = e => {
                void 0 !== e && (this.BuildTipsPanel.SetRecyclePrice(e), this.MobileSkillPanel?.SetRecyclePrice(
                    e))
            }, this.QHc = e => {
                this.ComboPanel.RefreshComboNum(e)
            }, this.GXc = () => {
                this.FunctionalPanel.UpdateBdSumState()
            }, this.aed = e => {
                this.MachineSelectPanel?.RefreshMachineCdState(e), this.MobileSkillPanel
                ?.RefreshMachineCdState()
            }, this.wto = (e, i) => {
                "PlotViewHUD" === e && this.MachineSelectPanel.SetMachineSelectCollapse(i)
            }, this.n3d = () => {
                this.MachineSelectPanel.RefreshSlotState()
            }
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.V6u(), this.b6u(), this.j6u(), this.H6u(), this.$6u(), this.c7u(), this.Q6u(),
            this.Sju(), this.rXc(), this.oXc(), this.Xud()
        ])
    }
    OnStart() {
        this.fJu = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseWarningDistance()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseEventStepUpdate, this.uQc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseEventNotifyType, this.GHu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefenseRecycleRaycastNotify, this.tPd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseComboNumChange, this.QHc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseActivityDataUpdate, this.GXc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapFollowerSkillCd, this.aed), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PlotViewChange, this.wto), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TrapDefenseOnSlotUpdate, this.n3d)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseEventStepUpdate, this.uQc),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseEventNotifyType, this.GHu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseRecycleRaycastNotify, this
                .tPd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseComboNumChange, this
                .QHc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseActivityDataUpdate,
                this.GXc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapFollowerSkillCd, this
                .aed), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.wto),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnSlotUpdate, this.n3d)
    }
    OnBeforeShow(e) {
        e && (e = TowerDefenseEventController_1.TowerDefenseEventController.ProcessStatus, this.uQc(e), this
            .DesktopSkillPanel?.RefreshButtonByIsInBuild(!1), e = TowerDefenseEventController_1
            .TowerDefenseEventController.BuildTipsType, this.MobileSkillPanel?.RefreshButtonByTipsType(e))
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(2)
    }
    OnBeforeHide() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(2)
    }
    OnTick(e) {
        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetEntityPositions();
        this.gJu(i)
    }
    gJu(e) {
        let i = !1;
        if (e && 0 < e.length)
            for (const t of e)
                if (t.Distance <= this.fJu) {
                    i = !0;
                    break
                } this.CampsiteHpPanel.SetWarningItemActive(i)
    }
    OnRouletteViewVisibleChangedInner(e) {
        Info_1.Info.IsInTouch() && (e ? (this.BuildTipsPanel.HideBattleChildViewPanel(), this.MissionPanel
                .HideBattleChildViewPanel()) : (this.BuildTipsPanel.ShowBattleChildViewPanel(), this
                .MissionPanel.ShowBattleChildViewPanel()), this.MachineTipsPanel
            .RefreshMachineStateByRoulette(e))
    }
    async V6u() {
        ModelManager_1.ModelManager.TrapDefenseModel?.MapData.InitMapData(), this.MiniMap = await this
            .CreateChildPanel("DynActivityTowerMap", this.View.GetContentPanel(), TrapDefenseMiniMapPanel_1
                .TrapDefenseMiniMapPanel, !0, !0, 4)
    }
    async b6u() {
        this.MissionPanel = await this.CreateChildPanel("DynActivityTowerMission", this.View.GetContentPanel(),
            TrapDefenseMissionPanel_1.TrapDefenseMissionPanel, !0, !0, 5)
    }
    async j6u() {
        this.MachineSelectPanel = await this.CreateChildPanel("DynActivityTower", this.View.GetContentPanel(),
                TrapDefenseMachineSelectPanel_1.TrapDefenseMachineSelectPanel, !0, !0, 29), this
            .MachineSelectPanel.SetInterface(this.N6u)
    }
    async H6u() {
        this.PreparationPanel = await this.CreateChildPanel("DynActivityTowerEntrance", this.View
            .GetContentPanel(), TrapDefensePreparationPanel_1.TrapDefensePreparationPanel, !1, !1, 30)
    }
    async $6u() {
        this.FunctionalPanel = await this.CreateChildPanel("DynTowerTop", this.View.GetContentPanel(),
            TrapDefenseFunctionalPanel_1.TrapDefenseFunctionalPanel, !0, !1, 31)
    }
    async c7u() {
        this.CampsiteHpPanel = await this.CreateChildPanel("UiItem_TowerDefenseTips", this.View
        .GetContentPanel(), TrapDefenseCampsiteHpPanel_1.TrapDefenseCampsiteHpPanel, !0, !1, 32)
    }
    async Q6u() {
        this.BuildTipsPanel = await this.CreateChildPanel("DynActivityTowerOperate", this.View
        .GetContentPanel(), TrapDefenseBuildTipsPanel_1.TrapDefenseBuildTipsPanel, !0, !0, 33)
    }
    async Sju() {
        this.ComboPanel = await this.CreateChildPanel("UiItem_TowerDefenseCombo", this.View.GetContentPanel(),
            TrapDefenseComboPanel_1.TrapDefenseComboPanel, !1, !0, 34)
    }
    async rXc() {
        !Info_1.Info.IsInTouch() || this.MobileSkillPanel || await this.nXc()
    }
    async oXc() {
        Info_1.Info.IsInTouch() || this.DesktopSkillPanel || await this.sXc()
    }
    async nXc() {
        this.MobileSkillPanel = await this.CreateChildPanel("DynTowerDefenseSkill", this.View.GetContentPanel(),
            TrapDefenseMobileSkillPanel_1.TrapDefenseMobileSkillPanel, !0, !0, 37)
    }
    async sXc() {
        this.DesktopSkillPanel = await this.CreateChildPanel("DynTowerDefenseSkill", this.View
        .GetContentPanel(), TrapDefenseDesktopSkillPanel_1.TrapDefenseDesktopSkillPanel, !0, !0, 36)
    }
    async Xud() {
        this.MachineTipsPanel = await this.CreateChildPanel("UiItem_InsideIllustrationsPopup", this.View
            .GetContentPanel(), TrapDefenseMachineTipsPanel_1.TrapDefenseMachineTipsPanel, !1, !1, 35)
    }
    VKu() {
        ModelManager_1.ModelManager.TrapDefenseModel.BattleData.IsShopOpen ? ControllerHolder_1.ControllerHolder
            .TrapDefenseController.OpenTrapDefenseShopOpenTips(() => {
                this.PreparationPanel.ShowBattleChildViewPanel()
            }) : this.PreparationPanel.ShowBattleChildViewPanel()
    }
    jKu() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurrentBatchData(),
            e = (e && !StringUtils_1.StringUtils.IsBlank(e.ReadStageEnhanceTips) && this.FunctionalPanel
                .SetTips(e.ReadStageEnhanceTips), ModelManager_1.ModelManager.TrapDefenseModel
                ?.GetCurInstToLevelData()),
            i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetBatch();
        e?.IsBossWave(i) && ControllerHolder_1.ControllerHolder.TrapDefenseController
            .OpenTrapDefenseBossComingTips()
    }
    Yed() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurrentBatchData();
        e && !StringUtils_1.StringUtils.IsBlank(e.ReadStageEnhanceTips) && this.FunctionalPanel.HideTips()
    }
    RefreshSelectPanel() {
        this.MachineSelectPanel.RefreshMachineState()
    }
}
exports.TrapDefenseMainViewProxy = TrapDefenseMainViewProxy;
//# sourceMappingURL=TrapDefenseMainViewProxy.js.map
