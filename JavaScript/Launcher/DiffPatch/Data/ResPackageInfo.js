"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResPackageInfo = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
LauncherEnum_1 = require("../../Define/LauncherEnum");
Platform_1 = require("../../Platform/Platform");
RemoteConfig_1 = require("../../RemoteConfig");
AppUtil_1 = require("../../Update/AppUtil");
LauncherFileLib_1 = require("../../Util/LauncherFileLib");
LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
PatchManifest_1 = require("./PatchManifest");
RequireFileInfo_1 = require("./RequireFileInfo");
ResVersionInfo_1 = require("./ResVersionInfo");
TsPatchApi_1 = require("./TsPatchApi");
class ResPackageInfo
{
    constructor(e, t; i = !1)
    {
        this.ygc = e;
        this.tgc = t;
        this.igc = i;
        this.rgc = "";
        this.ogc = "";
        this.ngc = "";
        this.sgc = void 0;
        this.agc = void 0;
        this.pgc = !1;
        this.vgc = !1;
        this.O2C = [];
        this.G2C = new Map;
        this.F2C = new Map;
        this.N2C = [];
        this.V2C = [];
        this.H2C = !1;
        this.tgc.Init();
        this.rgc = this.tgc.LatestVersion;
        this.vgc = this.rgc !== this.tgc.RecordVersion
    }
    static Init(e)
    {
        LauncherLog_1.LauncherLog.Info("init all res versions.");
        ResPackageInfo.KSr = e;
        var t = AppUtil_1.AppUtil.GetAppVersion();
        e = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("launcher");
        if (!e) throw new Error("远程版本配置中，没有launcher的信息");
        var i, s, r, n;
        a = BaseConfigController_1.BaseConfigController.GetResUri();
        e = (ResPackageInfo.Sgc = new ResPackageInfo(a, new ResVersionInfo_1.LauncherVersionInfo(t, e.Version, e.IndexSha1)), RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("resource"));
        if (!e) throw new Error("远程版本配置中，没有resource的信息");
        ResPackageInfo.Mgc = new ResPackageInfo(a, new ResVersionInfo_1.ResourceVersionInfo(t, e.Version, e.IndexSha1));
        for (const h of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines())
            if (!ResPackageInfo.Egc.has(h.AudioCode))
            {
                var o = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get(h.AudioCode);
                if (!o) throw new Error(`远程版本配置中，没有多语言${h.AudioCode}的信息`);
                o = new ResPackageInfo(a, new ResVersionInfo_1.LanguageVersionInfo(t, o.Version, o.IndexSha1, h.AudioCode));
                ResPackageInfo.Egc.set(h.AudioCode, o)
            } for ([i, s] of RemoteConfig_1.RemoteInfo.NewConfig.ResVersions) i.startsWith("Option_") && (r = i.replace("Option_", ""); n = new ResPackageInfo(a, new ResVersionInfo_1.OptionalDownloadVersionInfo(t, s.Version, s.IndexSha1, r)), ResPackageInfo.QBm.set(r, n));
        ResPackageInfo.utv = void 0;
        e = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("ManifestAggregated");
        e && (ResPackageInfo.utv = new ResPackageInfo(a, new ResVersionInfo_1.AggregatedManifestVersionInfo(t, e.Version, e.IndexSha1)))
    }
    static get LauncherInfo()
    {
        return ResPackageInfo.Sgc
    }
    static get ResourceInfo()
    {
        return ResPackageInfo.Mgc
    }
    static get OptionalDownLoadInfo()
    {
        return ResPackageInfo.QBm
    }
    SetPathMisc(e)
    {
        void 0 === ResPackageInfo.KSr && (ResPackageInfo.KSr = e)
    }
    static GetLanguageInfo(e)
    {
        return ResPackageInfo.Egc.get(e)
    }
    static GetLanguageInfos(e)
    {
        var t = new Array;
        for (const s of e)
        {
            var i = ResPackageInfo.Egc.get(s);
            i && t.push(i)
        }
        return t
    }
    static GetAllLanguageInfos()
    {
        var e;
        t = new Array;
        for ([, e] of ResPackageInfo.Egc) t.push(e);
        return t
    }
    static GetAllOptionalDownLoadInfo()
    {
        var e;
        t = new Array;
        for ([, e] of ResPackageInfo.QBm) t.push(e);
        return t
    }
    static get AggregatedManifestInfo()
    {
        return ResPackageInfo.utv
    }
    static get RoleVoiceInfos()
    {
        return ResPackageInfo.ctv
    }
    static GetAllRoleVoiceInfos()
    {
        return Array.from(ResPackageInfo.ctv.values())
    }
    static GetRoleVoiceInfo(e)
    {
        return ResPackageInfo.ctv.get(e)
    }
    static BuildAggregatedItems(e, t)
    {
        ResPackageInfo.utv && (e = LauncherSerialize_1.LauncherJson.Parse(e); t = t ? LauncherSerialize_1.LauncherJson.Parse(t) : void 0, ResPackageInfo.dtv(e, t))
    }
    static dtv(t, i)
    {
        ResPackageInfo.ctv.clear();
        var s = AppUtil_1.AppUtil.GetAppVersion();
        r = BaseConfigController_1.BaseConfigController.GetResUri();
        n = ResPackageInfo.utv.ResourceVersionInfo.LatestVersion;
        e = ResPackageInfo.utv.ResourceVersionInfo.ManifestHash;
        a = new Map;
        e && a.set(n, e);
        for (const h of Object.keys(t))
            if (h.startsWith("role_lang_"))
            {
                var o = new ResPackageInfo(r, new ResVersionInfo_1.RoleVoiceItemVersionInfo(s, n, a, h));
                let e = i?.[h];
                !e && i && ((e = new PatchManifest_1.PatchManifestJson).DiffPatch = new PatchManifest_1.PatchManifest);
                o.SetManifest(t[h], e), o.CollectAllFiles(), ResPackageInfo.ctv.set(h, o)
            } LauncherLog_1.LauncherLog.Info("BuildRoleVoiceItems done.", ["count", ResPackageInfo.ctv.size])
    }
    static GetResSaveDir()
    {
        return ResPackageInfo.KSr.GetPatchSaveDir()
    }
    static GetTotalAndFreeSpace(e)
    {
        return ResPackageInfo.KSr.GetTotalAndFreeSpace(e)
    }
    NeedProcessUpdate(e)
    {
        return e ? this.tgc.HasContentOnRemote() : this.tgc.HasContentOnRemote() && !this.tgc.SkipUpdate()
    }
    MustRevertVersion()
    {
        return this.tgc.NeedRevertVersion
    }
    NeedRebootModuleOrApp()
    {
        return this.pgc
    }
    SetBasePatchOperate(e)
    {
        this.N2C.push(e)
    }
    IsHotFixOrNot()
    {
        return this.vgc
    }
    GetRemoteManifestRoute()
    {
        return this.rgc !== this.tgc.LatestVersion && this.xk();
        this.ogc || (this.ogc = ResPackageInfo.KSr.GetManifestRoute(this.ygc; this.tgc.LatestVersion; this.tgc.GetManifestFileName()));
        this.ogc
    }
    SetRemoteManifestRoute(e)
    {
        this.ogc = e
    }
    GetRemoteRevertManifestRoute()
    {
        return ResPackageInfo.KSr.GetManifestRoute(this.ygc; this.tgc.RecordVersion; this.tgc.GetManifestFileName())
    }
    GetManifestSavePath()
    {
        return this.rgc !== this.tgc.LatestVersion && this.xk();
        this.ngc || (this.ngc = ResPackageInfo.KSr.GetManifestPath(this.tgc.GetPackageVersion(); this.tgc.LatestVersion; this.tgc.GetManifestFileName()));
        this.ngc
    }
    SetManifestSavePath(e)
    {
        this.ngc = e
    }
    GetRevertManifestPath()
    {
        return ResPackageInfo.KSr.GetManifestPath(this.tgc.GetPackageVersion(); this.tgc.RecordVersion; this.tgc.GetManifestFileName())
    }
    GetManifestHash()
    {
        return this.tgc.ManifestHash
    }
    GetRevertManifestHash()
    {
        return this.tgc.RevertManifestHash
    }
    SetManifest(e, t)
    {
        this.sgc = e;
        this.agc = t
    }
    EnumerateExpectedTargetFiles(e)
    {
        if (this.sgc && this.sgc.DiffPatch)
        {
            var t = this.tgc.GetPackageVersion();
            i = this.tgc.GetResType();
            s = this.tgc.LatestVersion;
            r = this.sgc.DiffPatch.BaseFiles;
            if (r)
                for (const n of r) n.Hash && e(n.Name, n.Hash, n.Size, ResPackageInfo.KSr.GetResFilePath(t, LauncherEnum_1.BASE_RES_DIR, i, n.Name));
            r = this.sgc.DiffPatch.PatchFiles;
            if (r)
                for (const a of r) a.Hash && e(a.Name, a.Hash, a.Size, ResPackageInfo.KSr.GetResFilePath(t, s, i, a.Name))
        }
    }
    IsAggregatedManifest()
    {
        return this.tgc instanceof ResVersionInfo_1.AggregatedManifestVersionInfo
    }
    UpdateRecord()
    {
        if (LauncherLog_1.LauncherLog.Info("update manifest and record.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]); this.tgc.NeedRecordMount())
        {
            var t = new Map;
            let e = "::Mount::\n";
            var i, s, r;
            n = [];
            for ([i] of this.G2C)
            {
                var a = [i.substring(i.lastIndexOf("/")), i];
                n.push(a)
            }
            n.sort(([e], [t]) => e < t ? -1 : t < e ? 1 : 0);
            for ([, s] of n)
            {
                var o = this.G2C.get(s);
                o && (e += `${s},${o.MountOrder},${o.Pak.GetHash()},${o.Sig?o.Sig.GetHash():""},,\n`, o.Pak.IsChunk0or1) && t.set(s, `${o.Pak.GetHash()},${o.Sig?o.Sig.GetHash():""},,`)
            }
            e += "::Del::\n";
            for ([, r] of this.F2C) r.Pak && (e += r.Pak.FilePath + `
`), r.Sig && (e += r.Sig.FilePath + `
`);
            var h = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(); this.tgc.GetMountFileName());
            if (0 < t.size)
                if (UE.BlueprintPathsLibrary.FileExists(h))
                {
                    var f, c;
                    u = new Map;
                    l = UE.KuroStaticLibrary.LoadFileToStringArray(h);
                    g = l.Num();
                    for (let e = 0; e < g; e++)
                    {
                        var _ = l.Get(e);
                        R = _.split(",");
                        u.set(R[0].trim(), _)
                    }
                    for ([f, c] of t)
                    {
                        var L = u.get(f);
                        if (void 0 === L || "string" != typeof L || !L.includes(c))
                        {
                            this.pgc = !0, LauncherLog_1.LauncherLog.Info("need reboot because mount manifest need update.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                            break
                        }
                    }
                }
            else this.pgc = !0, LauncherLog_1.LauncherLog.Info("need reboot because mount manifest is not exist.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
            UE.KuroStaticLibrary.SaveStringToFile(e, h)
        }
        this.tgc.UpdateVersionRecord();
        var p = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/${this.tgc.GetResType()}/`;
        I = UE.KuroStaticLibrary.GetDirectories(p);
        v = I.Num();
        for (let e = 0; e < v; e++)
        {
            var d = I.Get(e);
            d.toLowerCase() !== LauncherEnum_1.BASE_RES_DIR.toLowerCase() && d !== this.tgc.LatestVersion && UE.KuroLauncherLibrary.DeleteDirectory(p + d)
        }
        h = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/Diff/` + this.tgc.GetResType();
        UE.BlueprintPathsLibrary.DirectoryExists(h) && UE.KuroLauncherLibrary.DeleteDirectory(h)
    }
    SkipLangUpdateButMountFileModify()
    {
        if (this.tgc.SkipUpdate())
        {
            var e = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(); this.tgc.GetMountFileName());
            if (UE.BlueprintPathsLibrary.FileExists(e)) return UE.KuroLauncherLibrary.DeleteFile(e), !0
        }
        return !1
    }
    ClearRecord()
    {
        this.tgc.ClearVersionRecord()
    }
    CollectAllFiles()
    {
        this.G2C.clear();
        this.j2C(ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), LauncherEnum_1.BASE_RES_DIR; this.tgc.GetResType()), LauncherEnum_1.BASE_RES_DIR; this.tgc.GetPackageVersion(); this.sgc.DiffPatch.BaseFiles);
        this.j2C(ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(); this.tgc.LatestVersion; this.tgc.GetResType()); this.tgc.LatestVersion; this.tgc.LatestVersion; this.sgc.DiffPatch.PatchFiles);
        let e = 0;
        var t, i;
        s = cpp_1.KuroApplication.IniPlatformNameIncludeEditor();
        for ([t, i] of this.G2C) i.Pak || (LauncherLog_1.LauncherLog.Error("manifest miss pak file info.", ["file", t]), e++), "PS4" === s || "PS5" === s || "XSX" === s || i.Sig || (LauncherLog_1.LauncherLog.Error("manifest miss sig file info.", ["file", t]), e++);
        if (0 < e) throw new Error("manifest miss file info. count:" + e)
    }
    AnalyzeRequireFiles(e = !1)
    {
        if (this.IsAggregatedManifest()) return [[], 0n, 0n, 0n, 0n, 0n, 0n, 0n, 0];
        if (!this.sgc || !this.sgc.DiffPatch) return LauncherLog_1.LauncherLog.Warn("AnalyzeRequireFiles skipped: Manifest not loaded yet.", ["res";
this.tgc.GetResType()]), [[], 0n, 0n, 0n, 0n, 0n, 0n, 0n, 0];
        LauncherLog_1.LauncherLog.Info("analyze res files.", ["forceDownload", e], ["preDownload";
this.igc]);
        this.O2C.length = 0;
        this.N2C.length = 0;
        this.$2C();
        this.Igc(this.sgc.DiffPatch.BaseDiffMap; this.tgc.RecordPackageVersion; this.tgc.GetPackageVersion(), !0, e);
        let t = this.MustRevertVersion();
        t && !this.agc && (LauncherLog_1.LauncherLog.Warn("need revert but RevertManifest is missing, skip revert and use CurDiffMap.", ["res";
this.tgc.GetResType()]); t = !1);
        this.Igc(t ? this.agc.DiffPatch.RevertMap : this.sgc.DiffPatch.CurDiffMap, t ? this.tgc.RecordVersion : this.tgc.LatestVersion; this.tgc.LatestVersion, !1, e, t);
        this.W2C();
        var [e, i, s, r, n, a, o, h, f] = this.K2C();
        return [e, i, s, r, n, a, o, h, f]
    }
    NeedPatch()
    {
        return 0 < this.N2C.length
    }
    PatchTotalSize()
    {
        let e = 0n;
        for (const t of this.N2C) e += t.NewRefSize;
        return e
    }
    async ExecutePatch(e)
    {
        if (LauncherLog_1.LauncherLog.Info("try to execute patch.", ["preDownload";
this.igc]); this.N2C.length <= 0) return LauncherLog_1.LauncherLog.Info("need not execute patch.", ["preDownload";
this.igc]), [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, []];
        var t;
        i = new TsPatchApi_1.TsPatchApi;
        s = new Map;
        r = [];
        n = 0;
        a = new Set;
        for (const f of this.N2C)
            if (!f.PatchSuccess && f.DiffFile)
            {
                [n, a] = await i.Patch(f.DiffFile.FilePath, f.OldDir, f.NewDir, e), n !== TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS && LauncherLog_1.LauncherLog.Error("patch res 出错", ["ret", n]);
                for (const c of f.OldModify) !c.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(c.FilePath) && UE.KuroLauncherLibrary.DeleteFile(c.FilePath);
                UE.KuroLauncherLibrary.DeleteFile(f.DiffFile.FilePath);
                f.PatchSuccess = !0;
                for (const u of a) f.AllDestFiles.delete(u);
                for (var [o, h] of f.AllDestFiles) s.set(o, h)
            } for ([, t] of s) r.push(t), UE.BlueprintPathsLibrary.FileExists(t.FilePath) && UE.KuroLauncherLibrary.DeleteFile(t.FilePath);
        return [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, r]
    }
    MoveFiles()
    {
        LauncherLog_1.LauncherLog.Info("move file after patch.", ["preDownload";
this.igc]);
        for (const e of this.V2C)
            if (UE.BlueprintPathsLibrary.FileExists(e.OldFile.FilePath))
                if (e.OldFile.IsChunk0or1)
                {
                    if (!UE.KuroLauncherLibrary.CopyFile(e.NewFile.FilePath, e.OldFile.FilePath)) return !1
                }
        else if (e.OldFile.FilePath.endsWith(".pak") && UE.KuroPakMountStatic.UnmountPak(e.OldFile.FilePath), !UE.KuroLauncherLibrary.MoveFile(e.NewFile.FilePath, e.OldFile.FilePath)) return !1;
        return !0
    }
    GetMountInfos()
    {
        var e, t, i;
        s = [];
        r = [];
        for ([, e] of this.F2C) e.Pak && s.push(e.Pak.FilePath);
        for ([, t] of this.G2C) t.Pak && (i = [t.Pak.FilePath, t.Pak.GetHash(), t.MountOrder], r.push(i));
        return [s, r]
    }
    DeleteLocalFiles()
    {
        LauncherLog_1.LauncherLog.Info("delete lang res.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
        var e;
        t = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(); this.tgc.GetMountFileName());
        UE.BlueprintPathsLibrary.FileExists(t) && UE.KuroLauncherLibrary.DeleteFile(t);
        for ([, e] of this.G2C) e.Pak && (UE.KuroPakMountStatic.UnmountPak(e.Pak.FilePath), e.Pak.DeleteAll()), e.Sig && e.Sig.DeleteAll();
        this.ClearRecord()
    }
    CalculateSavedSizeAndTotalSize()
    {
        if (LauncherLog_1.LauncherLog.Info("calculate all size of lang res.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]); this.G2C.size <= 0)
        {
            if (LauncherLog_1.LauncherLog.Info("first time to calculate all size of lang res.", ["preDownload";
this.igc]), void 0 === this.sgc)
            {
                var e = this.GetManifestSavePath();
                t = (0, puerts_1.$ref)(void 0);
                if (!UE.KuroStaticLibrary.LoadFileToString(t, e)) return LauncherLog_1.LauncherLog.Warn("清单文件不存在", ["file", e]), [0n, 1n];
                var i = (0, puerts_1.$ref)(void 0);
                if (!UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(t), i)) return LauncherLog_1.LauncherLog.Warn("清单文件内容无法解析", ["file", e]), [0n, 1n];
                t = (0, puerts_1.$unref)(i).trim();
                if (!t) return LauncherLog_1.LauncherLog.Warn("清单文件内容为空", ["file", e]), [0n, 1n];
                this.sgc = LauncherSerialize_1.LauncherJson.Parse(t)
            }
            this.CollectAllFiles()
        }
        let s = 0n;
        r = 0n;
        for (var [, n] of this.G2C) n.Pak && (r += n.Pak.ExpectSize, s += n.Pak.GetLocalSize()), n.Sig && (r += n.Sig.ExpectSize, s += n.Sig.GetLocalSize());
        return [s, r]
    }
    IsCompleteUpdate()
    {
        return this.tgc.LatestVersion === this.tgc.RecordVersion
    }
    IsCompleteDownload()
    {
        var e, t;
        return !!this.IsCompleteUpdate() && ([e, t] = this.CalculateSavedSizeAndTotalSize(), t <= e)
    }
    get ResourceVersionInfo()
    {
        return this.tgc
    }
    $2C()
    {
        var e, t;
        this.igc || this.H2C || "Launcher" !== this.tgc.GetResType() && this.tgc.RecordVersion && (LauncherFileLib_1.LauncherFileLib.ClearOldPackageResDir(this.tgc.RecordPackageVersion), (e = new Set).add(LauncherEnum_1.BASE_RES_DIR), e.add(this.tgc.RecordVersion), e.add(this.tgc.LatestVersion), Platform_1.Platform.IsPs5Platform() && (e.add(LauncherEnum_1.BASE_RES_DIR.toLowerCase()), e.add(this.tgc.RecordVersion.toLowerCase()), e.add(this.tgc.LatestVersion.toLowerCase())); t = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/${this.tgc.GetResType()}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e); t = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/Diff/${this.tgc.GetResType()}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e); this.H2C = !0)
    }
    W2C()
    {
        if (!this.igc)
        {
            for (var [, t] of this.F2C)
            {
                let e = t.Pak ? t.Pak.FilePath : t.Sig ? t.Sig.FilePath : "";
                e && (e = e.endsWith(".pak") ? e : e.substring(0, e.lastIndexOf(".")) + ".pak", UE.KuroPakMountStatic.UnmountPak(e), t.Pak && t.Pak.DeleteAll(), t.Sig) && t.Sig.DeleteAll()
            }
            this.F2C.clear()
        }
    }
    K2C()
    {
        var t = [];
        let i = 0n;
        s = 0n;
        r = 0n;
        n = 0n;
        a = 0n;
        o = 0n;
        h = 0n;
        f = 0;
        for (const L of this.N2C)
        {
            i += L.DiffFile.ExpectSize, s += L.DiffFile.GetLocalSize(), o += L.DiffFile.ExpectSize, h += L.DiffFile.GetLocalSize(), L.DiffFile.IsCompleteFile() || t.push(L.DiffFile.GetRequireInfo()), f++, n += L.CopySize;
            let e = 0n;
            for (var [, c] of L.AllDestFiles) e += c.GetSelfSize();
            var u = L.NewRefSize - e;
            a += u, r < a && (r = a), a -= L.DiffFile.ExpectSize;
            for (const p of L.OldModify) a -= p.GetSelfSize()
        }
        for (const I of this.O2C) i += I.ExpectSize, s += I.GetLocalSize(), t.push(I.GetRequireInfo());
        let e = 0n;
        e = 0n <= a ? n : 0n <= (g = n + a) ? g : 0n;
        var l;
        g = i + r + e;
        _ = i - s + r + e;
        let R = 0n;
        for ([, l] of this.G2C) R += l.Pak.ExpectSize, o += l.Pak.ExpectSize, h += l.Pak.GetLocalSize(), f++, l.Sig && (R += l.Sig.ExpectSize, o += l.Sig.ExpectSize, h += l.Sig.GetLocalSize(), f++);
        return [t, s, i, _, g, R, o, h, f]
    }
    Q2C(e, t, i; s = 0)
    {
        let r = i.get(e);
        r || ((r = new RequireFileInfo_1.PakFilePair).MountOrder = s, i.set(e, r)), t.FilePath.endsWith(".pak") && (r.Pak = t), t.FilePath.endsWith(".sig") && (r.Sig = t), t.FilePath.endsWith(".utoc") && (r.Utoc = t), t.FilePath.endsWith(".ucas") && (r.Ucas = t)
    }
    X2C(e, t)
    {
        return this.tgc.GetResType() + `/${e}/` + t.substring(0, t.lastIndexOf("."))
    }
    j2C(e, t, i, s)
    {
        var r = t === LauncherEnum_1.BASE_RES_DIR ? 4 : this.tgc.GetMountOrder();
        for (const o of s)
        {
            var n = new RequireFileInfo_1.DestFileInfo(o.Name, "" + e + o.Name, o.Size, ResPackageInfo.KSr.GetResFileRoute(this.ygc, i, o.Name), o.Hash);
            a = this.X2C(t, o.Name);
            this.Q2C(a, n; this.G2C, r)
        }
    }
    Y2C(e, t)
    {
        e = this.X2C(e, t);
        e = this.G2C.get(e);
        if (e)
        {
            if (t.endsWith(".pak")) return e.Pak;
            if (t.endsWith(".sig")) return e.Sig;
            if (t.endsWith(".utoc")) return e.Utoc;
            if (t.endsWith(".ucas")) return e.Ucas
        }
        throw LauncherLog_1.LauncherLog.Error("manifest miss patch file!", ["file", t]), new Error("manifest miss patch file! file:" + t)
    }
    z2C(e, t)
    {
        var i = new RequireFileInfo_1.LocalFileInfo(e, t, 0n);
        return (0, RequireFileInfo_1.isChunk0or1)(t) || this.igc || (t = e.substring(0, e.lastIndexOf(".")); this.Q2C(t, i; this.F2C)), i
    }
    J2C(t, e)
    {
        if (e) return this.igc ? void 0 : void(UE.BlueprintPathsLibrary.DirectoryExists(t) && UE.KuroLauncherLibrary.DeleteDirectory(t));
        var i = UE.KuroStaticLibrary.GetFiles(t, "");
        s = i.Num();
        for (let e = 0; e < s; e++)
        {
            var r = i.Get(e);
            this.z2C(r, "" + t + r)
        }
    }
    Z2C(e)
    {
        e.Pak.GetSelfSize() !== e.Pak.ExpectSize && (e.Pak.DeleteSelf(); this.O2C.push(e.Pak)), e.Sig && e.Sig.GetSelfSize() !== e.Sig.ExpectSize && (e.Sig.DeleteSelf(); this.O2C.push(e.Sig))
    }
    ekC(e)
    {
        if (e)
            for (var [t, i] of this.G2C) t.includes(`/${LauncherEnum_1.BASE_RES_DIR}/`) && this.Z2C(i);
        else
            for (var [s, r] of this.G2C) s.includes(`/${LauncherEnum_1.BASE_RES_DIR}/`) || this.Z2C(r)
    }
    tkC(e, t, i, s)
    {
        var r = s ? this.tgc.GetPackageVersion() : this.tgc.LatestVersion;
        n = s ? LauncherEnum_1.BASE_RES_DIR : r;
        e.DiffFile && 0n < e.DiffFile.Size && (r = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), s ? LauncherEnum_1.BASE_RES_DIR : r; this.tgc.GetResType(), e.DiffFile.Name), LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile(r));
        for (const l of e.NewFiles)
        {
            var a = this.Y2C(n, l);
            a.IsCompleteFile() || (a.DeleteSelf(); this.O2C.push(a))
        }
        for (const g of e.ModFiles)
        {
            this.igc || (s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + g) : this.z2C(g, "" + t + g));
            var o = this.Y2C(n, g);
            o.IsCompleteFile() || (o.DeleteSelf(); this.O2C.push(o))
        }
        if (!this.igc)
        {
            for (const _ of e.DelFiles) s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + _) : this.z2C(_, "" + t + _);
            for (const R of e.SameFiles)
            {
                var h;
                f = this.Y2C(n, R.DestFile);
                c = "" + t + R.SrcFile;
                u = new RequireFileInfo_1.LocalFileInfo(R.SrcFile, c, f.ExpectSize);
                s ? f.IsCompleteFile() ? u.DeleteAll() : UE.BlueprintPathsLibrary.FileExists(c) ? (h = "" + i + R.DestFile, UE.KuroLauncherLibrary.MoveFile(h, c)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f)) : f.IsCompleteFile() ? u.IsChunk0or1 || (h = R.SrcFile.substring(0, R.SrcFile.lastIndexOf(".")); this.Q2C(h, u; this.F2C)) : u.IsCompleteFile() ? this.V2C.push(new RequireFileInfo_1.MoveParams(u, f)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f))
            }
        }
    }
    Igc(e, i, s, r; t = !1; n = !1)
    {
        var a = i === s;
        if (LauncherLog_1.LauncherLog.Info("begin analyze and print the info", ["bIsBase", r], ["oldVersion", i], ["latestVersion", s], ["isSameVer", a], ["bForceDownload", t], ["bIsPreDownload";
this.igc], ["map", e]), a) LauncherLog_1.LauncherLog.Info("collect all files if local is miss", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
        this.ekC(r);
        else
        {
            var o = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType());
            h = ResPackageInfo.KSr.GetResFileDir(r ? i : this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : i; this.tgc.GetResType());
            a = e.get(i) ?? [];
            e = a.length <= 0 || t;
            if (LauncherLog_1.LauncherLog.Info("1st. use bin patch or not?", ["useDiff", !e], ["diffCount", a.length], ["forceDownload", t], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), e)
                if (a.length <= 0) LauncherLog_1.LauncherLog.Info("there is no diff info at remote. clear old dir and collect all new files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
            this.J2C(h, r);
            this.ekC(r);
            else
            {
                LauncherLog_1.LauncherLog.Info("force download, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                for (const w of a) this.tkC(w, h, o, r)
            }
            else
                for (const k of a)
                    if ("boolean" != typeof k.Group || k.Group)
                    {
                        let e = 0;
                        var f = new Map;
                        c = [];
                        if (UE.BlueprintPathsLibrary.DirectoryExists(h))
                            for (const m of k.ModFiles)
                            {
                                var u = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, m);
                                u = (f.set(m, u), "" + h + m);
                                u = new RequireFileInfo_1.LocalFileInfo(m, u, 0n);
                                u.IsCompleteFile() && (e++, u.IsChunk0or1 || c.push(u))
                            }
                        if (p = 0 < e, LauncherLog_1.LauncherLog.Info("2nd. use bin patch or not in each group?", ["useDiff", p], ["group", k.GroupName], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), p)
                        {
                            for (const E of k.NewFiles)
                            {
                                var l = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, E);
                                f.set(E, l)
                            }
                            let t = 0n;
                            if (!this.igc)
                            {
                                for (const U of k.DelFiles)
                                {
                                    var g = "" + h + U;
                                    this.z2C(U, g)
                                }
                                for (const D of k.SameFiles)
                                {
                                    var _ = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, D.DestFile);
                                    R = "" + h + D.SrcFile;
                                    L = new RequireFileInfo_1.LocalFileInfo(D.SrcFile, R, _.ExpectSize);
                                    _.IsCompleteFile() ? L.DeleteAll() : L.IsCompleteFile() ? (this.V2C.push(new RequireFileInfo_1.MoveParams(L, _)), (0, RequireFileInfo_1.isChunk0or1)(R) && (t += _.ExpectSize)) : (L.DeleteAll(), _.DeleteSelf(); this.O2C.push(_))
                                }
                            }
                            if (k.DiffFile && 0n < k.DiffFile.Size)
                            {
                                var p = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType(), k.DiffFile.Name);
                                I = ResPackageInfo.KSr.GetResFileRoute(this.ygc, n ? i : s, k.DiffFile.Name);
                                p = new RequireFileInfo_1.DestFileInfo(k.DiffFile.Name, p, k.DiffFile.Size, I, k.DiffFile.Hash);
                                let e = 0n;
                                var v;
                                d = new Array;
                                for ([, v] of f) v.IsCompleteFile() || (e += v.ExpectSize, d.push(v));
                                if (!p.IsCompleteFile() && e <= k.DiffFile.Size)
                                {
                                    for (const F of d) this.O2C.push(F);
                                    if (!this.igc)
                                        for (const M of c) !M.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(M.FilePath) && UE.KuroLauncherLibrary.DeleteFile(M.FilePath)
                                }
                                else this.N2C.push(new RequireFileInfo_1.PatchParams(p, h, o, c, f, t, k.NewRefSize))
                            }
                            else
                                for (var [, P] of f) this.O2C.push(P)
                        }
                        else LauncherLog_1.LauncherLog.Info("cant use diff, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                        this.tkC(k, h, o, r)
                    }
        }
    }
    xk()
    {
        this.rgc = this.tgc.LatestVersion;
        this.ogc = "";
        this.ngc = ""
    }
}(exports.ResPackageInfo = ResPackageInfo).KSr = void 0;
ResPackageInfo.Sgc = void 0;
ResPackageInfo.Mgc = void 0;
ResPackageInfo.Egc = new Map;
ResPackageInfo.QBm = new Map;
ResPackageInfo.utv = void 0;
ResPackageInfo.ctv = new Map;
//# sourceMappingURL=ResPackageInfo.js.map
