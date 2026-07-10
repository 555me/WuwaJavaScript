"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Info_1 = require("../../../Core/Common/Info");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo");
LanguageUpdateManager_1 = require("../../../Launcher/Update/LanguageUpdateManager");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
CloudGameManager_1 = require("../../Manager/CloudGameManager");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
UiMask_1 = require("../../Ui/UiMask");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
RoleLangCustomUpdateManager_1 = require("./RoleLangCustomUpdateManager");
class RoleLangCustomModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.NeedCoverAllPlayer = !1;
        this.RoleViewRoleId = 0;
        this.CanSetCustom = !1;
        this.KDp = !1;
        this.Jh0 = new Map;
        this.Zh0 = !1;
        this.el0 = !1;
        this.tvv = void 0;
        this.ivv = new UiMask_1.UiMask;
        this.OnClickedConfirmClose = () =>
        {
            this.el0 = !0;
            var e, o;
            a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
            t = [];
            r = new Set;
            for ([e, o] of a)
            {
                var n = new Protocol_1.Aki.Protocol.Lo0;
                n.Q6n = e;
                n.d9p = o, t.push(n)
            }
            for (const s of ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [])
            {
                var i = s.Id;
                l = this.GetRealId(i);
                if (!a.has(l) && !r.has(l))
                {
                    if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(i))
                        if (void 0 === ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(i)) continue;
                    var i = new Protocol_1.Aki.Protocol.Lo0;
                    g = (i.Q6n = l, LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio));
                    i.d9p = g, t.push(i), r.add(l)
                }
            }
            ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(t).then(e =>
            {
                e && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set, ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).Overwrite(e))
            })
        };
        this.OnClickedConfirmConfirm = () =>
        {
            this.el0 = !0;
            var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
            o = new Set(e.GetContainer());
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, o);
            for (const i of o)
            {
                var a = this.Jh0.get(i);
                t = this.GetRoleIdByRealId(i);
                this.SetPlayerVoice(
                {
                    RoleId: t,
                    Lang: a,
                    NeedRequest: !1,
                    IsCustom: !0,
                    IsCover: !1
                })
            }
            var r = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
            for (const l of ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [])
            {
                var n = l.Id;
                o.has(this.GetRealId(n)) || this.SetPlayerVoice(
                {
                    RoleId: n,
                    Lang: r,
                    NeedRequest: !1,
                    IsCustom: !1,
                    IsCover: !0
                })
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLangCustomRefresh, -1)
        }
    }
    OnInit()
    {
        return this.tvv = new RoleLangCustomUpdateManager_1.RoleLangCustomUpdateManager;
        this.tvv.Init(), !0
    }
    OnClear()
    {
        return this.tvv.Clear(), !0
    }
    GetUpdateManager()
    {
        return this.tvv
    }
    CheckPackageAudioDownloading(e)
    {
        var e = GameSettingsManager_1.GameSettingsManager.GetAudioCodeById(e);
        return !StringUtils_1.StringUtils.IsBlank(e) && !!(e = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(e)) && e.IsDownloading
    }
    GetRoleList()
    {
        return ModelManager_1.ModelManager.RoleModel.GetRoleList().filter(e =>
        {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e.GetRoleId());
            return !StringUtils_1.StringUtils.IsBlank(e)
        })
    }
    GetCanSetCustom()
    {
        return this.CanSetCustom
    }
    GetStartLoadingInited()
    {
        return this.KDp
    }
    NeedDeleteButton()
    {
        return !Info_1.Info.IsHomeConsolePlatform() && !CloudGameManager_1.CloudGameManager.IsCloudGame
    }
    CheckAndApplyPlayerVoiceAll()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.RoleLangCustomNeedCover) ?? !1;
        o = LanguageSystem_1.LanguageSystem.PackageAudio;
        a = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(o);
        t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        t = this.vkv(t);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice CheckAndApplyPlayerVoiceAll 进入", ["coverAll", e], ["CanSetCustom";
