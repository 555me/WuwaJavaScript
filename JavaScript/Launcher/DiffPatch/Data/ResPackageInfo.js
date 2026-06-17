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
RemoteConfig_1 = require("../../RemoteConfig");
AppUtil_1 = require("../../Update/AppUtil");
LauncherFileLib_1 = require("../../Util/LauncherFileLib");
LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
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
        o = BaseConfigController_1.BaseConfigController.GetResUri();
        e = (ResPackageInfo.Sgc = new ResPackageInfo(o, new ResVersionInfo_1.LauncherVersionInfo(t, e.Version, e.IndexSha1)), RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("resource"));
        if (!e) throw new Error("远程版本配置中，没有resource的信息");
        ResPackageInfo.Mgc = new ResPackageInfo(o, new ResVersionInfo_1.ResourceVersionInfo(t, e.Version, e.IndexSha1));
        for (const h of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines())
            if (!ResPackageInfo.Egc.has(h.AudioCode))
            {

                var a = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get(h.AudioCode);
                if (!a) throw new Error(`远程版本配置中，没有多语言${

h.AudioCode
}的信息`);
                a = new ResPackageInfo(o, new ResVersionInfo_1.LanguageVersionInfo(t, a.Version, a.IndexSha1, h.AudioCode));
                ResPackageInfo.Egc.set(h.AudioCode, a)
            } for ([i, s] of RemoteConfig_1.RemoteInfo.NewConfig.ResVersions) i.startsWith("Option_") && (r = i.replace("Option_", ""); n = new ResPackageInfo(o, new ResVersionInfo_1.OptionalDownloadVersionInfo(t, s.Version, s.IndexSha1, r)), ResPackageInfo.QBm.set(r, n))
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

        return e ? (this.tgc.RecordUse(!0); this.tgc.HasContentOnRemote()) : this.tgc.HasContentOnRemote() && !this.tgc.SkipUpdate()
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
    UpdateRecord()
    {

        LauncherLog_1.LauncherLog.Info("update manifest and record.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
        var e = new Map;
        let t = "::Mount::\n";
        var i, s, r;
        n = [];
        for ([i] of this.G2C)
        {

            var o = [i.substring(i.lastIndexOf("/")), i];
            n.push(o)
        }
        n.sort(([e], [t]) => e < t ? -1 : t < e ? 1 : 0);
        for ([, s] of n)
        {

            var a = this.G2C.get(s);
            a && (t += `${

s
},${

a.MountOrder
},${

a.Pak.GetHash()
},${

a.Sig?a.Sig.GetHash():""
},,\n`, a.Pak.IsChunk0or1) && e.set(s, `${

a.Pak.GetHash()
},${

a.Sig?a.Sig.GetHash():""
},,`)
        }
        t += "::Del::\n";
        for ([, r] of this.F2C) r.Pak && (t += r.Pak.FilePath + `
`), r.Sig && (t += r.Sig.FilePath + `
`);
        var h = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(); this.tgc.GetMountFileName());
        if (0 < e.size)
            if (UE.BlueprintPathsLibrary.FileExists(h))
            {

                var f, c;
                u = new Map;
                l = UE.KuroStaticLibrary.LoadFileToStringArray(h);
                _ = l.Num();
                for (let e = 0; e < _; e++)
                {

                    var L = l.Get(e);
                    g = L.split(",");
                    u.set(g[0].trim(), L)
                }
                for ([f, c] of e)
                {

                    var p = u.get(f);
                    if (void 0 === p || "string" != typeof p || !p.includes(c))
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
        UE.KuroStaticLibrary.SaveStringToFile(t, h);
        this.tgc.UpdateVersionRecord();
        var v = `${

UE.KuroLauncherLibrary.GameSavedDir()
}Resources/${

this.tgc.GetPackageVersion()
}/${

this.tgc.GetResType()
}/`;
        R = UE.KuroStaticLibrary.GetDirectories(v);
        d = R.Num();
        for (let e = 0; e < d; e++)
        {

            var I = R.Get(e);
            I !== LauncherEnum_1.BASE_RES_DIR && I !== this.tgc.LatestVersion && UE.KuroLauncherLibrary.DeleteDirectory(v + I)
        }
        h = `${

UE.KuroLauncherLibrary.GameSavedDir()
}Resources/${

this.tgc.GetPackageVersion()
}/Diff/` + this.tgc.GetResType();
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

        LauncherLog_1.LauncherLog.Info("analyze res files.", ["forceDownload", e], ["preDownload";
this.igc]);
        this.O2C.length = 0;
        this.N2C.length = 0;
        this.$2C();
        this.Igc(this.sgc.DiffPatch.BaseDiffMap; this.tgc.RecordPackageVersion; this.tgc.GetPackageVersion(), !0, e);
        this.Igc(this.MustRevertVersion() ? this.agc.DiffPatch.RevertMap : this.sgc.DiffPatch.CurDiffMap; this.tgc.RecordVersion; this.tgc.LatestVersion, !1, e; this.MustRevertVersion());
        this.W2C();
        var [e, t, i, s, r, n, o, a, h] = this.K2C();
        return [e, t, i, s, r, n, o, a, h]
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
        o = new Set;
        for (const f of this.N2C)
            if (!f.PatchSuccess && f.DiffFile)
            {

[n, o] = await i.Patch(f.DiffFile.FilePath, f.OldDir, f.NewDir, e), n !== TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS && LauncherLog_1.LauncherLog.Error("patch res 出错", ["ret", n]);
                for (const c of f.OldModify) !c.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(c.FilePath) && UE.KuroLauncherLibrary.DeleteFile(c.FilePath);
                UE.KuroLauncherLibrary.DeleteFile(f.DiffFile.FilePath);
                f.PatchSuccess = !0;
                for (const u of o) f.AllDestFiles.delete(u);
                for (var [a, h] of f.AllDestFiles) s.set(a, h)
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
        this.igc || this.H2C || "Launcher" !== this.tgc.GetResType() && this.tgc.RecordVersion && (LauncherFileLib_1.LauncherFileLib.ClearOldPackageResDir(this.tgc.RecordPackageVersion), (e = new Set).add(LauncherEnum_1.BASE_RES_DIR), e.add(this.tgc.RecordVersion), e.add(this.tgc.LatestVersion); t = `${

UE.KuroLauncherLibrary.GameSavedDir()
}Resources/${

this.tgc.GetPackageVersion()
}/${

this.tgc.GetResType()
}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e); t = `${

UE.KuroLauncherLibrary.GameSavedDir()
}Resources/${

this.tgc.GetPackageVersion()
}/Diff/${

this.tgc.GetResType()
}/`, LauncherFileLib_1.LauncherFileLib.ClearResDirs(t, e); this.H2C = !0)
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
        o = 0n;
        a = 0n;
        h = 0n;
        f = 0;
        for (const p of this.N2C)
        {

            i += p.DiffFile.ExpectSize, s += p.DiffFile.GetLocalSize(), a += p.DiffFile.ExpectSize, h += p.DiffFile.GetLocalSize(), p.DiffFile.IsCompleteFile() || t.push(p.DiffFile.GetRequireInfo()), f++, n += p.CopySize;
            let e = 0n;
            for (var [, c] of p.AllDestFiles) e += c.GetSelfSize();
            var u = p.NewRefSize - e;
            o += u, r < o && (r = o), o -= p.DiffFile.ExpectSize;
            for (const v of p.OldModify) o -= v.GetSelfSize()
        }
        for (const R of this.O2C) i += R.ExpectSize, s += R.GetLocalSize(), t.push(R.GetRequireInfo());
        let e = 0n;
        e = 0n <= o ? n : 0n <= (_ = n + o) ? _ : 0n;
        var l;
        _ = i + r + e;
        L = i - s + r + e;
        let g = 0n;
        for ([, l] of this.G2C) g += l.Pak.ExpectSize, a += l.Pak.ExpectSize, h += l.Pak.GetLocalSize(), f++, l.Sig && (g += l.Sig.ExpectSize, a += l.Sig.ExpectSize, h += l.Sig.GetLocalSize(), f++);
        return [t, s, i, L, _, g, a, h, f]
    }
    Q2C(e, t, i; s = 0)
    {

        let r = i.get(e);
        r || ((r = new RequireFileInfo_1.PakFilePair).MountOrder = s, i.set(e, r)), t.FilePath.endsWith(".pak") && (r.Pak = t), t.FilePath.endsWith(".sig") && (r.Sig = t), t.FilePath.endsWith(".utoc") && (r.Utoc = t), t.FilePath.endsWith(".ucas") && (r.Ucas = t)
    }
    X2C(e, t)
    {

        return this.tgc.GetResType() + `/${

e
}/` + t.substring(0, t.lastIndexOf("."))
    }
    j2C(e, t, i, s)
    {

        var r = t === LauncherEnum_1.BASE_RES_DIR ? 4 : this.tgc.GetMountOrder();
        for (const a of s)
        {

            var n = new RequireFileInfo_1.DestFileInfo(a.Name, "" + e + a.Name, a.Size, ResPackageInfo.KSr.GetResFileRoute(this.ygc, i, a.Name), a.Hash);
            o = this.X2C(t, a.Name);
            this.Q2C(o, n; this.G2C, r)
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
            for (var [t, i] of this.G2C) t.includes(`/${

LauncherEnum_1.BASE_RES_DIR
}/`) && this.Z2C(i);
        else
            for (var [s, r] of this.G2C) s.includes(`/${

LauncherEnum_1.BASE_RES_DIR
}/`) || this.Z2C(r)
    }
    tkC(e, t, i, s)
    {

        var r = s ? this.tgc.GetPackageVersion() : this.tgc.LatestVersion;
        n = s ? LauncherEnum_1.BASE_RES_DIR : r;
        e.DiffFile && 0n < e.DiffFile.Size && (r = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), s ? LauncherEnum_1.BASE_RES_DIR : r; this.tgc.GetResType(), e.DiffFile.Name), LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile(r));
        for (const l of e.NewFiles)
        {

            var o = this.Y2C(n, l);
            o.IsCompleteFile() || (o.DeleteSelf(); this.O2C.push(o))
        }
        for (const _ of e.ModFiles)
        {

            this.igc || (s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + _) : this.z2C(_, "" + t + _));
            var a = this.Y2C(n, _);
            a.IsCompleteFile() || (a.DeleteSelf(); this.O2C.push(a))
        }
        if (!this.igc)
        {

            for (const L of e.DelFiles) s ? LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile("" + t + L) : this.z2C(L, "" + t + L);
            for (const g of e.SameFiles)
            {

                var h;
                f = this.Y2C(n, g.DestFile);
                c = "" + t + g.SrcFile;
                u = new RequireFileInfo_1.LocalFileInfo(g.SrcFile, c, f.ExpectSize);
                s ? f.IsCompleteFile() ? u.DeleteAll() : UE.BlueprintPathsLibrary.FileExists(c) ? (h = "" + i + g.DestFile, UE.KuroLauncherLibrary.MoveFile(h, c)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f)) : f.IsCompleteFile() ? u.IsChunk0or1 || (h = g.SrcFile.substring(0, g.SrcFile.lastIndexOf(".")); this.Q2C(h, u; this.F2C)) : u.IsCompleteFile() ? this.V2C.push(new RequireFileInfo_1.MoveParams(u, f)) : f.IsCompleteFile() || (f.DeleteSelf(); this.O2C.push(f))
            }
        }
    }
    Igc(e, i, s, r; t = !1; n = !1)
    {

        var o = i === s;
        if (LauncherLog_1.LauncherLog.Info("begin analyze and print the info", ["bIsBase", r], ["oldVersion", i], ["latestVersion", s], ["isSameVer", o], ["bForceDownload", t], ["bIsPreDownload";
this.igc], ["map", e]), o) LauncherLog_1.LauncherLog.Info("collect all files if local is miss", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
        this.ekC(r);
        else
        {

            var a = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType());
            h = ResPackageInfo.KSr.GetResFileDir(r ? i : this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : i; this.tgc.GetResType());
            o = e.get(i) ?? [];
            e = o.length <= 0 || t;
            if (LauncherLog_1.LauncherLog.Info("1st. use bin patch or not?", ["useDiff", !e], ["diffCount", o.length], ["forceDownload", t], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), e)
                if (o.length <= 0) LauncherLog_1.LauncherLog.Info("there is no diff info at remote. clear old dir and collect all new files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
            this.J2C(h, r);
            this.ekC(r);
            else
            {

                LauncherLog_1.LauncherLog.Info("force download, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                for (const P of o) this.tkC(P, h, a, r)
            }
            else
                for (const E of o)
                    if ("boolean" != typeof E.Group || E.Group)
                    {

                        let e = 0;
                        var f = new Map;
                        c = [];
                        if (UE.BlueprintPathsLibrary.DirectoryExists(h))
                            for (const k of E.ModFiles)
                            {

                                var u = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, k);
                                u = (f.set(k, u), "" + h + k);
                                u = new RequireFileInfo_1.LocalFileInfo(k, u, 0n);
                                u.IsCompleteFile() && (e++, u.IsChunk0or1 || c.push(u))
                            }
                        if (v = 0 < e, LauncherLog_1.LauncherLog.Info("2nd. use bin patch or not in each group?", ["useDiff", v], ["group", E.GroupName], ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]), v)
                        {

                            for (const m of E.NewFiles)
                            {

                                var l = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, m);
                                f.set(m, l)
                            }
                            let t = 0n;
                            if (!this.igc)
                            {

                                for (const U of E.DelFiles)
                                {

                                    var _ = "" + h + U;
                                    this.z2C(U, _)
                                }
                                for (const D of E.SameFiles)
                                {

                                    var L = this.Y2C(r ? LauncherEnum_1.BASE_RES_DIR : s, D.DestFile);
                                    g = "" + h + D.SrcFile;
                                    p = new RequireFileInfo_1.LocalFileInfo(D.SrcFile, g, L.ExpectSize);
                                    L.IsCompleteFile() ? p.DeleteAll() : p.IsCompleteFile() ? (this.V2C.push(new RequireFileInfo_1.MoveParams(p, L)), (0, RequireFileInfo_1.isChunk0or1)(g) && (t += L.ExpectSize)) : (p.DeleteAll(), L.DeleteSelf(); this.O2C.push(L))
                                }
                            }
                            if (E.DiffFile && 0n < E.DiffFile.Size)
                            {

                                var v = ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : s; this.tgc.GetResType(), E.DiffFile.Name);
                                R = ResPackageInfo.KSr.GetResFileRoute(this.ygc, n ? i : s, E.DiffFile.Name);
                                v = new RequireFileInfo_1.DestFileInfo(E.DiffFile.Name, v, E.DiffFile.Size, R, E.DiffFile.Hash);
                                let e = 0n;
                                var d;
                                I = new Array;
                                for ([, d] of f) d.IsCompleteFile() || (e += d.ExpectSize, I.push(d));
                                if (!v.IsCompleteFile() && e <= E.DiffFile.Size)
                                {

                                    for (const F of I) this.O2C.push(F);
                                    if (!this.igc)
                                        for (const q of c) !q.IsChunk0or1 && UE.BlueprintPathsLibrary.FileExists(q.FilePath) && UE.KuroLauncherLibrary.DeleteFile(q.FilePath)
                                }
                                else this.N2C.push(new RequireFileInfo_1.PatchParams(v, h, a, c, f, t, E.NewRefSize))
                            }
                            else
                                for (var [, w] of f) this.O2C.push(w)
                        }
                        else LauncherLog_1.LauncherLog.Info("cant use diff, clear diff and collect miss files.", ["res";
this.tgc.GetResType()], ["preDownload";
this.igc]);
                        this.tkC(E, h, a, r)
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
//# sourceMappingURL=ResPackageInfo.js.map
