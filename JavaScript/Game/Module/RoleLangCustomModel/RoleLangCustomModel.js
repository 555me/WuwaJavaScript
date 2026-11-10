"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ResPackageInfo_1 = require("../../../Launcher/DiffPatch/Data/ResPackageInfo");
LanguageUpdateManager_1 = require("../../../Launcher/Update/LanguageUpdateManager");
ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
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
        this.XDp = !1;
        this.nl0 = new Map;
        this.sl0 = !1;
        this.al0 = !1;
        this.Rkv = void 0;
        this.wkv = new UiMask_1.UiMask;
        this.OnClickedConfirmClose = () =>
        {
            this.al0 = !0;
            var e, a;
            o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
            t = [];
            r = new Set;
            for ([e, a] of o)
            {
                var n = new Protocol_1.Aki.Protocol.Fo0;
                n.Q6n = e;
                n.p9p = a, t.push(n)
            }
            for (const s of ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [])
            {
                var i = s.Id;
                l = this.GetRealId(i);
                if (!o.has(l) && !r.has(l))
                {
                    if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(i))
                        if (void 0 === ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(i)) continue;
                    var i = new Protocol_1.Aki.Protocol.Fo0;
                    g = (i.Q6n = l, LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio));
                    i.p9p = g, t.push(i), r.add(l)
                }
            }
            ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(t).then(e =>
            {
                e && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set, ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).Overwrite(e))
            })
        };
        this.OnClickedConfirmConfirm = () =>
        {
            this.al0 = !0;
            var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
            a = new Set(e.GetContainer());
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, a);
            for (const i of a)
            {
                var o = this.nl0.get(i);
                t = this.GetRoleIdByRealId(i);
                this.SetPlayerVoice(
                {
                    RoleId: t,
                    Lang: o,
                    NeedRequest: !1,
                    IsCustom: !0,
                    IsCover: !1
                })
            }
            var r = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
            for (const l of ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [])
            {
                var n = l.Id;
                a.has(this.GetRealId(n)) || this.SetPlayerVoice(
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
        return this.Rkv = new RoleLangCustomUpdateManager_1.RoleLangCustomUpdateManager;
        this.Rkv.Init(), !0
    }
    OnClear()
    {
        return this.Rkv.Clear(), !0
    }
    GetUpdateManager()
    {
        return this.Rkv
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
        return this.XDp
    }
    NeedDeleteButton()
    {
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.IsVoiceDownloadEnable() && GameSettingsManager_1.GameSettingsManager.IsValid(GameSettingsDefine_1.EFunction.VOICEPACKMANAGER)
    }
    CheckAndApplyPlayerVoiceAll()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.RoleLangCustomNeedCover) ?? !1;
        a = LanguageSystem_1.LanguageSystem.PackageAudio;
        o = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(a);
        t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        t = this.w9y(t);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice CheckAndApplyPlayerVoiceAll 进入", ["coverAll", e], ["CanSetCustom";
