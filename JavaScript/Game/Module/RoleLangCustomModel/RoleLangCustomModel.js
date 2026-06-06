"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager");
class RoleLangCustomModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Gwp = !1, this.Owp = !1, this.Fwp = () => {
            this.Gwp = !0
        }
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, this.Fwp), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, this.Fwp), !0
    }
    GetCanSetCustom() {
        return this.Gwp
    }
    GetStartLoadingInited() {
        return this.Owp
    }
    ApplyPlayerVoiceAll(e) {
        if (this.GetCanSetCustom()) {
            for (const o of ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? []) this.ApplyPlayerVoice(o.Id, this.Owp);
            this.Owp = !0
        }
    }
    ApplyPlayerVoice(o, t = !1) {
        var r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(o);
        if (!StringUtils_1.StringUtils.IsBlank(r)) {
            var a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap);
            let e = "";
            t ? this.SetPlayerVoice(o, LanguageSystem_1.LanguageSystem.PackageAudio) : (e = a && a.has(o) ? a.get(o) : LanguageSystem_1.LanguageSystem.PackageAudio, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 77, "PlayerVoice 切换语音", ["roleId", o], ["languageCode", e]), AudioSystem_1.AudioSystem.SetStateByString(r, e))
        }
    }
    SetPlayerVoice(e, o) {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e),
            r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 77, "SetPlayerVoice 切换语音", ["roleId", e], ["languageCode", o]), StringUtils_1.StringUtils.IsBlank(t) || (r.set(e, o), AudioSystem_1.AudioSystem.SetStateByString(t, o), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, r))
    }
}
exports.RoleLangCustomModel = RoleLangCustomModel;
//# sourceMappingURL=RoleLangCustomModel.js.map