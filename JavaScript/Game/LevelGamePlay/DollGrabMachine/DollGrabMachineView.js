"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachineView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    ItemHintDefines_1 = require("../../Module/ItemHint/Data/ItemHintDefines"),
    ItemHintViewNew_1 = require("../../Module/ItemHint/Views/ItemHintViewNew"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    DollGrabMachineCaptionPanel_1 = require("./View/DollGrabMachineCaptionPanel"),
    DollGrabMachineMissionPanel_1 = require("./View/DollGrabMachineMissionPanel");
class DollGrabMachineView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.cG0 = void 0, this.TU0 = void 0, this.Kda = void 0, this.Xut = void 0, this
            .RU0 = void 0, this.LU0 = void 0, this.wU0 = void 0, this.bU0 = void 0, this.PNp = void 0, this
            .PU0 = void 0, this.AU0 = void 0, this.Z60 = void 0, this.e80 = void 0, this.WN0 = void 0, this
            .zuo = [], this.UU0 = e => {
                UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && UiManager_1.UiManager.CloseView(
                    "DollGrabMachineSeltView");
                var i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text");
                this.TU0?.SetText(i ?? "抓取"), this.cG0?.SetSelfInteractive(!1), this.AU0?.SetUIActive(!1),
                    TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                    "DollGrabMachineCountDownView"), UiManager_1.UiManager.OpenView(
                        "DollGrabMachineCountDownView"), this.WN0 = e, EventSystem_1.EventSystem.Once(
                        EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown, this.KN0)
            }, this.KN0 = () => {
                UiManager_1.UiManager.CloseView("DollGrabMachineCountDownView"), this.WN0?.(), this.WN0 =
                    void 0, this.cG0?.SetSelfInteractive(!0), this.wU0?.SetValue(1), this.bU0?.SetValue(0), this
                    .PNp?.SetUIActive(!0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                        .OnDollGrabMachineClawStateStart, this.mG0) || EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.OnDollGrabMachineClawStateStart, this.mG0)
            }, this.$Rf = (e, i) => {}, this.bOi = (e, i) => {
                e === InputMappingsDefine_1.actionMappings.Ui方向上 ? ControllerHolder_1.ControllerHolder
                    .DollGrabMachineController.OnClickMoveInput("向前移动", i) : e === InputMappingsDefine_1
                    .actionMappings.Ui方向下 ? ControllerHolder_1.ControllerHolder.DollGrabMachineController
                    .OnClickMoveInput("向后移动", i) : e === InputMappingsDefine_1.actionMappings.Ui方向左 ?
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickMoveInput("向左移动", i) :
                    e === InputMappingsDefine_1.actionMappings.Ui方向右 && ControllerHolder_1.ControllerHolder
                    .DollGrabMachineController.OnClickMoveInput("向右移动", i), Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("DollGrabMachine", 93, "[input] OnInput", ["ActionName", e], ["ActionType", i
                        .toString()
                    ])
            }, this.DU0 = () => {
                ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsGameplayReady ?
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickGrab() :
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickStart()
            }, this.xU0 = e => {
                switch (e) {
                    case "TimeUp":
                        UiManager_1.UiManager.OpenView("DollGrabMachineTimeUpView"), TimerSystem_1.TimerSystem
                            .Delay(() => {
                                UiManager_1.UiManager.CloseView("DollGrabMachineTimeUpView"), UiManager_1
                                    .UiManager.OpenView("DollGrabMachineSeltView")
                            }, 1500);
                        break;
                    case "GetAll":
                        UiManager_1.UiManager.OpenView("DollGrabMachineGetAllView"), TimerSystem_1.TimerSystem
                            .Delay(() => {
                                UiManager_1.UiManager.CloseView("DollGrabMachineGetAllView"), UiManager_1
                                    .UiManager.OpenView("DollGrabMachineSeltView")
                            }, 1500);
                        break;
                    case "Exit":
                        TimerSystem_1.TimerSystem.Delay(() => {
                            UiManager_1.UiManager.OpenView("DollGrabMachineSeltView")
                        }, 1500)
                }
                UiManager_1.UiManager.IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager
                    .CloseView("DollGrabFloatCountDownView"), this.PNp?.SetUIActive(!1)
            }, this.dG0 = () => {
                UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") && UiManager_1.UiManager.CloseView(
                    "DollGrabMachineSeltView");
                var e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_InsertCoin_Text");
                this.TU0?.SetText(e ?? "投币"), this.AU0?.SetUIActive(!0)
            }, this.mG0 = e => {
                switch (e) {
                    case 1:
                    case 4:
                        this.cG0?.SetSelfInteractive(!1);
                        break;
                    case 0:
                        this.cG0?.SetSelfInteractive(!0)
                }
            }, this.gG0 = e => {
                e ? (e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_ReleaseClaw_Text"),
                    this.TU0?.SetText(e ?? "松开")) : (e = ConfigManager_1.ConfigManager.TextConfig
                    .GetMultiTextByKey("Btn_GrabDoll_Text"), this.TU0?.SetText(e ?? "抓取"))
            }, this.t80 = e => {
                this.Z60?.SetUIActive(!0), this.e80?.SetText(`+${(e/1e3).toString()}s`), TimerSystem_1
                    .TimerSystem.Delay(() => {
                        this.Z60?.SetUIActive(!1)
                    }, 1e3)
            }, this.GU0 = (e, i) => {
                var t = new ItemHintViewNew_1.ItemHintViewNewData,
                    i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(i);
                if (i && 0 < i.size)
                    for (var [n, s] of i) this.zuo.push({
                        ItemId: n,
                        Count: s
                    });
                UiManager_1.UiManager.IsViewOpen("ItemHintViewNew") || (t.CheckPriorNext = () => 0 < this.zuo
                    .length, t.ShiftPriorItem = () => {
                        var e = this.zuo.shift(),
                            i = new ItemHintDefines_1.ItemRewardInfo,
                            e = (i.ItemId = e.ItemId, i.ItemCount = e.Count, ConfigManager_1.ConfigManager
                                .InventoryConfig.GetItemConfigData(e.ItemId));
                        return i.Quality = e.QualityId, i
                    }, UiManager_1.UiManager.OpenView("ItemHintViewNew", t))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISliderComponent],
            [8, UE.UISliderComponent],
            [9, UE.UIItem],
            [10, UE.UIArtText],
            [11, UE.UIArtText],
            [12, UE.UIItem],
            [13, UE.UIArtText],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.DU0]
        ]
    }
    async OnBeforeStartAsync() {
        this.Kda = new DollGrabMachineCaptionPanel_1.DollGrabMachineCaptionPanel, this.Xut =
            new DollGrabMachineMissionPanel_1.DollGrabMachineMissionPanel, this.Z60 = this.GetItem(12), this
            .e80 = this.GetArtText(13), await Promise.all([this.Kda.CreateByActorAsync(this.GetItem(0)
                .GetOwner()), this.Xut.CreateByActorAsync(this.GetItem(5)
                .GetOwner())])
    }
    OnBeforeShow() {
        var e;
        this.AddEventListener(), (ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ?
                (this.RU0 = this.GetArtText(10), this.RU0?.SetText("0"), this.LU0 = this.GetArtText(11), this
                    .LU0?.SetText("0"), this.GetItem(11)) : (this.Xut?.SetLeaveDollCount(ControllerHolder_1
                    .ControllerHolder.DollGrabMachineController.LeaveDollCount), this.GetItem(9)))
            .SetUIActive(!1), this.TU0 = this.GetText(2), this.cG0 = this.GetButton(1), ControllerHolder_1
            .ControllerHolder.DollGrabMachineController.IsGameplayReady ? (e = ConfigManager_1.ConfigManager
                .TextConfig.GetMultiTextByKey("Btn_GrabDoll_Text"), this.TU0?.SetText(e ?? "抓取")) : (e =
                ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Btn_InsertCoin_Text"), this.TU0
                ?.SetText(e ?? "投币")), this.AU0 = this.GetItem(3), this.PU0 = this.GetText(4), this.PU0
            ?.SetText(ControllerHolder_1.ControllerHolder.DollGrabMachineController.PlayCost.toString()), this
            .AU0?.SetUIActive(!0), this.wU0 = this.GetSlider(7), this.bU0 = this.GetSlider(8), this.wU0
            ?.SetValue(1), this.bU0?.SetValue(0), this.PNp = this.GetItem(14), this.PNp?.SetUIActive(!1), this
            .Z60?.SetUIActive(!1)
    }
    OnBeforeHide() {
        this.RemoveEventListener(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnDollGrabMachineStartCoolDown, this.UU0) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnDollGrabMachineStartCoolDown, this.UU0), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnDollGrabMachineEnd, this.xU0) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnDollGrabMachineEnd, this.xU0), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnDollGrabMachineRestart, this.dG0) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart, this.dG0), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnDollGrabMachineClawStateStart, this.mG0) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart, this.mG0), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged, this.gG0) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged,
                this.gG0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnDollGrabMachineRemainingTimeAdd, this.t80) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnDollGrabMachineRemainingTimeAdd, this.t80), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.OnDollGrabMachineGrabDoll, this.GU0) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll, this.GU0), UiManager_1.UiManager
            .IsViewOpen("DollGrabFloatCountDownView") && UiManager_1.UiManager.CloseView(
                "DollGrabFloatCountDownView"), UiManager_1.UiManager.IsViewOpen("DollGrabMachineSeltView") &&
            UiManager_1.UiManager.CloseView("DollGrabMachineSeltView")
    }
    OnTick(e) {
        var i;
        !TickSystem_1.TickSystem.IsPaused && this.wU0 && this.bU0 && ControllerHolder_1.ControllerHolder
            .DollGrabMachineController.IsGameplayReady && (i = ControllerHolder_1.ControllerHolder
                .DollGrabMachineController.RemainingTime / ControllerHolder_1.ControllerHolder
                .DollGrabMachineController.RemainingTimeLimit, this.wU0?.SetValue(i), this.bU0?.SetValue(i -
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.AddRemainingTime /
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.RemainingTimeLimit))
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown, this.UU0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd, this.xU0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart, this.dG0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart, this.mG0),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged, this
                .gG0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd,
                this.t80), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll,
                this.GU0), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.NavigationTopDown, this.$Rf), InputDistributeController_1
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight, this
                .$Rf), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Ui方向上, this.bOi), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.Ui方向下, this.bOi), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Ui方向右, this.bOi)
    }
    RemoveEventListener() {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .NavigationTopDown, this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.NavigationLeftRight, this.$Rf), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上, this.bOi),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Ui方向下, this.bOi), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.bOi)
    }
}
exports.DollGrabMachineView = DollGrabMachineView;
//# sourceMappingURL=DollGrabMachineView.js.map
