"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PreDownloadManager = exports.getLocalText = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../BaseConfig/BaseDefine");
LauncherConfigLib_1 = require("../Define/LauncherConfigLib");
ResPackageInfo_1 = require("../DiffPatch/Data/ResPackageInfo");
ResVersionInfo_1 = require("../DiffPatch/Data/ResVersionInfo");
DiffUpdate_1 = require("../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../DiffPatch/Update/UpdateEvent");
UrlPrefixDownload_1 = require("../Download/UrlPrefixDownload");
UrlPrefixHttpRequest_1 = require("../Download/UrlPrefixHttpRequest");
RemoteConfig_1 = require("../RemoteConfig");
LauncherLanguageLib_1 = require("../Util/LauncherLanguageLib");
LauncherLog_1 = require("../Util/LauncherLog");
LauncherStorageLib_1 = require("../Util/LauncherStorageLib");
VideoResUpdate_1 = require("../DiffPatch/Update/VideoResUpdate");
LauncherDeviceTierLib_1 = require("../Util/LauncherDeviceTierLib");
class PreDownloadConfig
{
    constructor()
    {
        this.MixUri = "";
        this.ResUri = "";
        this.ModifyTime = 0
    }
}

function getLocalText(e, ...o)
{
    e = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText(e);
    if (void 0 === e) return "";
    let i = e;
    if (o)
        for (let e = 0; e < o.length; e++)
        {
            var t = o[e];
            r = `{${e}}`;
            i = i.split(r).join(t)
        }
    return i
}
exports.getLocalText = getLocalText;
class PreDownloadUiEvent
{
    constructor()
    {
        this.qgc = void 0
    }
    SetView(e)
    {
        this.qgc = e
    }
    ClearView()
    {
        this.qgc = void 0
    }
    async WaitFrame(e)
    {}
    async ShowInfo(e, o, i)
    {}
    async UpdateProgress(e, o, i, ...t)
    {
        await this.qgc?.BinPatchProgress(e, o, i, ...t)
    }
    async UpdatePatchDownProgress(e, o, i, t, r, n)
    {
        await this.qgc?.UpdatePatchDownProgress(e, o, "", t, r, n)
    }
    async ShowDialog(e, o, i, t, r, n, ...a)
    {
        return !!this.qgc && this.qgc.ShowDialog(e, o, i, t, r, n, ...a)
    }
    IsCompatible()
    {
        return !1
    }
    async ShowNotEnoughSpaceConfirmation(e)
    {
        return Promise.resolve(!0)
    }
    UpdatePatchProgress(e, o, i, t)
    {}
}
class NullPreDownload
{
    constructor()
    {
        this.IsPreDownloadEnabled = () => !1;
        this.CheckEnabledWithTick = () => !1;
        this.TryRemoveTick = () =>
        {};
        this.AddEnabledEvent = () =>
        {};
        this.RemoveEnabledEvent = () =>
        {};
        this.AddCompleteEvent = () =>
        {};
        this.RemoveCompleteEvent = () =>
        {};
        this.SetView = () =>
        {};
        this.ClearView = () =>
        {};
        this.GetDownloadSize = () => 0n;
        this.GetNeedSpace = () => 0n;
        this.Start = () =>
        {};
        this.Stop = () =>
        {};
        this.Resume = () =>
        {};
        this.IsDownloading = () => !1;
        this.IsComplete = () => !1;
        this.GetState = () => 0
    }
}
const TICK_INTERVAL_S = 600;
class PreDownloadManager
{
    constructor()
    {
        this.rwi = "";
        this.Ggc = 0;
        this.d2M = void 0;
        this.Lo = void 0;
        this.Fgc = new Set;
        this.Ngc = new Set;
        this.Vgc = void 0;
        this.jgc = void 0;
        this.ZZt = 0;
        this.Hgc = void 0;
        this.$gc = !1;
        this.Wgc = void 0;
        this.G2S = void 0;
        this.lgc = [];
        this.AT1 = 0n;
        this.$Sr = 0n
    }
    static Get()
    {
        var e, o;
        return PreDownloadManager.Qgc || ("Android" === (e = cpp_1.KuroApplication.IniPlatformNameIncludeEditor()) || "IOS" === e || "OpenHarmony" === e ? (o = new PreDownloadManager, (PreDownloadManager.Qgc = o).Init(e)) : PreDownloadManager.Qgc = new NullPreDownload), PreDownloadManager.Qgc
    }
    async Init(e)
    {
        LauncherLog_1.LauncherLog.Info("PreDownloadManager Init", ["platform", e]);
        this.rwi = e, await this.CheckPreDownloadConfig();
        this.Kgc() && (LauncherLog_1.LauncherLog.Info("PreDownloadManager Init, exist preDownload config, check resource"), await this.CheckResource())
    }
    CheckEnabledWithTick()
    {
        LauncherLog_1.LauncherLog.Info("PreDownloadManager add tick to check preDownload config");
        this.IsPreDownloadEnabled() || this.AddTick()
    }
    TryRemoveTick()
    {
        this.RemoveTick()
    }
    AddTick()
    {
        var e;
        this.Vgc && this.Vgc.IsValid() || (e = puerts_1.argv.getByName("GameInstance"); this.Vgc = new UE.KuroTickManager(e); this.jgc = e =>
        {
            this.Tick(e)
        }; this.ZZt = 0; this.Vgc.AddTick(0, (0, puerts_1.toManualReleaseDelegate)(this.jgc)))
    }
    RemoveTick()
    {
        this.jgc && ((0, puerts_1.releaseManualReleaseDelegate)(this.jgc); this.jgc = void 0);
        this.Vgc && (this.Vgc.RemoveTick(0); this.Vgc = void 0);
        this.ZZt = 0
    }
    async Tick(e)
    {
        this.ZZt += e;
        this.ZZt >= TICK_INTERVAL_S && (this.ZZt -= TICK_INTERVAL_S, await this.CheckPreDownloadConfig(); this.Kgc()) && await this.CheckResource()
    }
    async CheckPreDownloadConfig()
    {
        LauncherLog_1.LauncherLog.Info("check remote preDownload config");
        var e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadUpdateTime, 0) ?? 0;
        let o = e;
        var i = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
        t = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.rwi}/PreDownload.json`;
        for (const s of i)
        {
            var r = s + t;
            n = (LauncherLog_1.LauncherLog.Info("pre download url", ["url", r]), await (0, UrlPrefixHttpRequest_1.httpRequest)(r));
            if (200 !== n.Code) LauncherLog_1.LauncherLog.Warn("url request failed.", ["code", n.Code]);
            else if (n.Result && n.Result.trim())
            {
                var n = n.Result.trim();
                a = (0, puerts_1.$ref)(void 0);
                if (!UE.KuroLauncherLibrary.Decrypt(n, a)) return;
                n = JSON.parse((0, puerts_1.$unref)(a));
                n.ModifyTime && "number" == typeof n.ModifyTime ? n.ModifyTime < e ? LauncherLog_1.LauncherLog.Error("pre download is out date.") : (LauncherLog_1.LauncherLog.Info("begin set pre download info."), (!this.Lo && n.ResUri && n.MixUri || n.ModifyTime > o && n.ResUri && n.MixUri) && (LauncherLog_1.LauncherLog.Info("set pre download info."); this.Lo = n), n.ModifyTime > o && (LauncherLog_1.LauncherLog.Info("update pre download time."); o = n.ModifyTime)) : LauncherLog_1.LauncherLog.Error("pre download time invalid.")
            }
            else LauncherLog_1.LauncherLog.Warn("pre download content is empty.", ["url", r])
        }
        o > e && (LauncherLog_1.LauncherLog.Info("update pre download local time."), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadUpdateTime, o));
        this.Lo && (LauncherLog_1.LauncherLog.Info("remote exist preDownload config"); this.RemoveTick())
    }
    AddEnabledEvent(e)
    {
        this.Kgc() ? e() : "function" == typeof e && this.Fgc.add(e)
    }
    RemoveEnabledEvent(e)
    {
        "function" == typeof e && this.Fgc.delete(e)
    }
    AddCompleteEvent(e)
    {
        "function" == typeof e && this.Ngc.add(e)
    }
    RemoveCompleteEvent(e)
    {
        "function" == typeof e && this.Ngc.delete(e)
    }
    Kgc()
    {
        return void 0 !== this.Lo
    }
    IsPreDownloadEnabled()
    {
        return this.Kgc() && this.$gc
    }
    SetView(e)
    {
        this.Hgc && this.Hgc.SetView(e)
    }
    ClearView()
    {
        this.Hgc && this.Hgc.ClearView()
    }
    async GetPreDownloadVersionCfg()
    {
        LauncherLog_1.LauncherLog.Info("get pre download version config");
        var e = `${this.Lo.MixUri}/${this.rwi}/config.json`;
        o = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
        i = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadVerCfgUpdateTime, 0) ?? 0;
        let t = void 0;
        for (const a of o)
        {
            var r = a + e;
            r = (LauncherLog_1.LauncherLog.Info("pre download version url", ["url", r]), await (0, UrlPrefixHttpRequest_1.httpRequest)(r));
            if (200 !== r.Code) LauncherLog_1.LauncherLog.Warn("request pre download version failed.", ["code", r.Code]);
            else if (r.Result && r.Result.trim())
            {
                var r = r.Result.trim();
                n = (0, puerts_1.$ref)(void 0);
                if (!UE.KuroLauncherLibrary.Decrypt(r, n)) return;
                r = new RemoteConfig_1.RemoteVersionConfig(JSON.parse((0, puerts_1.$unref)(n)));
                void 0 === r.UpdateTime || "number" != typeof r.UpdateTime ? LauncherLog_1.LauncherLog.Error("time of pre download version is invalid.") : r.UpdateTime < i ? LauncherLog_1.LauncherLog.Error("pre download version is out date.") : (LauncherLog_1.LauncherLog.Info("get the pre download version"), (!t || r.UpdateTime > t.UpdateTime) && (t = r))
            }
            else LauncherLog_1.LauncherLog.Warn("pre download version content is empty.")
        }
        t ? (t.UpdateTime > i && (LauncherLog_1.LauncherLog.Info("update local time of pre download version."), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadVerCfgUpdateTime, t.UpdateTime)), LauncherLog_1.LauncherLog.Info("set pre download version"); RemoteConfig_1.RemoteInfo.PreVerConfig = t, LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadConfig, "") !== RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadConfig, RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion), await VideoResUpdate_1.VideoPreDownload.InitVideoPreDownload(this.Lo.MixUri, RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion; this.rwi)) : LauncherLog_1.LauncherLog.Error("pre download version is not exist.")
    }
    async GetPreDownloadTierVersionCfg()
    {
        this.G2S = void 0;
        var o = this.O2S();
        if (o)
        {
            var i = `${this.Lo.MixUri}/${this.rwi}/config_${o.toLowerCase()}.json`;
            let e = void 0;
            for (const n of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList())
            {
                var t;
                r = n + i;
                r = (LauncherLog_1.LauncherLog.Info("pre download tier version url", ["url", r]), await (0, UrlPrefixHttpRequest_1.httpRequest)(r));
                200 === r.Code && r.Result && r.Result.trim() && (t = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(r.Result.trim(), t)) && void 0 !== (r = new RemoteConfig_1.RemoteVersionConfig(JSON.parse((0, puerts_1.$unref)(t)))).UpdateTime && "number" == typeof r.UpdateTime && (!e || r.UpdateTime > e.UpdateTime) && (e = r)
            }
            if (!e) return LauncherLog_1.LauncherLog.Error("预下载分级配置拉取失败", ["tier", o]), !1;
            if (e.PackageVersion !== RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion) return LauncherLog_1.LauncherLog.Error("预下载分级配置母包版本与common不一致", ["tier", o], ["tierPkg", e.PackageVersion], ["pkg", RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion]), !1;
            this.G2S = e, LauncherLog_1.LauncherLog.Info("预下载分级配置拉取成功", ["tier", o])
        }
        return !0
    }
    O2S()
    {
        if (RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled()) return (0, LauncherDeviceTierLib_1.TierToLabel)(RemoteConfig_1.RemoteInfo.ActiveTier) || void 0
    }
    InitPreDownloadVersion()
    {
        if (RemoteConfig_1.RemoteInfo.PreVerConfig)
        {
            LauncherLog_1.LauncherLog.Info("init pre download version config");
            var e = new Array;
            o = RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion;
            i = UE.KuroLauncherLibrary.GetAppVersion(), [t, r] = BaseDefine_1.VersionInfo.TryParse(o), [n, a] = BaseDefine_1.VersionInfo.TryParse(i);
            if (t && n)
                if (BaseDefine_1.VersionInfo.LessThanOrEqual(r, a)) LauncherLog_1.LauncherLog.Error("next app version is invalid", ["appVer", i], ["nextAppVersion", o]);
                else
                {
                    t = RemoteConfig_1.RemoteInfo.PreVerConfig.ResVersions.get("resource");
                    if (!t) throw new Error("预下载远程版本配置中，没有resource的信息");
                    var s, h, c, d, u, L;
                    l = this.Lo.MixUri;
                    n = new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.ResourceVersionInfo(o, o, t.IndexSha1), !0);
                    f = (e.push(n), new Set);
                    r = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines();
                    for (const m of r)
                        if (!f.has(m.AudioCode))
                        {
                            var _ = RemoteConfig_1.RemoteInfo.PreVerConfig.ResVersions.get(m.AudioCode);
                            if (!_) throw new Error(`预下载远程版本配置中，没有多语言${m.AudioCode}的信息`);
                            _ = new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.LanguageVersionInfo(o, o, _.IndexSha1, m.AudioCode), !0);
                            f.add(m.AudioCode), e.push(_)
                        } for ([s, h] of RemoteConfig_1.RemoteInfo.PreVerConfig.ResVersions) s.startsWith("Option_") && (c = s.replace("Option_", ""); u = "" !== (d = new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.OptionalDownloadVersionInfo(o, o, h.IndexSha1, c), !0)).ResourceVersionInfo.RecordVersion; L = !ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.has(c), u || L ? (LauncherLog_1.LauncherLog.Info("add optional download pre download ver info", ["packName", c], ["downloaded", u], ["isNewBlock", L]), e.push(d)) : LauncherLog_1.LauncherLog.Info("skip optional pre download (未下过且非新增)", ["packName", c]));
                    var g = this.G2S ? this.O2S() : void 0;
                    if (g && this.G2S)
                    {
                        var p, w, v, D;
                        a = this.G2S.ResVersions.get("resource");
                        P = (a && e.push(new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.TierResourceVersionInfo(o, o, a.IndexSha1, g), !0)), new Set);
                        for (const R of r) P.has(R.AudioCode) || (p = this.G2S.ResVersions.get(R.AudioCode)) && (P.add(R.AudioCode), e.push(new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.TierLanguageVersionInfo(o, o, p.IndexSha1, R.AudioCode, g), !0)));
                        for ([w, v] of this.G2S.ResVersions) w.startsWith("Option_") && (D = w.replace("Option_", ""), e.push(new ResPackageInfo_1.ResPackageInfo(l, new ResVersionInfo_1.TierOptionalDownloadVersionInfo(o, o, v.IndexSha1, D, g), !0)));
                        LauncherLog_1.LauncherLog.Info("预下载已追加当前档位的分级包", ["tier", g])
                    }
                    var t = new UrlPrefixDownload_1.UrlPrefixDownload;
                    n = new UpdateEvent_1.UpdateReportEvent("PreDownload"), [a, r] = (this.Hgc = new PreDownloadUiEvent; this.Wgc = new DiffUpdate_1.DiffUpdate(e, t; this.Hgc, n, !1, DiffUpdate_1.EUpdateType.PreDownload), VideoResUpdate_1.VideoPreDownload.AnalyzePreDownloadRequireFiles());
                    this.Wgc.RegisterExtraRequireFiles(a, r)
                }
            else LauncherLog_1.LauncherLog.Error("app version is invalid", ["appVer", i], ["nextAppVersion", o])
        }
        else LauncherLog_1.LauncherLog.Error("pre download version is not exist")
    }
    async CheckResource()
    {
        LauncherLog_1.LauncherLog.Info("analyze pre download resources.");
        try
        {
            if (await this.GetPreDownloadVersionCfg(), await this.GetPreDownloadTierVersionCfg())
                if (this.InitPreDownloadVersion(); this.Wgc)
                {
                    var e = await this.Wgc.HasContentOnRemote();
                    if (await this.Wgc.DownloadManifests(e))
                        if (await this.Wgc.ResolveManifests())
                        {
                            var [, o, i] = await this.Wgc.AnalyzeRequireFiles(DiffUpdate_1.EUpdateMode.Diff);
                            this.lgc = o;
                            this.$Sr = i;
                            this.$gc = !0;
                            this.AT1 = 0n;
                            for (const r of o) this.AT1 += r.Size;
                            LauncherLog_1.LauncherLog.Info("pre download is enabled.");
                            this.Ggc = 1;
                            for (const n of this.Fgc) n();
                            this.Fgc.clear();
                            var t = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, "");
                            if (t === RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion)
                            {
                                LauncherLog_1.LauncherLog.Info("pre download is Finished.");
                                this.Ggc = 5;
                                for (const a of this.Ngc) a();
                                this.Ngc.clear()
                            }
                            else t && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, "")
                        }
                    else LauncherLog_1.LauncherLog.Error("analyze pre download manifest failed.");
                    else LauncherLog_1.LauncherLog.Error("get pre download manifest failed.")
                }
            else LauncherLog_1.LauncherLog.Error("pre download updater is not exist.");
            else LauncherLog_1.LauncherLog.Error("pre download tier config failed, skip pre download.")
        }
        catch (e)
        {
            e instanceof Error && LauncherLog_1.LauncherLog.ErrorWithStack("预下载检测资源失败", e)
        }
    }
    async DownloadPreResources()
    {
        if (LauncherLog_1.LauncherLog.Info("download next ver res."); this.Wgc)
            if (5 === this.Ggc || 2 === this.Ggc) LauncherLog_1.LauncherLog.Warn("cause of pre download state", ["state";
this.Ggc]);
            else
            {
                LauncherLog_1.LauncherLog.Info("pre download begin ...");
                var e;
                o = {};
                this.d2M = o;
                this.Ggc = 2, LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadState, "1");
                try
                {
                    if (e = await this.Wgc.DownloadFiles(this.lgc; this.$Sr, !0); this.d2M !== o) LauncherLog_1.LauncherLog.Info("pre download run retired, skip all state writeback.", ["success", e]);
                    else if (e)
                    {
                        if (this.Ggc = 3, LauncherLog_1.LauncherLog.Info("pre download complete."), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadState, ""), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, RemoteConfig_1.RemoteInfo.PreVerConfig.PackageVersion))
                        {
                            LauncherLog_1.LauncherLog.Info("notify pre download complete.");
                            this.Ggc = 5;
                            for (const i of this.Ngc) i();
                            this.Ngc.clear()
                        }
                    }
                    else LauncherLog_1.LauncherLog.Error("pre download failed.");
                    this.Ggc = 1
                }
                catch (e)
                {
                    LauncherLog_1.LauncherLog.Info("notify pre catch err.");
                    this.d2M === o && (this.Ggc = 1), e instanceof Error && LauncherLog_1.LauncherLog.ErrorWithStack("预下载资源失败", e)
                }
            }
        else LauncherLog_1.LauncherLog.Error("pre download updater is not exist")
    }
    GetDownloadSize()
    {
        return this.AT1
    }
    GetNeedSpace()
    {
        return this.$Sr
    }
    Start(e)
    {
        LauncherLog_1.LauncherLog.Info("start pre download.", ["mode", e]);
        this.DownloadPreResources()
    }
    Stop()
    {
        3 === this.Ggc ? LauncherLog_1.LauncherLog.Info("doing patch now.") : (LauncherLog_1.LauncherLog.Info("stop pre download."); this.Wgc && this.Wgc.Stop(); this.Ggc = 4)
    }
    Resume()
    {
        3 === this.Ggc ? LauncherLog_1.LauncherLog.Info("still doing patch now.") : (LauncherLog_1.LauncherLog.Info("resume pre download."); this.Wgc && this.Wgc.Resume(); this.DownloadPreResources())
    }
    IsDownloading()
    {
        return 2 === this.Ggc
    }
    IsComplete()
    {
        return 5 === this.Ggc
    }
    GetState()
    {
        return this.Ggc
    }
}(exports.PreDownloadManager = PreDownloadManager).Qgc = void 0;
//# sourceMappingURL=PreDownloadManager.js.map
