"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResPackageInfo = exports.PackageSpaceModel = void 0;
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
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
PatchManifest_1 = require("./PatchManifest");
RequireFileInfo_1 = require("./RequireFileInfo");
ResVersionInfo_1 = require("./ResVersionInfo");
TsPatchApi_1 = require("./TsPatchApi");
class PackageSpaceModel
{
    constructor()
    {
        this.DownloadSize = 0n;
        this.SavedSize = 0n;
        this.PatchPeak = 0n;
        this.PatchNetDelta = 0n;
        this.CopySize = 0n
    }
    Reset()
    {
        this.DownloadSize = 0n;
        this.SavedSize = 0n;
        this.PatchPeak = 0n;
        this.PatchNetDelta = 0n;
        this.CopySize = 0n
    }
}
exports.PackageSpaceModel = PackageSpaceModel;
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
        this.HadDeletion = !1;
        this.vgc = !1;
        this.O2C = [];
        this.G2C = new Map;
        this.F2C = new Map;
        this.N2C = [];
        this.V2C = [];
        this.H2C = !1;
        this.SpaceModel = new PackageSpaceModel;
        this.JSS = new Map;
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
        var i, s, a, r;
        n = BaseConfigController_1.BaseConfigController.GetResUri();
        e = (ResPackageInfo.Sgc = new ResPackageInfo(n, new ResVersionInfo_1.LauncherVersionInfo(t, e.Version, e.IndexSha1)), RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("resource"));
        if (!e) throw new Error("远程版本配置中，没有resource的信息");
        ResPackageInfo.Mgc = new ResPackageInfo(n, new ResVersionInfo_1.ResourceVersionInfo(t, e.Version, e.IndexSha1));
        for (const u of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines())
            if (!ResPackageInfo.Egc.has(u.AudioCode))
            {
                var o = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get(u.AudioCode);
                if (!o) throw new Error(`远程版本配置中，没有多语言${u.AudioCode}的信息`);
                o = new ResPackageInfo(n, new ResVersionInfo_1.LanguageVersionInfo(t, o.Version, o.IndexSha1, u.AudioCode));
                ResPackageInfo.Egc.set(u.AudioCode, o)
            } for ([i, s] of RemoteConfig_1.RemoteInfo.NewConfig.ResVersions) i.startsWith("Option_") && (a = i.replace("Option_", ""); r = new ResPackageInfo(n, new ResVersionInfo_1.OptionalDownloadVersionInfo(t, s.Version, s.IndexSha1, a)), ResPackageInfo.QBm.set(a, r));
        ResPackageInfo.Gov = void 0;
        var h, f;
        e = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("ManifestAggregated");
        e && (ResPackageInfo.Gov = new ResPackageInfo(n, new ResVersionInfo_1.AggregatedManifestVersionInfo(t, e.Version, e.IndexSha1)));
        ResPackageInfo.DvS.length = 0;
        for ([h, f] of RemoteConfig_1.RemoteInfo.NewTierConfig)
        {
            var c = ResPackageInfo.BuildTierPacks(f, (0, LauncherDeviceTierLib_1.TierToLabel)(h));
            if (h === RemoteConfig_1.RemoteInfo.ActiveTier)
            {
                for (const l of c) ResPackageInfo.DvS.push(l);
                LauncherLog_1.LauncherLog.Info("已构建分级档位包", ["tier", (0, LauncherDeviceTierLib_1.TierToLabel)(h)], ["count", c.length])
            }
        }
    }
    static BuildTierPacks(e, t)
    {
        var i, s, a, r, n;
        o = [];
        h = AppUtil_1.AppUtil.GetAppVersion();
        f = BaseConfigController_1.BaseConfigController.GetResUri();
        c = (0, LauncherDeviceTierLib_1.LabelToTier)(t);
        u = e.ResVersions.get("resource");
        l = (u && (u = new ResPackageInfo(f, new ResVersionInfo_1.TierResourceVersionInfo(h, u.Version, u.IndexSha1, t)), o.push(u), ResPackageInfo.Mgc?.SetTierPackageInfo(c, u)), new Set);
        for (const _ of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines()) l.has(_.AudioCode) || (i = e.ResVersions.get(_.AudioCode)) && (l.add(_.AudioCode); i = new ResPackageInfo(f, new ResVersionInfo_1.TierLanguageVersionInfo(h, i.Version, i.IndexSha1, _.AudioCode, t)), o.push(i), ResPackageInfo.Egc.get(_.AudioCode)?.SetTierPackageInfo(c, i));
        for ([s, a] of e.ResVersions) s.startsWith("Option_") && (r = s.replace("Option_", ""); n = new ResPackageInfo(f, new ResVersionInfo_1.TierOptionalDownloadVersionInfo(h, a.Version, a.IndexSha1, r, t)), o.push(n), ResPackageInfo.QBm.get(r)?.SetTierPackageInfo(c, n));
        return o
    }
    static get LauncherInfo()
    {
        return ResPackageInfo.Sgc
    }
    static get ResourceInfo()
    {
        return ResPackageInfo.Mgc
    }
    static GetAllTierInfos()
    {
        return ResPackageInfo.DvS
    }
    static GetAllTierableBaseInfos()
    {
        return [ResPackageInfo.Mgc, ...ResPackageInfo.Egc.values(), ...ResPackageInfo.QBm.values()]
    }
    static EnumerateWithTierChild(e, t)
    {
        var i = [];
        s = new Set;
        for (const r of e)
        {
            s.has(r) || (s.add(r), i.push(r));
            var a = r.GetTierPackageInfo(t);
            a && !s.has(a) && (s.add(a), i.push(a))
        }
        return i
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
        return ResPackageInfo.Gov
    }
    static get RoleVoiceInfos()
    {
        return ResPackageInfo.qov
    }
    static GetAllRoleVoiceInfos()
    {
        return Array.from(ResPackageInfo.qov.values())
    }
    static GetRoleVoiceInfo(e)
    {
        return ResPackageInfo.qov.get(e)
    }
    static BuildAggregatedItems(e, t)
    {
        ResPackageInfo.Gov && (e = LauncherSerialize_1.LauncherJson.Parse(e); t = t ? LauncherSerialize_1.LauncherJson.Parse(t) : void 0, ResPackageInfo.Oov(e, t))
    }
    static Oov(t, i)
    {
        ResPackageInfo.qov.clear();
        var s = AppUtil_1.AppUtil.GetAppVersion();
        a = BaseConfigController_1.BaseConfigController.GetResUri();
        r = ResPackageInfo.Gov.ResourceVersionInfo.LatestVersion;
        e = ResPackageInfo.Gov.ResourceVersionInfo.ManifestHash;
        n = new Map;
        e && n.set(r, e);
        for (const h of Object.keys(t))
            if (h.startsWith("role_lang_"))
            {
                var o = new ResPackageInfo(a, new ResVersionInfo_1.RoleVoiceItemVersionInfo(s, r, n, h));
                let e = i?.[h];
                !e && i && ((e = new PatchManifest_1.PatchManifestJson).DiffPatch = new PatchManifest_1.PatchManifest);
                o.SetManifest(t[h], e), o.CollectAllFiles(), ResPackageInfo.qov.set(h, o)
            } LauncherLog_1.LauncherLog.Info("BuildRoleVoiceItems done.", ["count", ResPackageInfo.qov.size])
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
    SetTierPackageInfo(e, t)
    {
        this.JSS.set(e, t)
    }
    GetTierPackageInfo(e)
    {
        if (e !== LauncherDeviceTierLib_1.ETier.None) return this.JSS.get(e)
    }
    HasTierPackageInfo(e)
    {
        return e !== LauncherDeviceTierLib_1.ETier.None && this.JSS.has(e)
    }
    GetAllTierPackageInfos()
    {
        return [...this.JSS.values()]
    }
    EnumerateExpectedTargetFiles(e)
    {
        if (this.sgc && this.sgc.DiffPatch)
        {
            var t = this.tgc.GetPackageVersion();
            i = this.tgc.GetResType();
            s = this.tgc.LatestVersion;
            a = this.sgc.DiffPatch.BaseFiles;
            if (a)
                for (const r of a) r.Hash && e(r.Name, r.Hash, r.Size, ResPackageInfo.KSr.GetResFilePath(t, LauncherEnum_1.BASE_RES_DIR, i, r.Name));
            a = this.sgc.DiffPatch.PatchFiles;
            if (a)
                for (const n of a) n.Hash && e(n.Name, n.Hash, n.Size, ResPackageInfo.KSr.GetResFilePath(t, s, i, n.Name))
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
            var i, s, a;
            r = [];
            for ([i] of this.G2C)
            {
                var n = [i.substring(i.lastIndexOf("/")), i];
                r.push(n)
            }
            r.sort(([e], [t]) => e < t ? -1 : t < e ? 1 : 0);
            for ([, s] of r)
            {
                var o = this.G2C.get(s);
                o && (e += `${s},${o.MountOrder},${o.Pak.GetHash()},${o.Sig?o.Sig.GetHash():""},,\n`, o.Pak.IsChunk0or1) && t.set(s, `${o.Pak.GetHash()},${o.Sig?o.Sig.GetHash():""},,`)
            }
            e += "::Del::\n";
            for ([, a] of this.F2C) a.Pak && (e += a.Pak.FilePath + `
`), a.Sig && (e += a.Sig.FilePath + `
`);
            var h = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(); this.tgc.GetMountFileName());
            if (0 < t.size)
                if (UE.BlueprintPathsLibrary.FileExists(h))
                {
                    var f, c;
                    u = new Map;
                    l = UE.KuroStaticLibrary.LoadFileToStringArray(h);
                    _ = l.Num();
                    for (let e = 0; e < _; e++)
                    {
                        var g = l.Get(e);
                        L = g.split(",");
                        u.set(L[0].trim(), g)
                    }
                    for ([f, c] of t)
                    {
                        var k = u.get(f);
                        if (void 0 === k || "string" != typeof k || !k.includes(c))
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
        var P = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/${this.tgc.GetResType()}/`;
        R = UE.KuroStaticLibrary.GetDirectories(P);
        p = R.Num();
        for (let e = 0; e < p; e++)
        {
            var I = R.Get(e);
            I.toLowerCase() !== LauncherEnum_1.BASE_RES_DIR.toLowerCase() && I !== this.tgc.LatestVersion && (UE.KuroLauncherLibrary.DeleteDirectory(P + I); this.HadDeletion = !0)
        }
        h = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/Diff/` + this.tgc.GetResType();
        UE.BlueprintPathsLibrary.DirectoryExists(h) && (UE.KuroLauncherLibrary.DeleteDirectory(h); this.HadDeletion = !0)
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
    AnalyzeRequireFiles(e = !1; t = LauncherDeviceTierLib_1.ETier.None)
    {
        var i = this.AnalyzeSelfRequireFiles(e);
        s = this.GetTierPackageInfo(t);
        return s ? (e = s.AnalyzeSelfRequireFiles(e); e = ResPackageInfo.ZSS(i, e); this.SpaceModel.DownloadSize += s.SpaceModel.DownloadSize; this.SpaceModel.SavedSize += s.SpaceModel.SavedSize; this.SpaceModel.PatchPeak += s.SpaceModel.PatchPeak; this.SpaceModel.PatchNetDelta += s.SpaceModel.PatchNetDelta; this.SpaceModel.CopySize += s.SpaceModel.CopySize, e) : (t !== LauncherDeviceTierLib_1.ETier.None && LauncherLog_1.LauncherLog.Info("AnalyzeRequireFiles 无对应档位子包, 按 base 分析.", ["res";
this.tgc.GetResType()], ["tier", (0, LauncherDeviceTierLib_1.TierToLabel)(t)]), i)
    }
    static ZSS(e, t)
    {
        return [[...e[0], ...t[0]], e[1] + t[1], e[2] + t[2], e[3] + t[3], e[4] + t[4], e[5] + t[5], e[6] + t[6], e[7] + t[7], e[8] + t[8]]
    }
    AnalyzeSelfRequireFiles(e = !1)
    {
        if (this.IsAggregatedManifest()) return this.SpaceModel.Reset(), [[], 0n, 0n, 0n, 0n, 0n, 0n, 0n, 0];
        if (!this.sgc || !this.sgc.DiffPatch) return LauncherLog_1.LauncherLog.Warn("AnalyzeRequireFiles skipped: Manifest not loaded yet.", ["res";
this.tgc.GetResType()]);
        this.SpaceModel.Reset(), [[], 0n, 0n, 0n, 0n, 0n, 0n, 0n, 0];
        LauncherLog_1.LauncherLog.Info("analyze res files.", ["forceDownload", e], ["preDownload";
this.igc]);
        this.O2C.length = 0;
        this.N2C.length = 0;
        this.$2C();
        this.Igc(this.sgc.DiffPatch.BaseDiffMap; this.tgc.RecordPackageVersion; this.tgc.GetPackageVersion(), !0, e);
        this.Igc(this.MustRevertVersion() ? this.agc.DiffPatch.RevertMap : this.sgc.DiffPatch.CurDiffMap; this.tgc.RecordVersion; this.tgc.LatestVersion, !1, e; this.MustRevertVersion());
        this.W2C();
        var [e, t, i, s, a, r, n, o, h] = this.K2C();
        return [e, t, i, s, a, r, n, o, h]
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
this.igc]); this.N2C.length <= 0)
        {
            LauncherLog_1.LauncherLog.Info("need not execute patch.", ["preDownload";
this.igc]);
            const s = [];
            return this.CollectHashFailedPaks(s), [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, s]
        }
        var t = new TsPatchApi_1.TsPatchApi;
        i = new Map;
        const s = [];
        var a;
        r = 0;
        n = new Set;
        for (const f of this.N2C)
            if (!f.PatchSuccess && f.DiffFile)
            {
                for (const c of f.AllDestFiles.values()) this.qPM(c.FilePath) && (this.FPM(c.FilePath), UE.KuroPakMountStatic.UnmountPak(c.FilePath));
[r, n] = await t.Patch(f.DiffFile.FilePath, f.OldDir, f.NewDir, e), r !== TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS && LauncherLog_1.LauncherLog.Error("patch res 出错", ["ret", r]);
                for (const u of f.OldModify) !u.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(u.FilePath) && UE.KuroLauncherLibrary.DeleteFile(u.FilePath);
                UE.KuroLauncherLibrary.DeleteFile(f.DiffFile.FilePath);
                f.PatchSuccess = !0;
                for (const l of n) f.AllDestFiles.delete(l);
                for (var [o, h] of f.AllDestFiles) i.set(o, h)
            } for ([, a] of i) s.push(a);
        this.qPM(a.FilePath) ? this.NPM(a.FilePath) : UE.BlueprintPathsLibrary.FileExists(a.FilePath) && UE.KuroLauncherLibrary.DeleteFile(a.FilePath);
        return this.CollectHashFailedPaks(s, !0), [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, s]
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
        a = [];
        for ([, e] of this.F2C) e.Pak && s.push(e.Pak.FilePath);
        for ([, t] of this.G2C) t.Pak && (i = [t.Pak.FilePath, t.Pak.GetHash(), t.MountOrder], a.push(i));
        return [s, a]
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
    static GetPlatformName()
    {
        return ResPackageInfo.KSr.GetPlatform()
    }
    DeleteTierLocalFiles()
    {
        var e = this.tgc.GetResType();
        t = this.tgc.GetMountFileName();
        i = new Set([this.tgc.GetPackageVersion()]);
        s = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadConfig, "");
        a = (s && i.add(s), []);
        for (const u of i)
        {
            var r;
            n = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${u}/${e}/`;
            o = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${u}/Diff/${e}/`;
            h = (LauncherLog_1.LauncherLog.Info("删除档位包本地资源", ["res", e], ["dir", n]), UE.KuroStaticLibrary.GetFilesRecursive(n, "*.pak", !0, !1));
            f = h.Num();
            for (let e = 0; e < f; e++)
            {
                var c = h.Get(e);
                LauncherLog_1.LauncherLog.Info("开始删旧档位文件", ["file", c]), UE.KuroPakMountStatic.UnmountPak(c), UE.KuroLauncherLibrary.DeleteFile(c)
            }
            UE.KuroLauncherLibrary.DeleteDirectory(n), UE.KuroLauncherLibrary.DeleteDirectory(o), 0 < t.length && (r = ResPackageInfo.KSr.GetMountManifestPath(u, t), UE.BlueprintPathsLibrary.FileExists(r)) && UE.KuroLauncherLibrary.DeleteFile(r), a.push(n, o)
        }
        return a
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
        a = 0n;
        for (var [, r] of this.G2C) r.Pak && (a += r.Pak.ExpectSize, s += r.Pak.GetLocalSize()), r.Sig && (a += r.Sig.ExpectSize, s += r.Sig.GetLocalSize());
        return [s, a]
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
        this.igc || this.H2C || "Launcher" !== this.tgc.GetResType() && this.tgc.RecordVersion && (LauncherFileLib_1.LauncherFileLib.ClearOldPackageResDir(this.tgc.RecordPackageVersion), LauncherFileLib_1.LauncherFileLib.HadDeletion && (this.HadDeletion = !0), (e = new Set).add(LauncherEnum_1.BASE_RES_DIR), e.add(this.tgc.RecordVersion), e.add(this.tgc.LatestVersion), Platform_1.Platform.IsPs5Platform() && (e.add(LauncherEnum_1.BASE_RES_DIR.toLowerCase()), e.add(this.tgc.RecordVersion.toLowerCase()), e.add(this.tgc.LatestVersion.toLowerCase())); t = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/${this.tgc.GetResType()}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e), LauncherFileLib_1.LauncherFileLib.HadDeletion && (this.HadDeletion = !0); t = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/Diff/${this.tgc.GetResType()}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e), LauncherFileLib_1.LauncherFileLib.HadDeletion && (this.HadDeletion = !0); this.H2C = !0)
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
        a = 0n;
        r = 0n;
        n = 0n;
        o = 0n;
        h = 0n;
        f = 0;
        for (const k of this.N2C)
        {
            i += k.DiffFile.ExpectSize, s += k.DiffFile.GetLocalSize(), o += k.DiffFile.ExpectSize, h += k.DiffFile.GetLocalSize(), k.DiffFile.IsCompleteFile() || t.push(k.DiffFile.GetRequireInfo()), f++, r += k.CopySize;
            let e = 0n;
            for (var [, c] of k.AllDestFiles) e += c.GetSelfSize();
            var u = k.NewRefSize - e;
            n += u, a < n && (a = n), n -= k.DiffFile.ExpectSize;
            for (const P of k.OldModify) n -= P.GetSelfSize()
        }
        for (const R of this.O2C) i += R.ExpectSize, s += R.GetLocalSize(), t.push(R.GetRequireInfo());
        let e = 0n;
        e = 0n <= n ? r : 0n <= (_ = r + n) ? _ : 0n;
        var l;
        _ = i + a + e;
        g = i - s + a + e;
        this.SpaceModel.DownloadSize = i;
        this.SpaceModel.SavedSize = s;
        this.SpaceModel.PatchPeak = a;
        this.SpaceModel.PatchNetDelta = n;
        this.SpaceModel.CopySize = r;
        let L = 0n;
        for ([, l] of this.G2C) L += l.Pak.ExpectSize, o += l.Pak.ExpectSize, h += l.Pak.GetLocalSize(), f++, l.Sig && (L += l.Sig.ExpectSize, o += l.Sig.ExpectSize, h += l.Sig.GetLocalSize(), f++);
        return [t, s, i, g, _, L, o, h, f]
    }
    Q2C(e, t, i; s = 0)
    {
        let a = i.get(e);
        a || ((a = new RequireFileInfo_1.PakFilePair).MountOrder = s, i.set(e, a)), t.FilePath.endsWith(".pak") && (a.Pak = t), t.FilePath.endsWith(".sig") && (a.Sig = t), t.FilePath.endsWith(".utoc") && (a.Utoc = t), t.FilePath.endsWith(".ucas") && (a.Ucas = t)
    }
    X2C(e, t)
    {
        return this.tgc.GetResType() + `/${e}/` + t.substring(0, t.lastIndexOf("."))
    }
    j2C(e, t, i, s)
    {
        var a = t === LauncherEnum_1.BASE_RES_DIR ? 4 : this.tgc.GetMountOrder();
        for (const o of s)
        {
            var r = new RequireFileInfo_1.DestFileInfo(o.Name, "" + e + o.Name, o.Size, ResPackageInfo.KSr.GetResFileRoute(this.ygc, i, o.Name), o.Hash);
            n = this.X2C(t, o.Name);
            this.Q2C(n, r; this.G2C, a)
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
            var a = i.Get(e);
            this.z2C(a, "" + t + a)
        }
    }
    Z2C(e)
    {
        var t = e.Pak;
        t.GetSelfSize() !== t.ExpectSize ? (this.qPM(t.FilePath) ? this.NPM(t.FilePath) : t.DeleteSelf(); this.O2C.push(t)) : this.igc || this.tgc.RecordVersion !== this.tgc.LatestVersion || this.VPM(t) || this.O2C.push(t), e.Sig && e.Sig.GetSelfSize() !== e.Sig.ExpectSize && (e.Sig.DeleteSelf(); this.O2C.push(e.Sig))
    }
    CollectHashFailedPaks(e; i = !1)
    {
        if (!this.igc && Platform_1.Platform.IsAndroidPlatform())
        {
            var s = new Set(e.map(e => e.FilePath));
            for (const t of this.G2C.values())
            {
                var a = t.Pak;
                if (a && this.qPM(a.FilePath))
                    if (s.has(a.FilePath))
                    {
                        this.FPM(a.FilePath);
                        for (let e = this.V2C.length - 1; 0 <= e;
                            --e) this.V2C[e].NewFile.FilePath === a.FilePath && this.V2C.splice(e, 1)
                    }
                else
                {
                    let t = !1;
                    for (let e = 0; e < this.V2C.length;)
                    {
                        var r = this.V2C[e];
                        if (r.NewFile.FilePath !== a.FilePath) ++e;
                        else
                        {
                            if (this.FPM(a.FilePath), UE.BlueprintPathsLibrary.FileExists(r.OldFile.FilePath))
                            {
                                if (UE.KuroPakMountStatic.UnmountPak(r.OldFile.FilePath), UE.KuroPakMountStatic.UnmountPak(a.FilePath), !UE.KuroLauncherLibrary.MoveFile(a.FilePath, r.OldFile.FilePath)) throw LauncherLog_1.LauncherLog.Error("[PakHashCheck37] 目标 pak 提前移动失败", ["source", r.OldFile.FilePath], ["target", a.FilePath]), new Error("PakHashCheck37 move failed: " + a.FilePath);
                                t = !0, LauncherLog_1.LauncherLog.Info("[PakHashCheck37] 目标 pak 已移动，开始检查", ["file", a.FilePath])
                            }
                            this.V2C.splice(e, 1)
                        }
                    }
                    this.VPM(a, i || t) || (e.push(a), s.add(a.FilePath), LauncherLog_1.LauncherLog.Warn("[PakHashCheck37] 执行阶段检查失败，加入 miss 补下载", ["file", a.FilePath], ["forceCheck", i || t]))
                }
            }
        }
    }
    qPM(e)
    {
        var t;
        return !(this.igc || !Platform_1.Platform.IsAndroidPlatform()) && (t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")), "pakchunk36-Android_ASTC_P.pak" === (e = e.substring(t + 1)) || "pakchunk40-Android_ASTC_P.pak" === e || "pakchunk41-Android_ASTC_P.pak" === e)
    }
    FPM(e)
    {
        if (this.qPM(e) && !LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSavedString(e)) throw LauncherLog_1.LauncherLog.Error("[PakHashCheck37] 清除旧记录失败", ["file", e]), new Error("PakHashCheck37 clear record failed: " + e)
    }
    NPM(e)
    {
        if (this.FPM(e), UE.BlueprintPathsLibrary.FileExists(e))
        {
            if (UE.KuroPakMountStatic.UnmountPak(e), !UE.KuroLauncherLibrary.DeleteFile(e)) throw LauncherLog_1.LauncherLog.Error("[PakHashCheck37] 卸载后删除失败", ["file", e]), new Error("PakHashCheck37 delete failed: " + e);
            LauncherLog_1.LauncherLog.Info("[PakHashCheck37] 已卸载并删除目标文件", ["file", e])
        }
    }
    VPM(e; t = !1)
    {
        var i = e.FilePath;
        if (this.qPM(i))
        {
            var s = UE.KuroLauncherLibrary.GetFileSize(i) === e.ExpectSize;
            e = e.GetHash();
            a = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSavedString(i);
            if (!s) return this.NPM(i), LauncherLog_1.LauncherLog.Warn("[PakHashCheck37] 大小不符，等待重下载", ["file", i]), !1;
            if (t || a !== e)
            {
                this.FPM(i);
                s = Date.now();
                t = (LauncherLog_1.LauncherLog.Info("[PakHashCheck37] 开始校验", ["file", i], ["hash", e]), UE.KuroLauncherLibrary.CheckFileSha1(i, e.toUpperCase()));
                if (LauncherLog_1.LauncherLog.Info("[PakHashCheck37] 校验结束", ["file", i], ["success", t], ["elapsedMs", Date.now() - s]), !t) return LauncherLog_1.LauncherLog.Warn("[PakHashCheck37] 哈希不符，删除文件等待重下载", ["file", i]);
                this.NPM(i), !1;
                LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString(i, e) || LauncherLog_1.LauncherLog.Warn("[PakHashCheck37] 校验成功，但记录写入失败，下次将重新校验", ["file", i])
            }
            else LauncherLog_1.LauncherLog.Info("[PakHashCheck37] 已通过校验，跳过 SHA1", ["file", i])
        }
        return !0
    }
    ekC(e)
    {
        if (e)
            for (var [t, i] of this.G2C) t.includes(`/${LauncherEnum_1.BASE_RES_DIR}/`) && this.Z2C(i);
        else
            for (var [s, a] of this.G2C) s.includes(`/${LauncherEnum_1.BASE_RES_DIR}/`) || this.Z2C(a)
    }
    tkC(e, t, i, s)
    {
        var a = s ? this.tgc.GetPackageVersion() : this.tgc.LatestVersion;
        r = s ? LauncherEnum_1.BASE_RES_DIR : a;
        e.DiffFile && 0n < e.DiffFile.Size && (a = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), s ? LauncherEnum_1.BASE_RES_DIR : a; this.tgc.GetResType(), e.DiffFile.Name), LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile(a));
        for (const l of e.NewFiles)
        {
            var n = this.Y2C(r, l);
            n.IsCompleteFile() || (n.DeleteSelf(); this.O2C.push(n))
        }
        for (const _ of e.ModFiles)
        {
            this.igc || (s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + _) : this.z2C(_, "" + t + _));
            var o = this.Y2C(r, _);
            o.IsCompleteFile() || (o.DeleteSelf(); this.O2C.push(o))
        }
        if (!this.igc)
        {
            for (const g of e.DelFiles) s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + g) : this.z2C(g, "" + t + g);
            for (const L of e.SameFiles)
            {
                var h;
                f = this.Y2C(r, L.DestFile);
                c = "" + t + L.SrcFile;
                u = new RequireFileInfo_1.LocalFileInfo(L.SrcFile, c, f.ExpectSize);
                s ? f.IsCompleteFile() ? u.DeleteAll() : UE.BlueprintPathsLibrary.FileExists(c) ? (h = "" + i + L.DestFile, UE.KuroLauncherLibrary.MoveFile(h, c)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f)) : f.IsCompleteFile() ? u.IsChunk0or1 || (h = L.SrcFile.substring(0, L.SrcFile.lastIndexOf(".")); this.Q2C(h, u; this.F2C)) : u.IsCompleteFile() ? this.V2C.push(new RequireFileInfo_1.MoveParams(u, f)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f))
            }
        }
    }
    Igc(e, i, s, a; t = !1; r = !1)
    {
        var n = i === s;
        if (LauncherLog_1.LauncherLog.Info("begin analyze and print the info", ["bIsBase", a], ["oldVersion", i], ["latestVersion", s], ["isSameVer", n], ["bForceDownload", t], ["bIsPreDownload";
this.igc], ["map", e]), n) LauncherLog_1.LauncherLog.Info("collect all files if local is miss", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
        this.ekC(a);
        else
        {
            var o = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), a ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType());
            h = ResPackageInfo.KSr.GetResFileDir(a ? i : this.tgc.GetPackageVersion(), a ? LauncherEnum_1.BASE_RES_DIR : i; this.tgc.GetResType());
            n = e.get(i) ?? [];
            e = n.length <= 0 || t;
            if (LauncherLog_1.LauncherLog.Info("1st. use bin patch or not?", ["useDiff", !e], ["diffCount", n.length], ["forceDownload", t], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), e)
                if (n.length <= 0) LauncherLog_1.LauncherLog.Info("there is no diff info at remote. clear old dir and collect all new files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
            this.J2C(h, a);
            this.ekC(a);
            else
            {
                LauncherLog_1.LauncherLog.Info("force download, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                for (const d of n) this.tkC(d, h, o, a)
            }
            else
                for (const w of n)
                    if ("boolean" != typeof w.Group || w.Group)
                    {
                        let e = 0;
                        var f = new Map;
                        c = [];
                        if (UE.BlueprintPathsLibrary.DirectoryExists(h))
                            for (const E of w.ModFiles)
                            {
                                var u = this.Y2C(a ? LauncherEnum_1.BASE_RES_DIR : s, E);
                                u = (f.set(E, u), "" + h + E);
                                u = new RequireFileInfo_1.LocalFileInfo(E, u, 0n);
                                u.IsCompleteFile() && (e++, u.IsChunk0or1 || c.push(u))
                            }
                        if (P = 0 < e, LauncherLog_1.LauncherLog.Info("2nd. use bin patch or not in each group?", ["useDiff", P], ["group", w.GroupName], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), P)
                        {
                            for (const m of w.NewFiles)
                            {
                                var l = this.Y2C(a ? LauncherEnum_1.BASE_RES_DIR : s, m);
                                f.set(m, l)
                            }
                            let t = 0n;
                            if (!this.igc)
                            {
                                for (const U of w.DelFiles)
                                {
                                    var _ = "" + h + U;
                                    this.z2C(U, _)
                                }
                                for (const C of w.SameFiles)
                                {
                                    var g = this.Y2C(a ? LauncherEnum_1.BASE_RES_DIR : s, C.DestFile);
                                    L = "" + h + C.SrcFile;
                                    k = new RequireFileInfo_1.LocalFileInfo(C.SrcFile, L, g.ExpectSize);
                                    g.IsCompleteFile() ? k.DeleteAll() : k.IsCompleteFile() ? (this.V2C.push(new RequireFileInfo_1.MoveParams(k, g)), (0, RequireFileInfo_1.isChunk0or1)(L) && (t += g.ExpectSize)) : (k.DeleteAll(), g.DeleteSelf(); this.O2C.push(g))
                                }
                            }
                            if (w.DiffFile && 0n < w.DiffFile.Size)
                            {
                                var P = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), a ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType(), w.DiffFile.Name);
                                R = ResPackageInfo.KSr.GetResFileRoute(this.ygc, r ? i : s, w.DiffFile.Name);
                                P = new RequireFileInfo_1.DestFileInfo(w.DiffFile.Name, P, w.DiffFile.Size, R, w.DiffFile.Hash);
                                let e = 0n;
                                var p;
                                I = new Array;
                                for ([, p] of f) p.IsCompleteFile() || (e += p.ExpectSize, I.push(p));
                                if (!P.IsCompleteFile() && e <= w.DiffFile.Size)
                                {
                                    for (const D of I) this.O2C.push(D);
                                    if (!this.igc)
                                        for (const b of c) !b.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(b.FilePath) && UE.KuroLauncherLibrary.DeleteFile(b.FilePath)
                                }
                                else this.N2C.push(new RequireFileInfo_1.PatchParams(P, h, o, c, f, t, w.NewRefSize))
                            }
                            else
                                for (var [, v] of f) this.O2C.push(v)
                        }
                        else LauncherLog_1.LauncherLog.Info("cant use diff, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                        this.tkC(w, h, o, a)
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
ResPackageInfo.Gov = void 0;
ResPackageInfo.qov = new Map;
ResPackageInfo.DvS = [];
//# sourceMappingURL=ResPackageInfo.js.map
