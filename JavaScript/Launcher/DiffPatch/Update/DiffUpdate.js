"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DiffUpdate = exports.EUpdateMode = exports.EUpdateType = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    DownloadDefine_1 = require("../../Download/DownloadDefine"),
    UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    NetworkDefine_1 = require("../../NetworkDefine"),
    Platform_1 = require("../../Platform/Platform"),
    AppUtil_1 = require("../../Update/AppUtil"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    LauncherTextLib_1 = require("../../Util/LauncherTextLib"),
    ProcedureUtil_1 = require("../../Util/ProcedureUtil"),
    RequireFileInfo_1 = require("../Data/RequireFileInfo"),
    ResPackageInfo_1 = require("../Data/ResPackageInfo"),
    TsPatchApi_1 = require("../Data/TsPatchApi");
var EUpdateType, EUpdateMode;
! function(e) {
    e[e.NormalUpdate = 0] = "NormalUpdate", e[e.PreDownload = 1] = "PreDownload", e[e.IndependentLang = 2] = "IndependentLang"
}(EUpdateType = exports.EUpdateType || (exports.EUpdateType = {})),
function(e) {
    e[e.None = 0] = "None", e[e.Diff = 1] = "Diff", e[e.Full = 2] = "Full", e[e.All = 3] = "All"
}(EUpdateMode = exports.EUpdateMode || (exports.EUpdateMode = {}));
class DiffUpdate {
    constructor(e, t, i, o, a = !1, r = EUpdateType.NormalUpdate) {
        this.Lgc = e, this.wgc = t, this.Rgc = i, this.Agc = o, this.T1a = a, this.sOc = r, this.ZSr = !1, this.eyr = !1, this.zSr = NetworkDefine_1.ENetworkType.None, this.oyr = !1, this.JSr = void 0, this.kso = void 0, this.tyr = void 0, this.iyr = void 0, this.Pgc = !1, this.LPf = [], this.wPf = []
    }
    get NetworkListener() {
        return this.kso || (this.kso = new UE.KuroNetworkChange), this.kso
    }
    xgc(e, t, i) {
        if (void 0 !== t && 0 !== t.length) {
            var o;
            if (!UE.KuroLauncherLibrary.CheckFileSha1(e, t)) return UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e), (o = new UrlPrefixDownload_1.RequestFileInfo).HashString = t, o.Size = 0n, o.bUseDownloadCache = !1, o.Url = "" + i, o.SavePath = e, o;
            LauncherLog_1.LauncherLog.Info("已下载过清单文件", ["manifest", e])
        }
    }
    async HasContentOnRemote() {
        LauncherLog_1.LauncherLog.Info("check has content on remote", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e, t = "diffUpdate_checkContentOnRemote",
            i = (this.Agc && ((e = new HotPatchLogReport_1.HotPatchLog).s_step_id = t, this.Agc.Start(e)), await this.Rgc?.ShowInfo(!1, "CheckResourceVersion", !0), await this.Rgc?.WaitFrame(), new Array);
        for (const s of this.Lgc) {
            var o = s.GetManifestHash(),
                a = s.GetManifestSavePath(),
                r = s.GetRemoteManifestRoute(),
                a = this.xgc(a, o, r);
            a && i.push(a), s.MustRevertVersion() && (o = s.GetRevertManifestHash(), r = s.GetRevertManifestPath(), a = s.GetRemoteRevertManifestRoute(), r = this.xgc(r, o, a)) && i.push(r)
        }
        return this.Agc && ((e = new HotPatchLogReport_1.HotPatchLog).s_step_id = t, this.Agc.End(e)), i
    }
    async DownloadManifests(t) {
        LauncherLog_1.LauncherLog.Info("download remote manifests", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_downloadManifests",
            i = new HotPatchLogReport_1.HotPatchLog,
            o = (i.s_step_id = e, new HotPatchLogReport_1.HotPatchLog);
        if (o.s_step_id = e, this.Agc?.Start(i), t.length <= 0) return this.Agc?.End(o), !0;
        let a = !0;
        e = BigInt(10485760);
        return !!await this.DoesSavedDirHaveEnoughSpace(e) && ((i = new HotPatchLogReport_1.HotPatchLog).s_step_id = "diffUpdate_downloadManifests_spaceEnough", this.Agc?.Event(i), await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e = await this.wgc.RequestFiles(t, !0, 3);
            return {
                Success: e.Success,
                Others: e
            }
        }, async (e, t) => {
            let i = DownloadDefine_1.EDownloadState.None,
                o = 0;
            e && (e = e, i = e.DownloadState || i, o = e.HttpCode || o);
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${o})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "DownloadIndexFileFailed", "HotFixQuit", "HotFixRetry", void 0, e).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载Index文件失败）", e)
            }) ? t() : (a = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DownloadIndexFile failed"), await this.Rgc?.WaitFrame(), {
                Success: !0
            })
        }, this.sOc !== EUpdateType.NormalUpdate), this.Agc?.End(o), a)
    }
    Ugc(e) {
        var t, i = (0, puerts_1.$ref)(void 0);
        return UE.KuroStaticLibrary.LoadFileToString(i, e) ? (t = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(i), t) ? [!0, (0, puerts_1.$unref)(t).trim()] : (LauncherLog_1.LauncherLog.Warn("index文件内容无法解析", ["file", e]), [!1, ""])) : (LauncherLog_1.LauncherLog.Warn("index文件不存在", ["file", e]), [!1, ""])
    }
    async ResolveManifests() {
        LauncherLog_1.LauncherLog.Info("get remote manifests content", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_resolveManifests",
            t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e, this.Agc?.Start(t), await this.Rgc?.ShowInfo(!1, "ResolveIndexFile"), await this.Rgc?.WaitFrame();
        for (const r of this.Lgc)
            if (r.NeedProcessUpdate(this.T1a)) {
                var i = !1;
                let e = "";
                if (r.GetManifestHash()) {
                    var o = r.GetManifestSavePath();
                    if ([i, e] = this.Ugc(o), !i) return !1
                }
                let t = void 0;
                var a, o = !1;
                if (r.MustRevertVersion()) {
                    if ([o, t] = this.Ugc(r.GetRevertManifestPath()), !o) return !1;
                    if (!t || t.length <= 0) continue
                }!e || e.length <= 0 || (i = LauncherSerialize_1.LauncherJson.Parse(e), a = t && 0 < t.length ? LauncherSerialize_1.LauncherJson.Parse(t) : void 0, r.SetManifest(i, a))
            } t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e, this.Agc?.End(t), !0
    }
    async AnalyzeRequireFiles(e = EUpdateMode.All, t = !1, i = !1) {
        LauncherLog_1.LauncherLog.Info("analyze all resource files", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var o, a, r = "diffUpdate_analyze_res_files",
            s = new HotPatchLogReport_1.HotPatchLog,
            s = (s.s_step_id = r, this.Agc?.Start(s), new HotPatchLogReport_1.HotPatchLog);
        s.s_step_id = r, await this.Rgc?.ShowInfo(!0, void 0), await this.Rgc?.WaitFrame();
        let n = [],
            h = [];
        for (const U of this.Lgc) U.NeedProcessUpdate(this.T1a) && ([o, a] = U.AnalyzeRequireFiles(), n = n.concat(o), h = h.concat(a));
        n = n.concat(this.LPf), h = h.concat(this.wPf);
        let c = 0n,
            d = 0n;
        for (const g of n) c += g.Size, d += g.SavedSize;
        var p, u, r = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(),
            [l, f] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(r),
            _ = c - d + 10n * 1024n * 1024n,
            w = _ < f;
        if (e === EUpdateMode.All || e === EUpdateMode.Diff) {
            if (w) return this.Agc?.End(s), [!0, h, _, EUpdateMode.Diff, d, c];
            if (e === EUpdateMode.Diff) return LauncherLog_1.LauncherLog.Info("only analyze resource files for diff path."), this.Agc?.End(s), [!1, h, _, EUpdateMode.Diff, d, c];
            LauncherLog_1.LauncherLog.Info("re analyze all resource files, because space not enough.", ["path", r], ["totalSpace", l], ["freeSpace", f], ["needSpace", _], ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
            var L = new HotPatchLogReport_1.HotPatchLog;
            L.s_step_id = "diffUpdate_reanalyze_res_files", L.s_step_result = LauncherSerialize_1.LauncherJson.Stringify({
                Path: r,
                TotalSpace: l,
                FreeSpace: f,
                NeedSpace: _
            }), this.Agc?.Event(L)
        }
        if (Platform_1.Platform.IsMobilePlatform() && t && !i && e === EUpdateMode.All) {
            let e = 0n;
            for (const T of h) e += T.Size;
            let t = 0n;
            for (const v of n) v.Path.endsWith(".hp") || (t += v.Size);
            if (await this.CheckUsedPatch(_, e, t)) return LauncherLog_1.LauncherLog.Info("Selected patch mode after cleaning space "), this.Agc?.End(s), [!0, h, _, EUpdateMode.Diff, d, c]
        }
        n.length = 0, h.length = 0;
        for (const y of this.Lgc) y.NeedProcessUpdate(this.T1a) && ([p, u] = y.AnalyzeRequireFiles(!0), n = n.concat(p), h = h.concat(u));
        n = n.concat(this.LPf), h = h.concat(this.wPf), c = 0n, d = 0n;
        for (const x of n) c += x.Size, d += x.SavedSize;
        return [l, f] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(r), w = (_ = c - d + 10n * 1024n * 1024n) < f, LauncherLog_1.LauncherLog.Info("analyze space of all resource files is not enough.", ["path", r], ["totalSpace", l], ["freeSpace", f], ["needSpace", _], ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]), this.Agc?.End(s), [w, h, _, EUpdateMode.Full, d, c]
    }
    async DownloadFiles(e, t, i = !1) {
        LauncherLog_1.LauncherLog.Info("begin download files.", ["fileCount", e.length], ["bgDownload", i], ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var o = "diffUpdate_download_files",
            a = new HotPatchLogReport_1.HotPatchLog,
            a = (a.s_step_id = o, this.Agc?.Start(a), new HotPatchLogReport_1.HotPatchLog);
        return a.s_step_id = o, e.length <= 0 ? (this.Agc?.End(a), !0) : !!await this.DoesSavedDirHaveEnoughSpace(t) && ((o = new HotPatchLogReport_1.HotPatchLog).s_step_id = "diffUpdate_download_files_spaceEnough", this.Agc?.Event(o), await this.Rgc?.ShowInfo(!0, void 0), i ? (t = await this.Dgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(a), t) : (o = await this.Bgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(a), o))
    }
    async ExecutePatch() {
        LauncherLog_1.LauncherLog.Info("begin to execute patch res.", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_bin_patch",
            t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e, this.Agc?.Start(t);
        let i = !0,
            o = 0n,
            a = [],
            r = !1;
        for (const _ of this.Lgc) _.NeedProcessUpdate(this.T1a) && _.NeedPatch() && (r || (await this.Rgc?.ShowInfo(!0, void 0), r = !0), o += _.PatchTotalSize());
        let s = !0,
            n = 0n,
            h = 0n;
        const c = e => {
            e < h && s && (n += h), h = e;
            var e = +Number(n + h) / Number(o),
                t = (LauncherLog_1.LauncherLog.Debug("patch 进度", ["progress", e]), "" + (100 * e).toFixed(0));
            this.Rgc?.UpdateProgress(!0, e, "BinPatchProgress", t), this.Rgc?.IsCompatible() && this.Rgc?.UpdatePatchProgress(0n, n + h, o, 0n)
        };
        var d = async (e, t) => {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "BinPatchFailed", "HotFixQuit", "HotFixRetry", void 0, "" + TsPatchApi_1.EKuroPatchResult[e]).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（二进制Patch失败）", e)
            }) ? (s = !1, t()) : (i = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("bin patch failed"), await this.Rgc?.WaitFrame(), {
                Success: !0
            })
        };
        for (const w of this.Lgc) w.NeedProcessUpdate(this.T1a) && w.NeedPatch() && (s = !0, await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var [e, t, i] = await w.ExecutePatch(c);
            return e && (a = a.concat(i)), {
                Success: e,
                Others: t
            }
        }, d, this.sOc !== EUpdateType.NormalUpdate));
        await this.Rgc?.WaitFrame(), 0 < a.length && LauncherLog_1.LauncherLog.Info("has miss files after patch.", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        let p = 0n,
            u = 0n;
        for (const L of a) {
            var l = new RequireFileInfo_1.FileSpace(L.LocalPath, L.Size, !0);
            u += l.SavedSize, p += l.Size
        }
        var t = p - u + 10n * 1024n * 1024n,
            f = new HotPatchLogReport_1.HotPatchLog;
        return f.s_step_id = e, this.Agc?.End(f), [i, a, t]
    }
    async DownloadMissFiles(e, t, i, o = !1) {
        LauncherLog_1.LauncherLog.Info("will download miss files.", ["fileCount", e], ["bgDownload", o], ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var a = "diffUpdate_download_missing_files",
            r = new HotPatchLogReport_1.HotPatchLog,
            r = (r.s_step_id = a, this.Agc?.Start(r), new HotPatchLogReport_1.HotPatchLog);
        if (r.s_step_id = a, !i) return this.Agc?.End(r), !0;
        if (e.length <= 0) return this.Agc?.End(r), !0;
        if (!await this.DoesSavedDirHaveEnoughSpace(t)) return !1;
        a = new HotPatchLogReport_1.HotPatchLog;
        a.s_step_id = "diffUpdate_download_missing_files_spaceEnough", this.Agc?.Event(a), await this.Rgc?.ShowInfo(!0, void 0);
        let s = !0;
        return o ? (s = await this.Dgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(r)) : (s = await this.Bgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(r)), s
    }
    async MoveSameFiles() {
        LauncherLog_1.LauncherLog.Info("will move or copy files after patch.", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_move_files",
            t = new HotPatchLogReport_1.HotPatchLog,
            i = (t.s_step_id = e, this.Agc?.Start(t), new HotPatchLogReport_1.HotPatchLog);
        i.s_step_id = e;
        let o = !0;
        var a = async (e, t) => {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "MoveFilesFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（移动文件失败）", e)
            }) ? t() : (o = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("move file failed"), await this.Rgc?.WaitFrame(), {
                Success: !0
            })
        };
        for (const r of this.Lgc)
            if (r.NeedProcessUpdate(this.T1a) && (await (0, ProcedureUtil_1.whetherRepeatDoOnFailed)(() => ({
                    Success: o = r.MoveFiles()
                }), a, this.sOc !== EUpdateType.NormalUpdate), !o)) return this.Agc?.End(i), !1;
        return this.Agc?.End(i), o
    }
    ProcessRecord() {
        LauncherLog_1.LauncherLog.Info("res updated and update record.", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_update_record",
            t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e, this.Agc?.Start(t);
        for (const i of this.Lgc) i.NeedProcessUpdate(this.T1a) && i.UpdateRecord();
        t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e, this.Agc?.End(t), !0
    }
    NeedReboot() {
        for (const e of this.Lgc)
            if (e.NeedProcessUpdate(this.T1a) && e.NeedRebootModuleOrApp()) return !0;
        return !1
    }
    IsHotFixOrNot() {
        for (const e of this.Lgc)
            if (e.NeedProcessUpdate(this.T1a) && e.IsHotFixOrNot()) return !0;
        return !1
    }
    MountFiles() {
        LauncherLog_1.LauncherLog.Info("will mount the res files.", ["forceUpdate", this.T1a], ["updateType", EUpdateType[this.sOc]]), this.Rgc?.ShowInfo(!1, "MountPak");
        for (const o of this.Lgc)
            if (o.NeedProcessUpdate(this.T1a)) {
                var [e, t, i] = o.GetMountInfos();
                for (const a of e) UE.KuroPakMountStatic.UnmountPak(a);
                for (const r of t) UE.KuroPakMountStatic.MountPak(r[0], i), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(r[0], r[1])
            } Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()
    }
    CalcNeedSizeInfo() {
        let e = [],
            t = [];
        for (const d of this.Lgc) {
            var i, o;
            d.NeedProcessUpdate(this.T1a) && ([i, o] = d.AnalyzeRequireFiles(), e = e.concat(i), t = t.concat(o))
        }
        let a = 0n,
            r = 0n;
        for (const p of e) a += p.Size, r += p.SavedSize;
        for (const u of this.LPf) a += u.Size, r += u.SavedSize;
        let s = 0n;
        for (const l of t) s += l.Size;
        for (const f of this.wPf) s += f.Size;
        var n = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(),
            [, h] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(n),
            c = a - r + 10n * 1024n * 1024n;
        return LauncherLog_1.LauncherLog.Info("calc need size info.", ["path", n], ["needSize", c], ["freeSize", h], ["savedSize", r], ["totalNeed", a], ["totalReqFileSize", s]), [c, h, r, a, s]
    }
    Stop() {
        this.Pgc = !0, this.wgc?.CancelDownload(), this.JSr?.Cancel()
    }
    Resume() {
        this.Pgc = !1
    }
    async PromptNetwork(e) {
        if (UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell && e > 10n * LauncherTextLib_1.bigIntMb) {
            if (!await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "HotFixNewPatch", "HotFixCancel", "HotFixUseNetworkDownload", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e))) return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("用户取消下载"), await this.Rgc?.WaitFrame(), !1;
            this.oyr = !0
        }
        return !0
    }
    async Bgc(e) {
        let h = 0n;
        const i = [];
        for (const s of e) {
            var t = new UrlPrefixDownload_1.RequestFileInfo,
                t = (t.FileName = s.LocalPath, t.SavePath = s.LocalPath, t.HashString = s.Hash, t.Size = s.Size, t.Url = s.RemoteRoute, t.bUseDownloadCache = !0, i.push(t), t.SavePath.substring(0, t.SavePath.lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(t) || UE.KuroLauncherLibrary.MakeDirectory(t), h += s.Size
        }
        const c = 0n;
        let d = 0,
            p = 0,
            u = 0n,
            l = -1,
            f = 0n;
        const _ = new Map,
            o = (e, t, i, o, a) => {
                _.set(e, a);
                let r = 0n;
                for (var [s, n] of _) r += n;
                f += i;
                var e = (new Date).getTime(),
                    a = e - p;
                (l -= a) < 0 && e !== d && (l = 500, u = 1000n * f / (BigInt(e) - BigInt(d)), f = 0n, d = e), p = e, this.Rgc && (e = 100n * (a = c + r) / h, e = Number(e) / 100, this.Rgc.UpdatePatchDownProgress(!1, e, t, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(u), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(a), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(h)), this.Rgc.IsCompatible() && this.Rgc.UpdatePatchProgress(i, r, h, u), this.Rgc?.TryShowNoticeWindowOnce) && this.Rgc.TryShowNoticeWindowOnce(h, "调用位置: DiffUpdate.ForegroundDownload")
            };
        e = new Date;
        d = e.getTime(), p = d;
        let a = !0;
        const r = new HotPatchLogReport_1.HotPatchLog;
        return r.s_step_id = "download_files_failed", await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e, t = await this.wgc.RequestFiles(i, !1, 3, o, !0);
            return a = t.Success, t.Success || (e = LauncherSerialize_1.LauncherJson.Stringify(t), LauncherLog_1.LauncherLog.Error("下载补丁文件失败!", ["err", e]), r.s_step_result = e, this.Agc?.Event(r)), {
                Success: t.Success,
                Others: t
            }
        }, async (e, t) => {
            if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                Success: !(a = !1)
            };
            let i = DownloadDefine_1.EDownloadState.None,
                o = 0;
            e && (e = e, i = e.DownloadState || i, o = e.HttpCode || o);
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${o})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载资源文件失败）", e)
            }) ? t() : (a = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DownloadResFiles failed"), await this.Rgc?.WaitFrame(), {
                Success: !0
            })
        }, this.sOc !== EUpdateType.NormalUpdate), a
    }
    async Dgc(e) {
        this.wgc = void 0, this.ZSr = !1, this.eyr = !1, this.zSr = NetworkDefine_1.ENetworkType.None, this.tyr = e => {
            LauncherLog_1.LauncherLog.Info("原始等待(promise1)被调用！")
        }, this.iyr = e => {
            LauncherLog_1.LauncherLog.Info("监听到切换网络", ["state", NetworkDefine_1.ENetworkType[e]]), this.oyr || this.zSr === NetworkDefine_1.ENetworkType.Cell || e !== NetworkDefine_1.ENetworkType.Cell || this.ZSr || (LauncherLog_1.LauncherLog.Info("因网络切换为蜂窝数据，自动取消了下载，并弹窗提示玩家！"), this.ZSr = !0, this.eyr = !1, this.JSr?.Cancel(), this.wgc?.CancelDownload(), this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "HotFixNetworkChange", "HotFixQuit", "HotFixUseNetworkDownload", void 0).then(e => {
                LauncherLog_1.LauncherLog.Info("用户确认了网络切为蜂窝数据确认框", ["result", e]), this.eyr = !0, this.oyr = this.oyr || e, this.tyr(e)
            }).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("ui弹窗提示网络切换出现异常", e)
            }))
        }, this.NetworkListener.NetworkChangeDelegate.Add(this.iyr);
        var t = "hotpatch_mobile_procedure_evaluate",
            i = new HotPatchLogReport_1.HotPatchLog;
        i.s_step_id = t, this.Agc?.Start(i);
        const a = new Array;
        let n = 0n;
        for (const x of e) {
            var o = new UrlPrefixDownload_1.RequestFileInfo,
                o = (o.FileName = x.LocalPath, o.SavePath = x.LocalPath, o.Url = x.RemoteRoute, o.Size = x.Size, o.HashString = x.Hash, o.bUseDownloadCache = !0, n += x.Size, a.push(o), o.SavePath.substring(0, o.SavePath.lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(o) || UE.KuroLauncherLibrary.MakeDirectory(o)
        }
        let h = 0n,
            c = 0n;
        const d = new Map;
        let p = (new Date).getTime(),
            u = 0,
            l = 0n,
            f = -1,
            _ = 0n;
        const r = (e, t, i, o, a) => {
            d.set(e, a), c = 0n;
            for (var [r, s] of d) c += s;
            h = c, _ += i;
            e = (new Date).getTime(), a = e - u, (f -= a) < 0 && e !== p && (f = 500, l = 1000n * _ / (BigInt(e) - BigInt(p)), _ = 0n, p = e), u = e, i = 100n * c / n, a = Number(i) / 100;
            this.Rgc?.UpdatePatchDownProgress(!1, a, t, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(l), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(n)).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("ui显示评估进度出现异常", e)
            })
        };
        let s = !1,
            w = !1,
            L = 0;
        if (this.tyr = e => {
                LauncherLog_1.LauncherLog.Info("原始等待(promise2)被调用！")
            }, i = await this.ryr(async () => {
                this.wgc = new UrlPrefixDownload_1.UrlPrefixDownload;
                var e = await this.wgc.StartEvaluatePrefix(a, !0, r);
                return s = e.Complete, L = e.FileIndex, LauncherLog_1.LauncherLog.Info("评估结束", ["completeEvaluate", s], ["startIndex", L], ["fileCount", a.length]), L >= a.length ? {
                    Success: w = !0,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                } : {
                    Success: e.Complete,
                    DownloadState: e.DownloadState,
                    HttpCode: e.HttpCode
                }
            }, async (e = "") => (this.wgc = void 0) !== this.Rgc && this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "EvaluateDownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e)), this.wgc = void 0, !i) return this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr), !1;
        e = new HotPatchLogReport_1.HotPatchLog;
        if (e.s_step_id = t, this.Agc?.End(e), w) return this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr), !0;
        var U, t = "hotpatch_mobile_procedure_bg_download",
            e = new HotPatchLogReport_1.HotPatchLog;
        e.s_step_id = t, this.Agc?.Start(e);
        const g = UE.NewArray(UE.BuiltinString);
        for (const D of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(!0)) g.Add(D);
        const T = UE.NewArray(UE.KuroRequestDownloadInfo);
        let v = 0;
        h = 0n;
        for (const P of a) ++v < L ? h += P.Size : v === L && c - h === P.Size ? h += P.Size : ((U = new UE.KuroRequestDownloadInfo).FileName = P.FileName, U.HashString = P.HashString, U.SavePath = P.SavePath, U.Size = P.Size, U.Url = P.Url, T.Add(U));
        this.JSr = void 0;
        const y = (e, t) => {
            var i, o = a[e]?.FileName;
            o && (o = cpp_1.KuroApplication.IsBuildShipping() ? a[e]?.HashString : o, i = (e = (new Date).getTime()) - u, (f -= i) < 0 && (f = 500, l = BigInt(this.JSr.GetBpsSpeed())), u = e, i = 100n * (c = h + t) / n, e = Number(i) / 100, this.Rgc?.UpdatePatchDownProgress(!1, e, o, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(l), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(n)).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("ui显示下载进度出现异常", e)
            }), this.Rgc?.TryShowNoticeWindowOnce) && this.Rgc.TryShowNoticeWindowOnce(n, "调用位置: DiffUpdate.UseBgDownload")
        };
        this.tyr = e => {
            LauncherLog_1.LauncherLog.Info("原始等待(promise3)被调用！")
        }, i = await this.ryr(async e => {
            this.JSr = e ? this.JSr : new UE.KuroBgPrefixDownload;
            var [e, t] = await this.nyr(this.JSr, g, T, y, e);
            return LauncherLog_1.LauncherLog.Info("后台下载结束", ["state", DownloadDefine_1.EDownloadState[e]], ["httpCode", t]), {
                Success: 7 === e,
                DownloadState: e,
                HttpCode: t
            }
        }, async (e = "") => void 0 !== this.Rgc && this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e)), this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr);
        e = new HotPatchLogReport_1.HotPatchLog;
        return e.s_step_id = t, this.Agc?.End(e), i
    }
    async ryr(i, r) {
        let s = !1,
            n = !1;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e = AppUtil_1.AppUtil.GetNetworkConnectionType();
            if (e === NetworkDefine_1.ENetworkType.Cell && this.zSr !== e && this.iyr(e), this.zSr = e, this.zSr === NetworkDefine_1.ENetworkType.Cell && !this.oyr) {
                const t = this.eyr ? this.oyr : await new Promise(e => {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(doDownload promise)..."), this.tyr = e
                });
                if (!t) return s = !1, this.sOc === EUpdateType.NormalUpdate && (LauncherLog_1.LauncherLog.Info("退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")), await this.Rgc?.WaitFrame(), {
                    Success: !1
                }
            }
            this.ZSr = !1;
            const t = await i(n);
            return s = t.Success, {
                Success: t.Success,
                Others: t
            }
        }, async (e, t) => {
            if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                Success: !(s = !1)
            };
            if (LauncherLog_1.LauncherLog.Info("下载失败，进入处理重试逻辑"), this.ZSr) {
                LauncherLog_1.LauncherLog.Info("切换网络导致的下载中断", ["userAnsweredDialog", this.eyr], ["allowCellDownload", this.oyr]);
                const a = this.eyr ? this.oyr : await new Promise(e => {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(failedToRetry promise)..."), this.tyr = e
                });
                return a ? (n = !0, LauncherLog_1.LauncherLog.Info("重试下载"), t()) : (s = !1, this.sOc === EUpdateType.NormalUpdate && (LauncherLog_1.LauncherLog.Info("退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")), await this.Rgc?.WaitFrame(), {
                    Success: !0
                })
            }
            LauncherLog_1.LauncherLog.Info("非网络切换导致的下载失败");
            let i = DownloadDefine_1.EDownloadState.None,
                o = 0;
            e && (e = e, i = e.DownloadState || i, o = e.HttpCode || o);
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${o})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            const a = await r(e).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示失败异常", e)
            });
            return a ? (n = !0, t()) : (s = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("Download failed"), await this.Rgc?.WaitFrame(), {
                Success: !0
            })
        }, this.sOc !== EUpdateType.NormalUpdate), s
    }
    async nyr(e, t, o, a, r = !1) {
        return new Promise(i => {
            e.ProgressDelegateNew.Clear(), e.AllCompleteDelegate.Clear(), e.ProgressDelegateNew.Add((e, t) => {
                a(e, t)
            }), e.AllCompleteDelegate.Add((e, t) => {
                i([e, t])
            }), r ? (LauncherLog_1.LauncherLog.Info("-----\x3e> ts continue bg download."), e.Continue()) : (LauncherLog_1.LauncherLog.Info("-----\x3e> ts start bg download."), e.Start(".download", t, o, 3, 3, BaseConfigController_1.BaseConfigController.IsUseNewHttpApi()))
        })
    }
    async CheckUsedPatch(e, t, i) {
        if (LauncherLog_1.LauncherLog.Info("analyze whether space  is  enough for patch download.", ["needSize", e], ["patchDownloadSize", t], ["allDownloadSize", i]), !this.Rgc) throw new Error("磁盘空间不足以patch！");
        let o = !1;
        if (this.Rgc.IsCompatible()) return o = await this.Rgc.ShowNotEnoughSpaceConfirmation(e), !1;
        o = await this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "ConfirmBox_362_Content", "ConfirmBox_362_ButtonText_0", "ConfirmBox_362_ButtonText_1", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(i));
        e = Number(e) / LauncherTextLib_1.NUMBER_MB, t = Number(t) / LauncherTextLib_1.NUMBER_MB, i = Number(i) / LauncherTextLib_1.NUMBER_MB;
        return HotPatchLogReport_1.HotPatchLogReport.ReportVersionFirstDownloadType(!o, t, i, e), !o
    }
    async DoesSavedDirHaveEnoughSpace(t) {
        do {
            var i = UE.KuroLauncherLibrary.GameSavedDir(),
                o = (0, puerts_1.$ref)(0n),
                a = UE.KuroLauncherLibrary.GetTotalAndFreeSpace(i, o),
                o = (0, puerts_1.$unref)(o),
                e = t <= o,
                r = new HotPatchLogReport_1.HotPatchLog,
                s = (r.s_step_id = "check_have_enough_space", {
                    IsEnough: e,
                    Path: i,
                    NeedSize: t.toString(),
                    TotalSize: a.toString(),
                    FreeSize: o.toString()
                });
            if (r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), this.Agc?.Event(r), !e) {
                if (!this.Rgc) throw new Error(`磁盘空间不足！path:${i}, total:${a}, free:${o}, need:` + t);
                let e = !1;
                if (!(e = this.Rgc.IsCompatible() ? await this.Rgc.ShowNotEnoughSpaceConfirmation(t) : await this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "HotFixNotEnoughSpace", "HotFixCancel", "HotFixContinue", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t)))) return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DoesSavedDirHaveEnoughSpace failed"), await this.Rgc.WaitFrame(), !1
            }
        } while (!e);
        return !0
    }
    RegisterExtraRequireFiles(e, t) {
        this.LPf = e, this.wPf = t
    }
    AppendResPackageInfo(e) {
        for (const t of e) this.Lgc.includes(t) || this.Lgc.push(t)
    }
}
exports.DiffUpdate = DiffUpdate;
//# sourceMappingURL=DiffUpdate.js.map