this.CanSetCustom], ["StartLoadingInited";
this.XDp], ["NeedCoverAllPlayer";
this.NeedCoverAllPlayer], ["packageAudioCode", a], ["packageLangType", o], ["roleVoiceMap", JSON.stringify(Array.from(t.entries()))]), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.RoleLangCustomNeedCover, !1), e) this.NeedCoverAllPlayer = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice CheckAndApplyPlayerVoiceAll 命中 coverAll，转交 ApplyPlayerVoiceAll");
        this.ApplyPlayerVoiceAll();
        else
        {
            this.XDp = !0;
            var r = o;
            a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? [];
            n = t;
            i = [];
            for (const g of a)
            {
                var l = n.get(this.GetRealId(g.Id)) ?? r;
                l = this.CheckAudioPackageValid(
                {
                    RoleId: g.Id,
                    LangIndex: l
                });
                this.ApplyPlayerVoice(g.Id, !l), l || i.push(g.Id)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice CheckAndApplyPlayerVoiceAll 完成", ["allRoleCount", a.length], ["coverRoleCount", i.length], ["coverRoleList", JSON.stringify(i)], ["fallbackLangType", r]), 0 < i.length && this.SystemSettingLogReport(r, 2; i.length === a.length)
        }
    }
    w9y(e)
    {
        let a = !1;
        var o, t;
        r = new Map;
        for ([o, t] of e) void 0 === LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(t) ? a = !0 : r.set(o, t);
        return a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice 清理旧格式 RoleVoiceMap"), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, r)), r
    }
    CheckAudioPackageValid(e)
    {
        return !UE.KuroLauncherLibrary.NeedHotPatch() || !ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.IsVoiceDownloadEnable() || 2 === this.Rkv.GetDownloadStatus(e)
    }
    ApplyPlayerVoiceAll()
    {
        var e = LanguageSystem_1.LanguageSystem.PackageAudio;
        a = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(e);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice ApplyPlayerVoiceAll 进入", ["CanSetCustom";
this.CanSetCustom], ["StartLoadingInited";
this.XDp], ["NeedCoverAllPlayer";
this.NeedCoverAllPlayer], ["packageAudioCode", e], ["packageLangType", a]); this.GetCanSetCustom())
        {
            var o = this.NeedCoverAllPlayer;
            e = (this.NeedCoverAllPlayer = !1, ConfigManager_1.ConfigManager.RoleConfig.GetRoleListByType(1) ?? []);
            o && this.ClearAllMark();
            for (const s of e) this.ApplyPlayerVoice(s.Id, o);
            if (this.XDp)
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
                        i = new Protocol_1.Aki.Protocol.Fo0;
                        i.Q6n = l;
                        const g = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
                        i.p9p = g, r.push(i), n.add(l)
                    }
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice ApplyPlayerVoiceAll 上报服务器", ["needCoverAll", o], ["allRoleCount", e.length], ["uploadCount", r.length]), ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(r)
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice ApplyPlayerVoiceAll 跳过上报：StartLoadingInited 为 false", ["needCoverAll", o], ["allRoleCount", e.length]);
            this.XDp = !0;
            const g = a;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice ApplyPlayerVoiceAll 完成", ["langType", g], ["needCoverAll", o]);
            this.SystemSettingLogReport(g, 1, o)
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice ApplyPlayerVoiceAll 提前退出：CanSetCustom 为 false")
    }
    GetServerVoiceData(e)
    {
        this.nl0.clear();
        for (const a of e) this.nl0.set(a.Q6n, a.f9p);
        this.sl0 = !0
    }
    CheckServerVoiceDataSame(o = !1)
    {
        if (this.al0 || this.sl0 && 0 === this.nl0.size) return !0;
        let e = !1;
        var a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
        if (a.size !== t.Size()) e = !0;
        else
            for (const i of a)
                if (!t.Has(i))
                {
                    e = !0;
                    break
                } var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        if (!e)
            for (const l of t.GetContainer())
            {
                if (!this.nl0.has(l))
                {
                    e = !0;
                    break
                }
                if (!r.has(l))
                {
                    e = !0;
                    break
                }
                var n = this.nl0.get(l);
                if (r.get(l) !== n)
                {
                    e = !0;
                    break
                }
            }
        return e ? CloudGameManager_1.CloudGameManager.IsCloudGame ? (this.OnClickedConfirmConfirm(), !0) : (this.wkv.SetMask(RoleLangCustomModel.Lkv, !0), UiManager_1.UiManager.OpenView("RoleLangNetConfirmPop", o, (e, a) =>
        {
            !o && UiManager_1.UiManager.GetViewByName("RoleRootView") ? UiManager_1.UiManager.GetViewByName("RoleRootView").AddChildViewById(a) : o && UiManager_1.UiManager.GetViewByName("RoleLangCustomView") && UiManager_1.UiManager.GetViewByName("RoleLangCustomView").AddChildViewById(a);
            this.wkv.SetMask(RoleLangCustomModel.Lkv, !1)
        }), !1) : this.al0 = !0
    }
    CheckNoResourceInfo()
    {
        var e;
        a = [];
        o = new Set;
        t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        for (const r of ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).GetContainer()) o.has(r) || this.nl0.has(r) && (e = this.nl0.get(r), t.get(r) === e || (e = {
            RoleId: this.GetRoleIdByRealId(r),
            LangIndex: e
        }; this.CheckAudioPackageValid(e)) || (a.push(e), o.add(r)));
        return a
    }
    GetRealId(e)
    {
        let a = e;
        return a = ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e).Gender : a
    }
    GetRoleIdByRealId(e)
    {
        return 0 === e || 1 === e ? ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(e)[0].Id : e
    }
    async RequestServerVoiceData()
    {
        this.sl0 || await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerVoiceLanguage()
    }
    ApplyPlayerVoice(a; o = !1)
    {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(a);
        if (!StringUtils_1.StringUtils.IsBlank(t))
            if (o)
            {
                const n = {
                    RoleId: a,
                    Lang: LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio),
                    NeedRequest: !1,
                    IsCustom: !1,
                    IsCover: !0
                };
                void this.SetPlayerVoice(n)
            }
        else
        {
            t = this.GetRealId(a);
            let e = 0;
            var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap);
            const n = {
                RoleId: a,
                Lang: e = r && r.has(t) ? r.get(t) : LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio),
                NeedRequest: !1,
                IsCustom: !1,
                IsCover: o
            };
            this.SetPlayerVoice(n)
        }
    }
    SetPlayerVoice(e)
    {
        var a;
        o = e.RoleId;
        t = e.NeedRequest;
        r = e.IsCustom;
        n = e.IsCover;
        i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(o);
        l = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map;
        StringUtils_1.StringUtils.IsBlank(i) || (r ? this.MarkRoleNeedCustom(o) : n && this.RemoveRoleMark(o); e = e.Lang; a = this.GetRealId(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Role", 78, "PlayerVoice 切换语音", ["roleId", o], ["languageCode", e], ["isCustom", r], ["isCover", n]), r ? l.set(a, e) : n && l.delete(a); e = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(e), AudioSystem_1.AudioSystem.SetStateByString(i, e.AudioCode), (r || n) && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap, l), (i = new Protocol_1.Aki.Protocol.Fo0).Q6n = a; i.p9p = this.GetRoleLangType(o), t && ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet([i]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLangCustomRefresh, o))
    }
    MarkRoleNeedCustom(e)
    {
        var a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord);
        e = this.GetRealId(e);
        a.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, a), o.Add(e)
    }
    RemoveRoleMark(e)
    {
        var a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set;
        e = this.GetRealId(e);
        a.delete(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord, a);
        this.al0 && ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord).Remove(e)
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
        var a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e);
        return StringUtils_1.StringUtils.IsBlank(a) || (a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map; e = this.GetRealId(e), -1 === (a = a.get(e) ?? -1)) ? LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio) : a
    }
    async UploadAllPlayerVoiceLanguage()
    {
        var e, a;
        o = [];
        for ([e, a] of LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map)
        {
            var t = new Protocol_1.Aki.Protocol.Fo0;
            t.Q6n = e;
            t.p9p = a, o.push(t)
        }
        await ControllerHolder_1.ControllerHolder.RoleController.RequestPlayerRoleVoiceSet(o)
    }
    GetDownloadStatus(e)
    {
        return UE.KuroLauncherLibrary.NeedHotPatch() && ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.IsVoiceDownloadEnable() ? this.Rkv.GetDownloadStatus(e) : 2
    }
    GetDownloadProgress(e, a)
    {
        return this.Rkv.GetDownloadProgress(
        {
            RoleId: e,
            LangIndex: a
        })
    }
    StartDownloading(e)
    {
        this.Rkv.StartDownload(e)
    }
    PauseDownloading(e)
    {
        this.Rkv.PauseDownload(e)
    }
    StartDownloadingList(e)
    {
        this.Rkv.StartDownloadList(e)
    }
    PauseDownloadingList()
    {
        this.Rkv.PauseDownloadList()
    }
    IsListDownloading()
    {
        return this.Rkv.IsListDownloading()
    }
    DeletePackageList(e)
    {
        this.Rkv.DeletePackageList(e)
    }
    CheckSpaceEnough(e)
    {
        var e = this.Rkv.GetPackageName(e);
        a = UE.KuroLauncherLibrary.GameSavedDir();
        o = (0, puerts_1.$ref)(0n);
        a = (UE.KuroLauncherLibrary.GetTotalAndFreeSpace(a, o), (0, puerts_1.$unref)(o));
        let t = 0n;
        var o = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(e);
        return o && ([e, o] = o.CalculateSavedSizeAndTotalSize(); t = o - e), a >= t + 10n * 1024n * 1024n
    }
    PlayVoiceOnSetVoice(e)
    {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        e = ConfigManager_1.ConfigManager.AudioConfig.GetRoleConfig(e.GetRoleSkinId());
        return AudioSystem_1.AudioSystem.PostEvent(e.JoinTeamEvent)
    }
    SystemSettingLogReport(e, a, o)
    {
        var t = new LogReportDefine_1.RoleLangCustomSettingEvent;
        t.i_language = e;
        t.i_way = a;
        t.i_cover = o ? 1 : 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
    }
}(exports.RoleLangCustomModel = RoleLangCustomModel).Lkv = "RoleLangNetConfirmPop";
//# sourceMappingURL=RoleLangCustomModel.js.map
