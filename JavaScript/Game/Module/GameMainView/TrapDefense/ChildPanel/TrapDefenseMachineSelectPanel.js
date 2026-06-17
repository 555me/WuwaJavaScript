"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMachineSelectPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TDPlayerController_1 = require("../../../../KuroSimpleCombat/TD/TDPlayer/TDPlayerController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    TowerDefenseEventController_1 = require("../../../TowerDefenseEvent/TowerDefenseEventController"),
    LguiIntTween_1 = require("../../../Util/LguiIntTween"),
    TrapDefenseMachineSelectItem_1 = require("../ChildItem/TrapDefenseMachineSelectItem"),
    TrapDefenseMachineSelectSlider_1 = require("../ChildItem/TrapDefenseMachineSelectSlider"),
    TWEEN_NUM_INTERVAL = .01,
    TWEEN_MAX_TIME = .5;
class TrapDefenseMachineSelectPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.ItemList = [], this.CurrentSelectItem = void 0, this.MachineSelectInterface =
            void 0, this.TouchSlider = void 0, this.MoneyTween = void 0, this.MoneyText = void 0, this
            .LastMoneyNum = 0, this.SliderRecordLastSelectItem = void 0, this.SliderRecordDragSelectItem =
            void 0, this.Sequence = void 0, this.IsInPlotHud = !1, this.IsInitialized = !1, this.c9u = () => {
                this.PNd()
            }, this.RefreshMoneyText = () => {
                var e = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetGoldNum(),
                    t = Math.abs(e - this.LastMoneyNum);
                0 < t ? (t = Math.min(t * TWEEN_NUM_INTERVAL, TWEEN_MAX_TIME), this.MoneyTween.PlayTween(this
                    .LastMoneyNum, e, t)) : (this.MoneyTween.KillTween(), this.MoneyText.SetText(e
                .toString()));
                for (const i of this.ItemList) i.RefreshCoin()
            }, this.RefreshBuildText = () => {
                var e = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetTrapCount(),
                    t = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetMaxTrapCount();
                this.GetText(2)
                    ?.SetText(e + "/" + t)
            }, this.N8e = e => {
                !e.Data && ModelManager_1.ModelManager.TrapDefenseModel.BattleData.IsCanBuildMachine ? (e
                    .SetToggleState(0), this.aId(e)) : (this.NQu(e), e = this.ItemList.indexOf(e), this
                    .TouchSlider?.SetSliderValue(e, !1))
            }, this.DQc = () => {
                this.SliderRecordLastSelectItem = this.CurrentSelectItem, this.SliderRecordDragSelectItem = this
                    .CurrentSelectItem, this.MachineSelectInterface?.SliderPointerDown()
            }, this.CHs = e => {
                e = this.ItemList[e];
                e.SetToggleState(1), this.SliderRecordDragSelectItem?.SetToggleState(0), this
                    .SliderRecordDragSelectItem = e, this.MachineSelectInterface?.SliderValueChange(e.Data)
            }, this.UQc = () => {
                var e;
                this.SliderRecordDragSelectItem && (this.SliderRecordDragSelectItem.Data ? this
                        .SliderRecordLastSelectItem = this.SliderRecordDragSelectItem : (this
                            .SliderRecordDragSelectItem.SetToggleState(0), ModelManager_1.ModelManager
                            .TrapDefenseModel.BattleData.IsCanBuildMachine && this.aId(this
                                .SliderRecordDragSelectItem))), this.SliderRecordLastSelectItem && (this
                        .SliderRecordLastSelectItem !== this.CurrentSelectItem ? this.NQu(this
                            .SliderRecordLastSelectItem) : (this.SliderRecordLastSelectItem.SetToggleState(1),
                            e = this.ItemList.indexOf(this.SliderRecordLastSelectItem), this.TouchSlider
                            ?.SetSliderValue(e, !1))), this.SliderRecordDragSelectItem = void 0, this
                    .SliderRecordLastSelectItem = void 0, this.MachineSelectInterface?.SliderDragEnd()
            }, this.Xed = e => {
                this.MoneyText.SetText(e.toString()), this.LastMoneyNum = e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIItem]
        ]
    }
    async T$u(e) {
        var t = new TrapDefenseMachineSelectItem_1.TrapDefenseMachineSelectItem;
        t.ToggleClick = this.N8e, t.Index = this.ItemList.length, this.ItemList.push(t), await t
            .CreateThenShowByActorAsync(e.GetOwner())
    }
    async b$u() {
        var i = this.GetItem(0)
            .GetAttachUIChildren(),
            s = [];
        for (let e = 0, t = i.Num(); e < t; e++) {
            var r = i.Get(e);
            s.push(this.T$u(r))
        }
        await Promise.all(s)
    }
    async R$u() {
        var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBattleGoldToItemId(),
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e);
        await this.SetTextureAsync(e.IconSmall, this.GetTexture(3))
    }
    async jQu() {
        Info_1.Info.IsInTouch() ? (this.TouchSlider = new TrapDefenseMachineSelectSlider_1
                .TrapDefenseMachineSelectSlider, this.TouchSlider.SliderPointerDownNotify = this.DQc, this
                .TouchSlider.SliderValueChangeNotify = this.CHs, this.TouchSlider.SliderEndDragNotify = this
                .UQc, await this.TouchSlider.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.PNd()) : this.GetItem(4)
            ?.SetUIActive(!1)
    }
    InitializeTemp() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.LastMoneyNum =
            ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetGoldNum(), this.MoneyText = this.GetText(
                1), this.MoneyTween = new LguiIntTween_1.LguiIntTween, this.MoneyTween.UpdateTween = this.Xed
    }
    async InitializeAsync() {
        await Promise.all([this.b$u(), this.R$u(), this.jQu()])
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseOnSystemInfoNotify, this.c9u)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnSystemInfoNotify, this.c9u)
    }
    OnShowBattleChildViewPanel(e) {
        this.RefreshMachineState(), this._Hu(), this.aAd()
    }
    OnHideBattleChildViewPanel() {
        this.uHu()
    }
    OnTickBattleChildViewPanel(e) {
        for (const t of this.ItemList) t.Tick(e)
    }
    OnBeforeDestroy() {
        this.MoneyTween.Destroy(), this.Sequence.Clear()
    }
    _Hu() {
        ModelManager_1.ModelManager.TrapDefenseModel.BattleData.AddTreeVarUpdateDelegate(IQuest_1
                .ETrapDefenseSystemVarType.Gold, this.RefreshMoneyText), ModelManager_1.ModelManager
            .TrapDefenseModel.BattleData.AddTreeVarUpdateDelegate(IQuest_1.ETrapDefenseSystemVarType.TrapCount,
                this.RefreshBuildText), ModelManager_1.ModelManager.TrapDefenseModel.BattleData
            .AddTreeVarUpdateDelegate(IQuest_1.ETrapDefenseSystemVarType.MaxTrapCount, this.RefreshBuildText)
    }
    uHu() {
        ModelManager_1.ModelManager.TrapDefenseModel.BattleData.RemoveTreeVarUpdateDelegate(IQuest_1
                .ETrapDefenseSystemVarType.Gold, this.RefreshMoneyText), ModelManager_1.ModelManager
            .TrapDefenseModel.BattleData.RemoveTreeVarUpdateDelegate(IQuest_1.ETrapDefenseSystemVarType
                .TrapCount, this.RefreshBuildText), ModelManager_1.ModelManager.TrapDefenseModel.BattleData
            .RemoveTreeVarUpdateDelegate(IQuest_1.ETrapDefenseSystemVarType.MaxTrapCount, this.RefreshBuildText)
    }
    NQu(e) {
        this.xQc(e), this.BQc()
    }
    xQc(e) {
        e.Data && this.CurrentSelectItem !== e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "TowerDefenseBattle", 10, "触发机关键位输入", ["Pos", e.Index]), this.CurrentSelectItem && this
            .CurrentSelectItem.SetToggleState(0), this.CurrentSelectItem = e)
    }
    BQc() {
        this.CurrentSelectItem && this.CurrentSelectItem.Data && (this.CurrentSelectItem.Data.IsBuilding ? (
                TowerDefenseEventController_1.TowerDefenseEventController.HandleTowerDefenseSelect(this
                    .CurrentSelectItem.Index), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnPlayerFollowerEnableChange, !1)) : (TDPlayerController_1.TowerDefensePlayerController
                .HandleTowerFollowerSelect(this.CurrentSelectItem.Data.Id), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnPlayerFollowerEnableChange, !0)), this.MachineSelectInterface
            ?.SelectMachine(this.CurrentSelectItem.Data))
    }
    aId(e) {
        ControllerHolder_1.ControllerHolder.TrapDefenseController.OpenOrganDevelop(!0, void 0, e.Index)
    }
    aAd() {
        var e = UiManager_1.UiManager.IsViewShow("PlotViewHUD");
        this.SetMachineSelectCollapse(e)
    }
    PNd() {
        var e;
        this.TouchSlider && 0 < (e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                .GetSlotData())
            .length && this.TouchSlider.RefreshSliderMaxValue(e.length - 1)
    }
    SetInterface(e) {
        this.MachineSelectInterface = e
    }
    OnTowerDefenseStepUpdate(e) {
        2 === e ? this.nVd() : 1 !== e || this.IsInitialized ? this.CurrentSelectItem ? this
        .RefreshSlotState() : this.RefreshMachineState() : (this.IsInitialized = !0, this.nVd())
    }
    RefreshMachineState() {
        this.RefreshSlotState();
        var i = this.CurrentSelectItem?.Data?.Id ?? 0,
            s = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData();
        if (0 < s.length) {
            let e = -1,
                t = -1;
            for (const h of s) {
                var r = h.GetSlotData();
                if (r && (r.IsBuilding || -1 !== e || (e = h.GetIndex()), r.Id === i)) {
                    t = h.GetIndex();
                    break
                }
            } - 1 !== t ? this.ItemList[t].SetToggleState(1, !0) : -1 !== e && this.ItemList[e].SetToggleState(
                1, !0)
        }
        this.RefreshMoneyText(), this.RefreshBuildText()
    }
    nVd() {
        this.RefreshSlotState();
        var i = this.CurrentSelectItem?.Data?.Id ?? 0,
            s = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData();
        if (0 < s.length) {
            let e = -1,
                t = -1;
            for (const h of s) {
                var r = h.GetSlotData();
                if (r && !r.IsBuilding && (r.IsBuilding || -1 !== e || (e = h.GetIndex()), r.Id === i)) {
                    t = h.GetIndex();
                    break
                }
            } - 1 !== t ? this.ItemList[t].SetToggleState(1, !0) : -1 !== e && this.ItemList[e].SetToggleState(
                1, !0)
        }
    }
    RefreshMachineCdState(e) {
        for (const t of this.ItemList) t.Data?.Id === e && t.RefreshCd()
    }
    RefreshSlotState() {
        var i = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData();
        for (let e = 0, t = this.ItemList.length; e < t; e++) {
            var s, r = this.ItemList[e];
            e < i.length ? (s = i[e], r.SetActive(!0), r.Refresh(s.GetSlotData())) : (r.SetActive(!1), r
                .Refresh(void 0))
        }
    }
    SetMachineSelectCollapse(e) {
        this.IsInPlotHud !== e && ((this.IsInPlotHud = e) ? (this.Sequence.StopSequenceByKey("Normal", !1, !0),
            this.Sequence.PlaySequence("Collapse")) : (this.Sequence.StopSequenceByKey("Collapse", !1, !
            0), this.Sequence.PlaySequence("Normal")))
    }
}
exports.TrapDefenseMachineSelectPanel = TrapDefenseMachineSelectPanel;
//# sourceMappingURL=TrapDefenseMachineSelectPanel.js.map
