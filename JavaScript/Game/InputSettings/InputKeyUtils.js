"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputKeyUtils = void 0;
const Info_1 = require("../../Core/Common/Info"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    LocalStorage_1 = require("../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    InputSettingsManager_1 = require("./InputSettingsManager"),
    LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
class InputKeyUtils {
    static GetGamepadKeyIconPath(e) {
        e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetGamepadKeyConfig(e);
        return e ? Info_1.Info.IsPsGamepad() ? e.PsKeyIconPath : Info_1.Info.IsBackBoneGamepad() ? e
            .BackBoneKeyIconPath : Info_1.Info.IsNsProGamepad() ? e.NsKeyIconPath : e.KeyIconPath : ""
    }
    static GetGamepadKeyIconPathByType(e, a) {
        e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetGamepadKeyConfig(e);
        return e ? 3 === a || 4 === a ? e.PsKeyIconPath : 6 === a ? e.BackBoneKeyIconPath : 7 === a ? e
            .NsKeyIconPath : 2 === a ? e.KeyIconPath : "" : ""
    }
    static GetPcKeyIconPathByCurrentPlatform(e) {
        e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfig(e);
        if (e) return 4 === Info_1.Info.PlatformType ? e.MacKeyIconPath : InputSettingsManager_1
            .InputSettingsManager.CheckUseFrenchKeyboard && !StringUtils_1.StringUtils.IsBlank(e
                .FrenchKeyIconPath) ? e.FrenchKeyIconPath : LanguageKeyTransUtils_1.LanguageKeyTransUtils
            .GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang)
            .GetPcKeyIconPath(e)
    }
    static GetLastGamepadEnum() {
        return Info_1.Info.IsPs5Platform() ? 4 : LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1
            .ELocalStorageGlobalKey.LastGamepadEnum) ?? 2
    }
    static ConvertKeyToActionOrAxis(e, a) {
        return a && "Gamepad_LeftTriggerAxis" === e ? "Gamepad_LeftTrigger" : a && "Gamepad_RightTriggerAxis" ===
            e ? "Gamepad_RightTrigger" : a || "Gamepad_LeftTrigger" !== e ? a || "Gamepad_RightTrigger" !== e ? e :
            "Gamepad_RightTriggerAxis" : "Gamepad_LeftTriggerAxis"
    }
}
exports.InputKeyUtils = InputKeyUtils;
//# sourceMappingURL=InputKeyUtils.js.map
