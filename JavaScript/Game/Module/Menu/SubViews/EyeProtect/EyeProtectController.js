"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.EyeProtectController = exports.EYEPROTECT_ALL_DA_PATH = exports.EYEPROTECT_WEAK_DA_PATH = exports
    .EYEPROTECT_STRONG_DA_PATH = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
    GameSettingsUtils_1 = require("../../../../GameSettings/GameSettingsUtils"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiControllerBase_1 = require("../../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    EyeProtectViewModel_1 = require("./EyeProtectViewModel");
exports.EYEPROTECT_STRONG_DA_PATH =
    "/Game/Aki/Render/Data/BlueLightFilter/DA/DA_BlueLightFilter_ParameterA.DA_BlueLightFilter_ParameterA", exports
    .EYEPROTECT_WEAK_DA_PATH =
    "/Game/Aki/Render/Data/BlueLightFilter/DA/DA_BlueLightFilter_ParameterB.DA_BlueLightFilter_ParameterB", exports
    .EYEPROTECT_ALL_DA_PATH =
    "/Game/Aki/Render/Data/BlueLightFilter/ScreenBlueLightFilterSystemDataAsset.ScreenBlueLightFilterSystemDataAsset";
class EyeProtectController extends UiControllerBase_1.UiControllerBase {
    static OnRegisterNetEvent() {}
    static OnUnRegisterNetEvent() {}
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.LogOut, this.bBu)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.LogOut, this.bBu)
    }
    static async BuildViewModelAndOpen(e) {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("EyeProtectView", e)
    }
    static async OpenEyeProtectView() {
        return await this.H6d()
            .BuildComponentAndOpen()
    }
    static async CloseEyeProtectView() {
        await ControllerHolder_1.ControllerHolder.FilterSettingController.CloseViewAndReturnWorld()
    }
    static H6d() {
        return new EyeProtectViewModel_1.EyeProtectViewModel
    }
    static ApplyEyeProtectSetting() {
        var e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .EyeProtectionMode);
        GameSettingsUtils_1.GameSettingsUtils.ApplyEyeProtectionMode(e)
    }
    static SwitchFilter(e) {
        e ? (e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .ImageDisplayMode), GameSettingsUtils_1.GameSettingsUtils.ApplyImageDisplayMode(e)) : (UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.BlueLightFilter.Disable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.Tonemapper.BrightnessAndTextureDisable 1"))
    }
}
exports.EyeProtectController = EyeProtectController, (_a = EyeProtectController)
    .bBu = () => {
        _a.SwitchFilter(!1)
    }, EyeProtectController.Jze = e => {
        UiManager_1.UiManager.IsViewOpen("EyeProtectView") && UiManager_1.UiManager.CloseView("EyeProtectView")
    };
//# sourceMappingURL=EyeProtectController.js.map
