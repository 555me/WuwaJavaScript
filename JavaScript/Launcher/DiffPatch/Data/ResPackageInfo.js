"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResPackageInfo = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    LauncherEnum_1 = require("../../Define/LauncherEnum"),
    RemoteConfig_1 = require("../../RemoteConfig"),
    LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    PatchManifestParser_1 = require("./PatchManifestParser"),
    RequireFileInfo_1 = require("./RequireFileInfo"),
    ResVersionInfo_1 = require("./ResVersionInfo"),
    TsPatchApi_1 = require("./TsPatchApi");

function extractChunkNumber(e) {
    e = [...e.matchAll(/pakchunk(\d+)/g)].map(e => e[1]);
    return e.length <= 0 ? "" : e[0]
}

function isChunk0or1(e) {
    e = extractChunkNumber(e);
    return "0" === e || "1" === e
}
class ResPackageInfo {
    constructor(e, t, s = !1) {
        this.ygc = e, this.tgc = t, this.igc = s, this.rgc = "", this.ogc = "", this.ngc = "", this.sgc = void 0, this.agc = void 0, this.hgc = [], this.lgc = [], this._gc = void 0, this.cgc = void 0, this.ugc = [], this.dgc = new Map, this.mgc = [], this.fgc = new Map, this.ggc = [], this.Cgc = [], this.pgc = !1, this.vgc = !1, this.wLc = new Array, this.RLc = new Array, this.ALc = new Set, this.tgc.Init(), this.rgc = this.tgc.LatestVersion, this.vgc = this.rgc !== this.tgc.RecordVersion
    }
    static Init(e) {
        LauncherLog_1.LauncherLog.Info("init all res versions."), ResPackageInfo.KSr = e;
        var t = UE.KuroLauncherLibrary.GetAppVersion(),
            e = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("launcher");
        if (!e) throw new Error("远程版本配置中，没有launcher的信息");
        var s, i, r, o, n = BaseConfigController_1.BaseConfigController.GetResUri(),
            e = (ResPackageInfo.Sgc = new ResPackageInfo(n, new ResVersionInfo_1.LauncherVersionInfo(t, e.Version, e.IndexSha1)), RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get("resource"));
        if (!e) throw new Error("远程版本配置中，没有resource的信息");
        ResPackageInfo.Mgc = new ResPackageInfo(n, new ResVersionInfo_1.ResourceVersionInfo(t, e.Version, e.IndexSha1));
        for (const h of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines())
            if (!ResPackageInfo.Egc.has(h.AudioCode)) {
                var a = RemoteConfig_1.RemoteInfo.NewConfig.ResVersions.get(h.AudioCode);
                if (!a) throw new Error(`远程版本配置中，没有多语言${h.AudioCode}的信息`);
                a = new ResPackageInfo(n, new ResVersionInfo_1.LanguageVersionInfo(t, a.Version, a.IndexSha1, h.AudioCode));
                ResPackageInfo.Egc.set(h.AudioCode, a)
            } for ([s, i] of RemoteConfig_1.RemoteInfo.NewConfig.ResVersions) s.startsWith("Option_") && (r = s.replace("Option_", ""), o = new ResPackageInfo(n, new ResVersionInfo_1.OptionalDownloadVersionInfo(t, i.Version, i.IndexSha1, r)), ResPackageInfo.QBm.set(r, o))
    }
    static get LauncherInfo() {
        return ResPackageInfo.Sgc
    }
    static get ResourceInfo() {
        return ResPackageInfo.Mgc
    }
    static get OptionalDownLoadInfo() {
        return ResPackageInfo.QBm
    }
    SetPathMisc(e) {
        void 0 === ResPackageInfo.KSr && (ResPackageInfo.KSr = e)
    }
    static GetLanguageInfo(e) {
        return ResPackageInfo.Egc.get(e)
    }
    static GetLanguageInfos(e) {
        var t = new Array;
        for (const i of e) {
            var s = ResPackageInfo.Egc.get(i);
            s && t.push(s)
        }
        return t
    }
    static GetAllLanguageInfos() {
        var e, t = new Array;
        for ([, e] of ResPackageInfo.Egc) t.push(e);
        return t
    }
    static GetAllOptionalDownLoadInfo() {
        var e, t = new Array;
        for ([, e] of ResPackageInfo.QBm) t.push(e);
        return t
    }
    static GetResSaveDir() {
        return ResPackageInfo.KSr.GetPatchSaveDir()
    }
    static GetTotalAndFreeSpace(e) {
        return ResPackageInfo.KSr.GetTotalAndFreeSpace(e)
    }
    NeedProcessUpdate(e) {
        return e ? (this.tgc.RecordUse(!0), this.tgc.HasContentOnRemote()) : this.tgc.HasContentOnRemote() && !this.tgc.SkipUpdate()
    }
    MustRevertVersion() {
        return this.tgc.NeedRevertVersion
    }
    NeedRebootModuleOrApp() {
        return this.pgc
    }
    SetBasePatchOperate(e) {
        this._gc = e
    }
    IsHotFixOrNot() {
        return this.vgc
    }
    GetRemoteManifestRoute() {
        return this.rgc !== this.tgc.LatestVersion && this.xk(), this.ogc || (this.ogc = ResPackageInfo.KSr.GetManifestRoute(this.ygc, this.tgc.LatestVersion, this.tgc.GetManifestFileName())), this.ogc
    }
    SetRemoteManifestRoute(e) {
        this.ogc = e
    }
    GetRemoteRevertManifestRoute() {
        return ResPackageInfo.KSr.GetManifestRoute(this.ygc, this.tgc.RecordVersion, this.tgc.GetManifestFileName())
    }
    GetManifestSavePath() {
        return this.rgc !== this.tgc.LatestVersion && this.xk(), this.ngc || (this.ngc = ResPackageInfo.KSr.GetManifestPath(this.tgc.GetPackageVersion(), this.tgc.LatestVersion, this.tgc.GetManifestFileName())), this.ngc
    }
    SetManifestSavePath(e) {
        this.ngc = e
    }
    GetRevertManifestPath() {
        return ResPackageInfo.KSr.GetManifestPath(this.tgc.GetPackageVersion(), this.tgc.RecordVersion, this.tgc.GetManifestFileName())
    }
    GetManifestHash() {
        return this.tgc.ManifestHash
    }
    GetRevertManifestHash() {
        return this.tgc.RevertManifestHash
    }
    SetManifest(e, t) {
        this.sgc = e, this.agc = t
    }
    UpdateRecord() {
        LauncherLog_1.LauncherLog.Info("update manifest and record.", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
        var e, t = new Map;
        let s = "::Mount::\n";
        for ([, e] of this.fgc) s += `${e.Name},${e.MountOrder},${e.PakSha1},${e.SigSha1},${e.UtocSha1},${e.UcasSha1}\n`, isChunk0or1(e.Name) && t.set(e.Name, `${e.PakSha1},${e.SigSha1},${e.UtocSha1},` + e.UcasSha1);
        s += "::Del::\n";
        for (const v of this.Cgc) s += v + `
`;
        var i = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(), this.tgc.GetMountFileName());
        if (0 < t.size)
            if (UE.BlueprintPathsLibrary.FileExists(i)) {
                var r, o, n = new Map,
                    a = UE.KuroStaticLibrary.LoadFileToStringArray(i),
                    h = a.Num();
                for (let e = 0; e < h; e++) {
                    var f = a.Get(e),
                        u = f.split(",");
                    n.set(u[0].trim(), f)
                }
                for ([r, o] of t) {
                    var c = n.get(r);
                    if (void 0 === c || "string" != typeof c || !c.includes(o)) {
                        this.pgc = !0, LauncherLog_1.LauncherLog.Info("need reboot because mount manifest need update.", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
                        break
                    }
                }
            } else this.pgc = !0, LauncherLog_1.LauncherLog.Info("need reboot because mount manifest is not exist.", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
        UE.KuroStaticLibrary.SaveStringToFile(s, i), this.tgc.UpdateVersionRecord();
        var l = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/${this.tgc.GetResType()}/`,
            g = UE.KuroStaticLibrary.GetDirectories(l),
            d = g.Num();
        for (let e = 0; e < d; e++) {
            var R = g.Get(e);
            R !== LauncherEnum_1.BASE_RES_DIR && R !== this.tgc.LatestVersion && UE.KuroLauncherLibrary.DeleteDirectory(l + R)
        }
        i = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${this.tgc.GetPackageVersion()}/Diff/` + this.tgc.GetResType();
        UE.BlueprintPathsLibrary.DirectoryExists(i) && UE.KuroLauncherLibrary.DeleteDirectory(i)
    }
    SkipLangUpdateButMountFileModify() {
        if (this.tgc.SkipUpdate()) {
            var e = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(), this.tgc.GetMountFileName());
            if (UE.BlueprintPathsLibrary.FileExists(e)) return UE.KuroLauncherLibrary.DeleteFile(e), !0
        }
        return !1
    }
    ClearRecord() {
        this.tgc.ClearVersionRecord()
    }
    AnalyzeRequireFiles(e = !1) {
        LauncherLog_1.LauncherLog.Info("analyze res files.", ["forceDownload", e], ["preDownload", this.igc]);
        var t, s, i, r, o, n, a, h, f, u, c = void 0,
            l = void 0,
            g = void 0,
            d = void 0,
            R = void 0,
            v = void 0,
            _ = void 0,
            L = void 0,
            p = void 0,
            I = void 0,
            w = void 0,
            E = void 0,
            k = void 0,
            P = void 0,
            U = void 0,
            m = void 0;
        [c, g, this._gc, R, _, p, w, k, U] = this.Igc(this.sgc.DiffPatch.BaseDiffMap, this.sgc.DiffPatch.BaseFiles, this.tgc.RecordPackageVersion, this.tgc.GetPackageVersion(), !0, e), [l, d, this.cgc, v, L, I, E, P, m] = this.Igc(this.MustRevertVersion() ? this.agc.DiffPatch.RevertMap : this.sgc.DiffPatch.CurDiffMap, this.sgc.DiffPatch.PatchFiles, this.tgc.RecordVersion, this.tgc.LatestVersion, !1, e, this.MustRevertVersion()), this.hgc.length = 0, this.hgc = c.concat(l), this.lgc.length = 0, this.lgc = g.concat(d), this.ugc.length = 0;
        for ([, t] of _) this.ugc.push(t);
        for ([, s] of L) this.ugc.push(s);
        this.dgc.clear();
        for ([i, r] of R) this.dgc.set(i, r);
        for ([o, n] of v) this.dgc.set(o, n);
        this.mgc.length = 0, this.mgc = p.concat(I), this.fgc.clear();
        for ([a, h] of w) this.fgc.set(a, h);
        for ([f, u] of E) this.fgc.set(f, u);
        return this.ggc.length = 0, this.ggc = k.concat(P), this.Cgc.length = 0, this.Cgc = U.concat(m), [this.hgc, this.lgc]
    }
    NeedPatch() {
        return void 0 !== this._gc || void 0 !== this.cgc
    }
    PatchTotalSize() {
        let e = 0n;
        var t;
        return this._gc && (e += this.sgc.DiffPatch.BaseDiffMap.get(this.tgc.RecordPackageVersion).NewRefSize), this.cgc && (t = this.MustRevertVersion() ? this.agc.DiffPatch.RevertMap : this.sgc.DiffPatch.CurDiffMap, e += t.get(this.tgc.RecordVersion).NewRefSize), e
    }
    async ExecutePatch(e) {
        if (LauncherLog_1.LauncherLog.Info("try to execute patch.", ["preDownload", this.igc]), void 0 === this._gc && void 0 === this.cgc) return LauncherLog_1.LauncherLog.Info("need not execute patch.", ["preDownload", this.igc]), [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, []];
        var t, s = new TsPatchApi_1.TsPatchApi,
            i = [];
        let r = 0,
            o = new Set;
        if (this._gc && !this._gc.OpSuccess) {
            [r, o] = await s.Patch(this._gc.DiffFile, this._gc.OldDir, this._gc.NewDir, e), r !== TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS && LauncherLog_1.LauncherLog.Error("patch base res 出错", ["ret", r]), this._gc.OpSuccess = !0;
            for (const n of o) this.dgc.delete(n)
        }
        if (this.cgc && !this.cgc.OpSuccess) {
            [r, o] = await s.Patch(this.cgc.DiffFile, this.cgc.OldDir, this.cgc.NewDir, e), r !== TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS && LauncherLog_1.LauncherLog.Error("patch game res 出错", ["ret", r]), this.cgc.OpSuccess = !0;
            for (const a of o) this.dgc.delete(a)
        }
        for ([, t] of this.dgc) i.push(t), UE.BlueprintPathsLibrary.FileExists(t.LocalPath) && UE.KuroLauncherLibrary.DeleteFile(t.LocalPath);
        return [!0, TsPatchApi_1.EKuroPatchResult.HPATCH_SUCCESS, i]
    }
    MoveFiles() {
        LauncherLog_1.LauncherLog.Info("move file after patch.", ["preDownload", this.igc]);
        for (const e of this.ugc) UE.BlueprintPathsLibrary.FileExists(e.OldPath) && e.MoveOrCopy && e.OldPath.endsWith(".pak") && UE.KuroPakMountStatic.UnmountPak(e.OldPath);
        for (const t of this.ugc)
            if (UE.BlueprintPathsLibrary.FileExists(t.OldPath))
                if (t.MoveOrCopy) {
                    if (!UE.KuroLauncherLibrary.MoveFile(t.NewPath, t.OldPath)) return !1
                } else if (!UE.KuroLauncherLibrary.CopyFile(t.NewPath, t.OldPath)) return !1;
        return !0
    }
    GetMountInfos() {
        return [this.ggc, this.mgc, this.tgc.GetMountOrder()]
    }
    DeleteLocalFiles() {
        LauncherLog_1.LauncherLog.Info("delete lang res.", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
        var e = ResPackageInfo.KSr.GetMountManifestPath(this.tgc.GetPackageVersion(), this.tgc.GetMountFileName());
        UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e);
        for (const i of this.ALc) UE.KuroPakMountStatic.UnmountPak(i);
        for (const r of this.wLc) {
            var t = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), LauncherEnum_1.BASE_RES_DIR, this.tgc.GetResType()) + r.Name;
            UE.BlueprintPathsLibrary.FileExists(t) ? UE.KuroLauncherLibrary.DeleteFile(t) : (t = "" + t + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX, UE.BlueprintPathsLibrary.FileExists(t) && UE.KuroLauncherLibrary.DeleteFile(t))
        }
        for (const o of this.RLc) {
            var s = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), this.tgc.LatestVersion, this.tgc.GetResType()) + o.Name;
            UE.BlueprintPathsLibrary.FileExists(s) ? UE.KuroLauncherLibrary.DeleteFile(s) : (s = "" + s + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX, UE.BlueprintPathsLibrary.FileExists(s) && UE.KuroLauncherLibrary.DeleteFile(s))
        }
        this.ClearRecord()
    }
    CalculateSavedSizeAndTotalSize() {
        if (LauncherLog_1.LauncherLog.Info("calculate all size of lang res.", ["res", this.tgc.GetResType()], ["preDownload", this.igc]), this.wLc.length <= 0 && this.RLc.length <= 0) {
            LauncherLog_1.LauncherLog.Info("first time to calculate all size of lang res.", ["preDownload", this.igc]);
            var e = this.GetManifestSavePath(),
                t = (0, puerts_1.$ref)(void 0);
            if (!UE.KuroStaticLibrary.LoadFileToString(t, e)) return LauncherLog_1.LauncherLog.Warn("清单文件不存在", ["file", e]), [0n, 1n];
            var s = (0, puerts_1.$ref)(void 0);
            if (!UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(t), s)) return LauncherLog_1.LauncherLog.Warn("清单文件内容无法解析", ["file", e]), [0n, 1n];
            t = (0, puerts_1.$unref)(s).trim();
            if (!t) return LauncherLog_1.LauncherLog.Warn("清单文件内容为空", ["file", e]), [0n, 1n];
            s = PatchManifestParser_1.PatchManifestParser.ParseOld(t);
            this.wLc = this.wLc.concat(s.DiffPatch.BaseFiles), this.RLc = this.RLc.concat(s.DiffPatch.PatchFiles)
        }
        let i = 0n,
            r = 0n;
        for (const a of this.wLc) {
            var o = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), LauncherEnum_1.BASE_RES_DIR, this.tgc.GetResType()) + a.Name;
            o.endsWith(".pak") && this.ALc.add(o), r += a.Size, UE.BlueprintPathsLibrary.FileExists(o) ? i += a.Size : (o = "" + o + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX, UE.BlueprintPathsLibrary.FileExists(o) && (i += UE.KuroLauncherLibrary.GetFileSize(o)))
        }
        for (const h of this.RLc) {
            var n = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), this.tgc.LatestVersion, this.tgc.GetResType()) + h.Name;
            n.endsWith(".pak") && this.ALc.add(n), r += h.Size, UE.BlueprintPathsLibrary.FileExists(n) ? i += h.Size : (n = "" + n + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX, UE.BlueprintPathsLibrary.FileExists(n) && (i += UE.KuroLauncherLibrary.GetFileSize(n)))
        }
        return [i, r]
    }
    IsCompleteUpdate() {
        return this.tgc.LatestVersion === this.tgc.RecordVersion
    }
    IsCompleteDownload() {
        var e, t;
        return !!this.IsCompleteUpdate() && ([e, t] = this.CalculateSavedSizeAndTotalSize(), t <= e)
    }
    get ResourceVersionInfo() {
        return this.tgc
    }
    Igc(t, e, s, i, r, o = !1, S = !1) {
        var n = new Array,
            a = new Array,
            h = new Map,
            f = new Map,
            u = new Array,
            c = new Map,
            l = new Array,
            g = new Array;
        let d = void 0;
        LauncherLog_1.LauncherLog.Info("begin analyze and print the info", ["bIsBase", r], ["oldVersion", s], ["latestVersion", i], ["bForceDownload", o], ["bIsPreDownload", this.igc], ["map", t], ["files", e]);
        var R = ResPackageInfo.KSr.GetResFileDir(r ? s : this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : s, this.tgc.GetResType()),
            v = ResPackageInfo.KSr.GetResFileDir(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : i, this.tgc.GetResType()),
            _ = t.get(s),
            t = _ ? ResPackageInfo.KSr.GetDiffFilePath(this.tgc.GetPackageVersion(), r ? LauncherEnum_1.BASE_RES_DIR : i, this.tgc.GetResType(), _.DiffFile.Name) : "",
            L = s === i;
        let p = !o && void 0 !== _ && !L;
        if (LauncherLog_1.LauncherLog.Info("1st make sure diff info", ["useDiff", p], ["res", this.tgc.GetResType()], ["preDownload", this.igc]), p) {
            var I = new RequireFileInfo_1.FileSpace(t, _.DiffFile.Size, !0);
            let e = 0;
            if (UE.BlueprintPathsLibrary.DirectoryExists(R))
                for (const q of _.ModFiles) {
                    var G = "" + R + q;
                    0n < UE.KuroLauncherLibrary.GetFileSize(G) && e++
                }(p = 0 < e) && (d = new RequireFileInfo_1.PatchOperate(t, R, v), n.push(I), I.NeedDownload()) && (I = new RequireFileInfo_1.RequireFileInfo(ResPackageInfo.KSr.GetResFileRoute(this.ygc, S ? s : i, _.DiffFile.Name), t, _.DiffFile.Size, _.DiffFile.Hash), a.push(I)), LauncherLog_1.LauncherLog.Info("2nd make sure diff info", ["useDiff", p], ["res", this.tgc.GetResType()], ["preDownload", this.igc])
        }
        if (!p && !L && (LauncherLog_1.LauncherLog.Info("clean the old version dir", ["res", this.tgc.GetResType()], ["preDownload", this.igc]), t && UE.BlueprintPathsLibrary.FileExists(t) && UE.KuroLauncherLibrary.DeleteFile(t), t && UE.BlueprintPathsLibrary.FileExists(t + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX) && UE.KuroLauncherLibrary.DeleteFile(t + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX), !this.igc))
            if (r)
                if (_) {
                    for (const A of _.ModFiles) {
                        var w = "" + R + A;
                        UE.BlueprintPathsLibrary.FileExists(w) && UE.KuroLauncherLibrary.DeleteFile(w)
                    }
                    for (const F of _.DelFiles) {
                        var E = "" + R + F;
                        UE.BlueprintPathsLibrary.FileExists(E) && UE.KuroLauncherLibrary.DeleteFile(E)
                    }
                } else UE.BlueprintPathsLibrary.DirectoryExists(R) && UE.KuroLauncherLibrary.DeleteDirectory(R);
        else if (_) {
            for (const b of _.ModFiles) {
                var k = "" + R + b;
                isChunk0or1(k) || (k.endsWith(".pak") && l.push(k), g.push(k))
            }
            for (const T of _.DelFiles) {
                var P = "" + R + T;
                P.endsWith(".pak") && l.push(P), g.push(P)
            }
        } else {
            var U = UE.KuroStaticLibrary.GetFiles(R, ""),
                x = U.Num();
            for (let e = 0; e < x; e++) {
                var m = "" + R + U.Get(e);
                isChunk0or1(m) || (m.endsWith(".pak") && l.push(m), g.push(m))
            }
        }
        LauncherLog_1.LauncherLog.Info("collect all files info", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
        for (const y of e) {
            var D = "" + v + y.Name;
            D.endsWith(".pak") && u.push([D, y.Hash]);
            {
                var M = `${this.tgc.GetResType()}/${r?LauncherEnum_1.BASE_RES_DIR:i}/` + y.Name.substring(0, y.Name.lastIndexOf("."));
                let e = c.get(M);
                void 0 === e && ((e = new RequireFileInfo_1.LocalMountInfo).Name = M, e.MountOrder = this.tgc.GetMountOrder(), c.set(M, e)), y.Name.endsWith(".pak") && (e.PakSha1 = y.Hash), y.Name.endsWith(".sig") && (e.SigSha1 = y.Hash), y.Name.endsWith(".utoc") && (e.UtocSha1 = y.Hash), y.Name.endsWith(".ucas") && (e.UcasSha1 = y.Hash)
            }
            if (_) {
                if (_.SameFiles.has(y.Name)) {
                    var C, M = "" + R + y.Name;
                    new RequireFileInfo_1.FileSpace(M, y.Size, !1).NeedDownload() ? ((C = new RequireFileInfo_1.FileSpace(D, y.Size, !0)).NeedDownload() && (n.push(C), a.push(new RequireFileInfo_1.RequireFileInfo(ResPackageInfo.KSr.GetResFileRoute(this.ygc, y.Version || i, y.Name), D, y.Size, y.Hash)), isChunk0or1(D)) && (LauncherLog_1.LauncherLog.Info("must restart because of the same file will re-download", ["old", M], ["res", this.tgc.GetResType()], ["preDownload", this.igc]), this.pgc = !0), M.endsWith(".pak") && l.push(M), g.push(M)) : (C = new RequireFileInfo_1.MoveInfo(M, D, r || !isChunk0or1(M)), f.set(y.Name, C));
                    continue
                }
                if (!this.igc && _.DelFiles.has(y.Name)) {
                    var M = "" + R + y.Name;
                    r ? UE.BlueprintPathsLibrary.FileExists(M) && UE.KuroLauncherLibrary.DeleteFile(M) : (M.endsWith(".pak") && l.push(M), g.push(M));
                    continue
                }
            }
            p ? (M = new RequireFileInfo_1.FileSpace(D, y.Size, !1), n.push(M), h.set(y.Name, new RequireFileInfo_1.RequireFileInfo(ResPackageInfo.KSr.GetResFileRoute(this.ygc, y.Version || i, y.Name), D, y.Size, y.Hash)), isChunk0or1(D) && (LauncherLog_1.LauncherLog.Info("must restart because of file created use patch", ["new", D], ["res", this.tgc.GetResType()], ["preDownload", this.igc]), this.pgc = !0)) : (M = new RequireFileInfo_1.FileSpace(D, y.Size, !0)).NeedDownload() && (n.push(M), a.push(new RequireFileInfo_1.RequireFileInfo(ResPackageInfo.KSr.GetResFileRoute(this.ygc, y.Version || i, y.Name), D, y.Size, y.Hash)), isChunk0or1(D)) && (LauncherLog_1.LauncherLog.Info("must restart because of file need download", ["new", D], ["res", this.tgc.GetResType()], ["preDownload", this.igc]), this.pgc = !0)
        }
        if (!this.igc && o) {
            LauncherLog_1.LauncherLog.Info("force clean space", ["res", this.tgc.GetResType()], ["preDownload", this.igc]);
            for (const V of l) UE.KuroPakMountStatic.UnmountPak(V);
            for (const $ of g) UE.BlueprintPathsLibrary.FileExists($) && UE.KuroLauncherLibrary.DeleteFile($);
            l.length = 0, g.length = 0
        }
        return [n, a, d, h, f, u, c, l, g]
    }
    xk() {
        this.rgc = this.tgc.LatestVersion, this.ogc = "", this.ngc = ""
    }
}(exports.ResPackageInfo = ResPackageInfo).KSr = void 0, ResPackageInfo.Sgc = void 0, ResPackageInfo.Mgc = void 0, ResPackageInfo.Egc = new Map, ResPackageInfo.QBm = new Map;
//# sourceMappingURL=ResPackageInfo.js.map