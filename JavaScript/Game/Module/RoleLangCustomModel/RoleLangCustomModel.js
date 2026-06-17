"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfirmBoxController_1 = require("../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
class RoleLangCustomModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.RoleViewRoleId = 0, this.WDp = !1, this.KDp = !1, this.Jh0 = new Map, this
            .Zh0 = !1, this.el0 = !1, this.tl0 = () => {
                this.el0 = !0;
                var e, o, r, a, t, n = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map,
                    i = [];
                for ([e, o] of n) {
                    var l = new Protocol_1.Aki.Protocol.Lo0;
                    l.Q6n = e, l.d9p = o, i.push(l)
                }
                for ([r] of this.Jh0) n.has(r) || ((a = new Protocol_1.Aki.Protocol.Lo0)
                    .Q6n = r, t = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(
                        LanguageSystem_1.LanguageSystem.PackageAudio), a.d9p = t, this.SetPlayerVoice(r, t,
                        !1), i.push(a));
                ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(i)
            }, this.il0 = () => {
                this.el0 = !0;
                for (var [e, o] of this.Jh0) this.SetPlayerVoice(e, o, !1)
            }, this.QDp = () => {
                this.WDp = !0
            }
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, this.QDp), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, this.QDp), !0
    }
    GetRoleList() {
        return ModelManager_1.ModelManager.RoleModel.GetRoleList()
            .filter(e => {
                e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e.GetRoleId());
                return !StringUtils_1.StringUtils.IsBlank(e)
            })
    }
    GetCanSetCustom() {
        return this.WDp
    }
    GetStartLoadingInited() {
        return this.KDp
    }
    ApplyPlayerVoiceAll(e, o = 0) {
        if (this.GetCanSetCustom()) {
            for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList() ?? []) this.ApplyPlayerVoice(
                r.Id, this.KDp);
            this.KDp = !0
        }
    }
    GetServerVoiceData(e) {
        this.Jh0.clear();
        for (const o of e) this.Jh0.set(o.Q6n, o.u9p);
        this.Zh0 = !0
    }
    CheckServerVoiceDataSame() {
        if (!(this.el0 || this.Zh0 && 0 === this.Jh0.size)) {
            var e, r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .RoleVoiceMap) ?? new Map;
            let o = !1;
            if (!o)
                for (var [a, t] of this.Jh0) {
                    let e = a;
                    if (ModelManager_1.ModelManager.RoleModel.IsMainRole(a) && (e = ModelManager_1.ModelManager
                            .PlayerInfoModel.GetPlayerGender()), !r.has(e)) {
                        o = !0;
                        break
                    }
                    if (LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(t)
                        .LanguageType !== t) {
                        o = !0;
                        break
                    }
                }
            o && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508))
                .FunctionMap.set(1, this.tl0), e.FunctionMap.set(2, this.il0), ConfirmBoxController_1
                .ConfirmBoxController.ShowConfirmBoxNew(e))
        }
    }
    async RequestServerVoiceData() {
        this.Zh0 || await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerVoiceLanguage()
    }
    ApplyPlayerVoice(r, a = !1, e = !1) {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(r);
        if (!StringUtils_1.StringUtils.IsBlank(t)) {
            t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap);
            if (e) this.SetPlayerVoice(r, LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(
                LanguageSystem_1.LanguageSystem.PackageAudio), !1);
            else {
                let e = r,
                    o = (ModelManager_1.ModelManager.RoleModel.IsMainRole(r) && (e = ModelManager_1.ModelManager
                        .PlayerInfoModel.GetPlayerGender()), 0);
                o = t && t.has(e) ? t.get(e) : LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(
                        LanguageSystem_1.LanguageSystem.PackageAudio), this.SetPlayerVoice(r, o, a), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Role", 77, "PlayerVoice 切换语音", ["roleId", r], [
                        "languageCode", o
                    ])
            }
        }
    }
    SetPlayerVoice(o, r, a = !0) {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(o),
            n = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RoleVoiceMap) ?? new Map;
        if (!StringUtils_1.StringUtils.IsBlank(t)) {
            let e = o;
            ModelManager_1.ModelManager.RoleModel.IsMainRole(o) && (e = ModelManager_1.ModelManager
                .PlayerInfoModel.GetPlayerGender());
            var i = void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o, !0) || ModelManager_1
                .ModelManager.RoleModel.IsMainRole(o),
                r = (i && n.set(e, r), LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(r)),
                t = (AudioSystem_1.AudioSystem.SetStateByString(t, r.AudioCode), i && LocalStorage_1
                    .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, n),
                    new Protocol_1.Aki.Protocol.Lo0);
            t.Q6n = o, t.d9p = this.GetRoleLangType(o), a && ControllerHolder_1.ControllerHolder.RoleController
                .RequestPlayerRoleVoiceSet([t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RoleLangCustomRefresh, o)
        }
    }
    GetRoleLangType(e) {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e);
        if (StringUtils_1.StringUtils.IsBlank(o)) return LanguageSystem_1.LanguageSystem
            .GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
        o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ??
            new Map;
        let r = e;
        ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && (r = ModelManager_1.ModelManager.PlayerInfoModel
            .GetPlayerGender());
        e = o.get(r) ?? -1;
        return -1 === e ? LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1
            .LanguageSystem.PackageAudio) : e
    }
    async UploadAllPlayerVoiceLanguage() {
        var e, o, r = [];
        for ([e, o] of LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .RoleVoiceMap) ?? new Map) {
            var a = new Protocol_1.Aki.Protocol.Lo0;
            a.Q6n = e, a.d9p = o, r.push(a)
        }
        await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(r)
    }
    CheckIsDownloadComplete(e, o) {
        return !0
    }
}
exports.RoleLangCustomModel = RoleLangCustomModel;
//# sourceMappingURL=RoleLangCustomModel.js.map