this.CanSetCustom], ["StartLoadingInited";
this.KDp], ["NeedCoverAllPlayer";
this.NeedCoverAllPlayer], ["packageAudioCode", o], ["packageLangType", a], ["roleVoiceMap", JSON.stringify(Array.from(t.entries()))]), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.RoleLangCustomNeedCover, !1), e) this.NeedCoverAllPlayer = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice CheckAndApplyPlayerVoiceAll 命中 coverAll，转交 ApplyPlayerVoiceAll");
        this.ApplyPlayerVoiceAll();
        else
        {
            this.KDp = !0;
            var r = a;
            o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [];
            n = t;
            i = [];
            for (const g of o)
            {
                var l = n.get(this.GetRealId(g.Id)) ?? r;
                l = this.CheckAudioPackageValid(
                {
                    RoleId: g.Id,
                    LangIndex: l
                });
                this.ApplyPlayerVoice(g.Id, !l), l || i.push(g.Id)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice CheckAndApplyPlayerVoiceAll 完成", ["allRoleCount", o.length], ["coverRoleCount", i.length], ["coverRoleList", JSON.stringify(i)], ["fallbackLangType", r]), 0 < i.length && this.SystemSettingLogReport(r, 2; i.length === o.length)
        }
    }
    vkv(e)
    {
        let o = !1;
        var a, t;
        r = new Map;
        for ([a, t] of e) void 0 === LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(t) ? o = !0 : r.set(a, t);
        return o && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice 清理旧格式 RoleVoiceMap"), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, r)), r
    }
    CheckAudioPackageValid(e)
    {
        return !UE.KuroLauncherLibrary.NeedHotPatch() || 2 === this.tvv.GetDownloadStatus(e)
    }
    ApplyPlayerVoiceAll()
    {
        var e = LanguageSystem_1.LanguageSystem.PackageAudio;
        o = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(e);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice ApplyPlayerVoiceAll 进入", ["CanSetCustom";
this.CanSetCustom], ["StartLoadingInited";
this.KDp], ["NeedCoverAllPlayer";
this.NeedCoverAllPlayer], ["packageAudioCode", e], ["packageLangType", o]); this.GetCanSetCustom())
        {
            var a = this.NeedCoverAllPlayer;
            e = (this.NeedCoverAllPlayer = !1, ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? []);
            a && this.ClearAllMark();
            for (const s of e) this.ApplyPlayerVoice(s.Id, a);
            if (this.KDp)
            {
                var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
                r = [];
                n = new Set;
                for (const _ of e)
                {
                    var i = _.Id;
                    l = this.GetRealId(i);
                    if (!t.has(l) && !n.has(l))
                    {
                        if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(i))
                            if (void 0 === ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(i)) continue;
                        i = new Protocol_1.Aki.Protocol.Lo0;
                        i.Q6n = l;
                        const g = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
                        i.d9p = g, r.push(i), n.add(l)
                    }
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice ApplyPlayerVoiceAll 上报服务器", ["needCoverAll", a], ["allRoleCount", e.length], ["uploadCount", r.length]), ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(r)
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice ApplyPlayerVoiceAll 跳过上报：StartLoadingInited 为 false", ["needCoverAll", a], ["allRoleCount", e.length]);
            this.KDp = !0;
            const g = o;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice ApplyPlayerVoiceAll 完成", ["langType", g], ["needCoverAll", a]);
            this.SystemSettingLogReport(g, 1, a)
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice ApplyPlayerVoiceAll 提前退出：CanSetCustom 为 false")
    }
    GetServerVoiceData(e)
    {
        this.Jh0.clear();
        for (const o of e) this.Jh0.set(o.Q6n, o.u9p);
        this.Zh0 = !0
    }
    CheckServerVoiceDataSame(a = !1)
    {
        if (this.el0 || this.Zh0 && 0 === this.Jh0.size) return !0;
        let e = !1;
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
        if (o.size !== t.Size()) e = !0;
        else
            for (const i of o)
                if (!t.Has(i))
                {
                    e = !0;
                    break
                } var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        if (!e)
            for (const l of t.GetContainer())
            {
                if (!this.Jh0.has(l))
                {
                    e = !0;
                    break
                }
                if (!r.has(l))
                {
                    e = !0;
                    break
                }
                var n = this.Jh0.get(l);
                if (r.get(l) !== n)
                {
                    e = !0;
                    break
                }
            }
        return e ? CloudGameManager_1.CloudGameManager.IsCloudGame ? (this.OnClickedConfirmConfirm(), !0) : (this.ivv.SetMask(RoleLangCustomModel.rvv, !0), UiManager_1.UiManager.OpenView("RoleLangNetConfirmPop", a, (e, o) =>
        {
            !a && UiManager_1.UiManager.GetViewByName("RoleRootView") ? UiManager_1.UiManager.GetViewByName("RoleRootView").AddChildViewById(o) : a && UiManager_1.UiManager.GetViewByName("RoleLangCustomView") && UiManager_1.UiManager.GetViewByName("RoleLangCustomView").AddChildViewById(o);
            this.ivv.SetMask(RoleLangCustomModel.rvv, !1)
        }), !1) : this.el0 = !0
    }
    CheckNoResourceInfo()
    {
        var e;
        o = [];
        a = new Set;
        t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        for (const r of ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).GetContainer()) a.has(r) || this.Jh0.has(r) && (e = this.Jh0.get(r), t.get(r) === e || (e = {
            RoleId: this.GetRoleIdByRealId(r),
            LangIndex: e
        }; this.CheckAudioPackageValid(e)) || (o.push(e), a.add(r)));
        return o
    }
    GetRealId(e)
    {
        let o = e;
        return o = ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e).Gender : o
    }
    GetRoleIdByRealId(e)
    {
        return 0 === e || 1 === e ? ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(e)[0].Id : e
    }
    async RequestServerVoiceData()
    {
        this.Zh0 || await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerVoiceLanguage()
    }
    ApplyPlayerVoice(o; a = !1)
    {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(o);
        if (!StringUtils_1.StringUtils.IsBlank(t))
            if (a)
            {
                const n = {
                    RoleId: o,
                    Lang: LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio),
                    NeedRequest: !1,
                    IsCustom: !1,
                    IsCover: !0
                };
                void this.SetPlayerVoice(n)
            }
        else
        {
            t = this.GetRealId(o);
            let e = 0;
            var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap);
            const n = {
                RoleId: o,
                Lang: e = r && r.has(t) ? r.get(t) : LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio),
                NeedRequest: !1,
                IsCustom: !1,
                IsCover: a
            };
            this.SetPlayerVoice(n)
        }
    }
    SetPlayerVoice(e)
    {
        var o;
        a = e.RoleId;
        t = e.NeedRequest;
        r = e.IsCustom;
        n = e.IsCover;
        i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(a);
        l = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        StringUtils_1.StringUtils.IsBlank(i) || (r ? this.MarkRoleNeedCustom(a) : n && this.RemoveRoleMark(a); e = e.Lang; o = this.GetRealId(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 77, "PlayerVoice 切换语音", ["roleId", a], ["languageCode", e], ["isCustom", r], ["isCover", n]), r ? l.set(o, e) : n && l.delete(o); e = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(e), AudioSystem_1.AudioSystem.SetStateByString(i, e.AudioCode), (r || n) && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, l), (i = new Protocol_1.Aki.Protocol.Lo0).Q6n = o; i.d9p = this.GetRoleLangType(a), t && ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet([i]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLangCustomRefresh, a))
    }
    MarkRoleNeedCustom(e)
    {
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        a = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
        e = this.GetRealId(e);
        o.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, o), a.Add(e)
    }
    RemoveRoleMark(e)
    {
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        e = this.GetRealId(e);
        o.delete(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, o);
        this.el0 && ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).Remove(e)
    }
    CheckIsMark(e)
    {
        return (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set).has(this.GetRealId(e))
    }
    ClearAllMark()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, new Set), ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).Overwrite(new Set)
    }
    GetRoleLangType(e)
    {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e);
        return StringUtils_1.StringUtils.IsBlank(o) || (o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map; e = this.GetRealId(e), -1 === (o = o.get(e) ?? -1)) ? LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio) : o
    }
    async UploadAllPlayerVoiceLanguage()
    {
        var e, o;
        a = [];
        for ([e, o] of LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map)
        {
            var t = new Protocol_1.Aki.Protocol.Lo0;
            t.Q6n = e;
            t.d9p = o, a.push(t)
        }
        await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(a)
    }
    GetDownloadStatus(e)
    {
        return UE.KuroLauncherLibrary.NeedHotPatch() ? this.tvv.GetDownloadStatus(e) : 2
    }
    GetDownloadProgress(e, o)
    {
        return this.tvv.GetDownloadProgress(
        {
            RoleId: e,
            LangIndex: o
        })
    }
    StartDownloading(e)
    {
        this.tvv.StartDownload(e)
    }
    PauseDownloading(e)
    {
        this.tvv.PauseDownload(e)
    }
    StartDownloadingList(e)
    {
        this.tvv.StartDownloadList(e)
    }
    PauseDownloadingList()
    {
        this.tvv.PauseDownloadList()
    }
    IsListDownloading()
    {
        return this.tvv.IsListDownloading()
    }
    DeletePackageList(e)
    {
        this.tvv.DeletePackageList(e)
    }
    CheckSpaceEnough(e)
    {
        var e = this.tvv.GetPackageName(e);
        o = UE.KuroLauncherLibrary.GameSavedDir();
        a = (0, puerts_1.$ref)(0n);
        o = (UE.KuroLauncherLibrary.GetTotalAndFreeSpace(o, a), (0, puerts_1.$unref)(a));
        let t = 0n;
        var a = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(e);
        return a && ([e, a] = a.CalculateSavedSizeAndTotalSize(); t = a - e), o >= t + 10n * 1024n * 1024n
    }
    PlayVoiceOnSetVoice(e)
    {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        e = ConfigManager_1.ConfigManager.AudioConfig.GetRoleConfig(e.GetRoleSkinId());
        return AudioSystem_1.AudioSystem.PostEvent(e.JoinTeamEvent)
    }
    SystemSettingLogReport(e, o, a)
    {
        var t = new LogReportDefine_1.RoleLangCustomSettingEvent;
        t.i_language = e;
        t.i_way = o;
        t.i_cover = a ? 1 : 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
    }
}(exports.RoleLangCustomModel = RoleLangCustomModel).rvv = "RoleLangNetConfirmPop";
//# sourceMappingURL=RoleLangCustomModel.js.map
