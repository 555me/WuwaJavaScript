"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonKeySettingPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    InputKeyUtils_1 = require("../../../InputSettings/InputKeyUtils"),
    InputSettingsController_1 = require("../../../InputSettings/InputSettingsController"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxController_1 = require("../../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    PsGamepadItem_1 = require("../../Menu/KeySettingsView/PsGamepadItem"),
    XboxGamepadItem_1 = require("../../Menu/KeySettingsView/XboxGamepadItem"),
    MenuDefine_1 = require("../../Menu/MenuDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    KeySettingDefine_1 = require("../KeySettingDefine"),
    KeySettingPanelBase_1 = require("../KeySettingPanelBase"),
    KeySettingViewModel_1 = require("../KeySettingViewModel"),
    CommonKeySettingRowsPanel_1 = require("./CommonKeySettingRowsPanel");
class CommonKeySettingPanel extends KeySettingPanelBase_1.KeySettingPanelBase {
    constructor() {
        super(...arguments), this.vIa = void 0, this.vxi = void 0, this.pxi = void 0, this.Mxi = void 0, this
            .rzu = void 0, this.ozu = void 0, this.m2n = void 0, this.Exi = () => {
                1 === KeySettingViewModel_1.KeySettingViewModel.InputControllerType ? KeySettingViewModel_1
                    .KeySettingViewModel.InputControllerType = 2 : 2 === KeySettingViewModel_1
                    .KeySettingViewModel.InputControllerType && (KeySettingViewModel_1.KeySettingViewModel
                        .InputControllerType = 1), this.bl(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.FinishGuideStepByEvent, MenuDefine_1.STOP_GUIDE_TAG)
            }, this.yxi = () => {
                1 === KeySettingViewModel_1.KeySettingViewModel.InputControllerType ? KeySettingViewModel_1
                    .KeySettingViewModel.InputControllerType = 2 : 2 === KeySettingViewModel_1
                    .KeySettingViewModel.InputControllerType && (KeySettingViewModel_1.KeySettingViewModel
                        .InputControllerType = 1), this.bl(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.FinishGuideStepByEvent, MenuDefine_1.STOP_GUIDE_TAG)
            }, this.Ixi = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(179);
                e.FunctionMap.set(2, () => {
                    KeySettingViewModel_1.KeySettingViewModel.ResetSettings(), InputSettingsController_1
                        .InputSettingsController.InputSettingUpdateRequest(!1), this.bl()
                }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.Prh = () => {
                UiManager_1.UiManager.OpenView("OperationPreferencesView")
            }, this.TZa = () => {
                1 === KeySettingViewModel_1.KeySettingViewModel.CurrentDeviceType && (KeySettingViewModel_1
                    .KeySettingViewModel.IsEditing && KeySettingViewModel_1.KeySettingViewModel
                    .ExternalFinishEditKey(), this.bl())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIButtonComponent],
            [16, UE.UIButtonComponent],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Exi],
            [1, this.yxi],
            [9, this.Ixi],
            [14, this.Ixi],
            [15, this.Prh],
            [16, this.Prh]
        ]
    }
    async OnBeforeStartAsync() {
        this.vxi = new PsGamepadItem_1.PsGamepadItem, this.pxi = new XboxGamepadItem_1.XboxGamepadItem, this
            .rzu = new CommonKeySettingRowsPanel_1.CommonKeySettingRowsPanel, this.ozu =
            new CommonKeySettingRowsPanel_1.CommonKeySettingRowsPanel;
        var e = [];
        e.push(this.vxi.CreateByResourceIdAsync("UiItem_HandleSetPs", this.GetItem(10))), e.push(this.pxi
                .CreateByResourceIdAsync("UiItem_HandleSetXBox", this.GetItem(10))), e.push(this.rzu
                .CreateByActorAsync(this.GetItem(6)
                    .GetOwner())), e.push(this.ozu.CreateByActorAsync(this.GetItem(5)
                .GetOwner())), this.m2n = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(7)),
            await Promise.all(e)
    }
    OnStart() {
        this.bl(), this.Fxi(), this.Rka(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnDeviceLangChange, this.TZa), this.GetItem(17)
            ?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDeviceLangChange, this.TZa)
    }
    OnWaitKeySetting() {}
    OnBeforeBeginEditKey() {
        this.rzu?.StopScroll(), this.ozu?.StopScroll()
    }
    OnBeginEditKey() {
        this.vIa?.SetAllKeyDisable(), this.Fxi("EditKey_Text")
    }
    OnFinishEditKey() {
        this.Fxi()
    }
    OnKeyChange(e, t) {}
    OnKeySelected(e) {}
    OnKeyHover(e) {
        1 !== KeySettingViewModel_1.KeySettingViewModel.InputControllerType && (this.Mxi = e) && (e = e
                .GetDisplayKeyName(KeySettingViewModel_1.KeySettingViewModel.InputControllerType)) ? this.vIa
            ?.SetKeysEnable(e) : this.vIa?.SetAllKeyDisable()
    }
    OnKeyUnHover(e) {
        1 !== KeySettingViewModel_1.KeySettingViewModel.InputControllerType && this.Mxi && this.Mxi.ConfigId !==
            e?.ConfigId || this.vIa?.SetAllKeyDisable()
    }
    bl() {
        this.jxi(), this.Wxi(), this.Kxi()
    }
    jxi() {
        var e = KeySettingDefine_1.keySettingDeviceInfoRecord[KeySettingViewModel_1.KeySettingViewModel
            .CurrentDeviceType];
        e && (e = e.NameTextId, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e), 1 ===
            KeySettingViewModel_1.KeySettingViewModel.CurrentDeviceType ? (this.GetButton(0)
                ?.SetSelfInteractive(!1), this.GetButton(1)
                ?.SetSelfInteractive(!0)) : (this.GetButton(0)
                ?.SetSelfInteractive(!0), this.GetButton(1)
                ?.SetSelfInteractive(!1)))
    }
    Wxi() {
        switch (KeySettingViewModel_1.KeySettingViewModel.InputControllerType) {
            case 1:
                this.Pn1();
                break;
            case 2:
                this.xn1()
        }
    }
    Kxi() {
        var e;
        (2 === KeySettingViewModel_1.KeySettingViewModel.InputControllerType ? (e = InputKeyUtils_1
            .InputKeyUtils.GetLastGamepadEnum(), Info_1.Info.CheckIsPsGamepad(e) ? (this.vIa = this.vxi,
                this.vxi?.SetActive(!0), this.pxi) : (this.vIa = this.pxi, this.pxi?.SetActive(!0), this
                .vxi)) : (this.vIa = void 0, this.vxi?.SetActive(!1), this.pxi))
        ?.SetActive(!1)
    }
    Pn1() {
        this.rzu?.Refresh(KeySettingViewModel_1.KeySettingViewModel.GetKeySettingDataList(),
                KeySettingViewModel_1.KeySettingViewModel.InputControllerType), this.rzu?.SetActive(!0), this
            .ozu?.SetActive(!1), this.GetItem(4)
            ?.SetUIActive(!0), this.GetItem(3)
            ?.SetUIActive(!1), this.GetButton(9)
            ?.RootUIComp.SetUIActive(!0), this.GetButton(15)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(16)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(!1)
    }
    xn1() {
        this.ozu?.Refresh(KeySettingViewModel_1.KeySettingViewModel.GetKeySettingDataList(),
                KeySettingViewModel_1.KeySettingViewModel.InputControllerType), this.ozu?.SetActive(!0), this
            .rzu?.SetActive(!1);
        var e = Info_1.Info.IsHomeConsolePlatform(),
            t = InputKeyUtils_1.InputKeyUtils.GetLastGamepadEnum(),
            t = Info_1.Info.CheckIsBackBoneGamepad(t),
            e = e || t;
        this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!0), this.GetButton(9)
            ?.RootUIComp.SetUIActive(!e), this.GetButton(15)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(16)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(e)
    }
    Fxi(e) {
        StringUtils_1.StringUtils.IsEmpty(e) ? (this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!0), this.m2n.StopCurrentSequence()) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(8), e), this.GetItem(7)
            ?.SetUIActive(!0), this.GetItem(11)
            ?.SetUIActive(!1), this.m2n.PlayLevelSequenceByName("Start"))
    }
    Rka() {
        var e = Info_1.Info.IsHomeConsolePlatform(),
            t = Info_1.Info.IsMobileInputModel() && Info_1.Info.IsInGamepad(),
            t = (this.GetButton(0)
                ?.RootUIComp.SetUIActive(!e && !t), this.GetButton(1)
                ?.RootUIComp.SetUIActive(!e && !t), InputKeyUtils_1.InputKeyUtils.GetLastGamepadEnum()),
            t = Info_1.Info.IsInGamepad() && Info_1.Info.CheckIsBackBoneGamepad(t),
            e = e || t;
        this.GetItem(12)
            ?.SetUIActive(!e)
    }
}
exports.CommonKeySettingPanel = CommonKeySettingPanel;
//# sourceMappingURL=CommonKeySettingPanel.js.map
