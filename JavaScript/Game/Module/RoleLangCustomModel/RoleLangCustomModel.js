"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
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
            for (const r of ModelManager_1.ModelManager.RoleModel.GetRoleList()) {
                var t = r.GetRoleId();
                this.ApplyPlayerVoice(t, this.Owp)
            }
            this.Owp = !0
        }
    }
    ApplyPlayerVoice(t, r = !1) {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(t);
        if (!StringUtils_1.StringUtils.IsBlank(o)) {
            var a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap);
            let e = "";
            r ? this.SetPlayerVoice(t, LanguageSystem_1.LanguageSystem.PackageAudio) : (e = a && a.has(t) ? a.get(t) : LanguageSystem_1.LanguageSystem.PackageAudio, AudioSystem_1.AudioSystem.SetStateByString(o, e))
        }
    }
    SetPlayerVoice(e, t) {
        var r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e),
            o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        StringUtils_1.StringUtils.IsBlank(r) || (o.set(e, t), AudioSystem_1.AudioSystem.SetStateByString(r, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, o))
    }
}
exports.RoleLangCustomModel = RoleLangCustomModel;
//# sourceMappingURL=RoleLangCustomModel.js.map