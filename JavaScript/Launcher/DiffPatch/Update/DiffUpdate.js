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
! function (e) {
    e[e.NormalUpdate = 0] = "NormalUpdate", e[e.PreDownload = 1] = "PreDownload", e[e.IndependentLang = 2] =
        "IndependentLang"
}(EUpdateType = exports.EUpdateType || (exports.EUpdateType = {})),
function (e) {
    e[e.None = 0] = "None", e[e.Diff = 1] = "Diff", e[e.Full = 2] = "Full", e[e.All = 3] = "All"
}(EUpdateMode = exports.EUpdateMode || (exports.EUpdateMode = {}));
class DiffUpdate {
    constructor(e, t, i, a, o = !1, s = EUpdateType.NormalUpdate) {
        this.Lgc = e, this.wgc = t, this.Rgc = i, this.Agc = a, this.T1a = o, this.sOc = s, this.ZSr = !1, this
            .eyr = !1, this.zSr = NetworkDefine_1.ENetworkType.None, this.oyr = !1, this.JSr = void 0, this.kso =
            void 0, this.tyr = void 0, this.iyr = void 0, this.Pgc = !1, this.b2f = [], this.R2f = [], this.WXg = []
    }
    get NetworkListener() {
        return this.kso || (this.kso = new UE.KuroNetworkChange), this.kso
    }
    xgc(e, t, i) {
        if (void 0 !== t && 0 !== t.length) {
            var a;
            if (!UE.KuroLauncherLibrary.CheckFileSha1(e, t)) return UE.BlueprintPathsLibrary.FileExists(e) && UE
                .KuroLauncherLibrary.DeleteFile(e), (a = new UrlPrefixDownload_1.RequestFileInfo)
                .HashString = t, a.Size = 0n, a.bUseDownloadCache = !1, a.Url = "" + i, a.SavePath = e, a;
            LauncherLog_1.LauncherLog.Info("已下载过清单文件", ["manifest", e])
        }
    }
    async HasContentOnRemote() {
        LauncherLog_1.LauncherLog.Info("check has content on remote", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
        var e, t = "diffUpdate_checkContentOnRemote",
            i = (this.Agc && ((e = new HotPatchLogReport_1.HotPatchLog)
                    .s_step_id = t, this.Agc.Start(e)), await this.Rgc?.ShowInfo(!1, "CheckResourceVersion", !0),
                await this.Rgc?.WaitFrame(), new Array);
        for (const r of this.Lgc) {
            var a = r.GetManifestHash(),
                o = r.GetManifestSavePath(),
                s = r.GetRemoteManifestRoute(),
                o = this.xgc(o, a, s);
            o && i.push(o), r.MustRevertVersion() && (a = r.GetRevertManifestHash(), s = r.GetRevertManifestPath(),
                o = r.GetRemoteRevertManifestRoute(), s = this.xgc(s, a, o)) && i.push(s)
        }
        return this.Agc && ((e = new HotPatchLogReport_1.HotPatchLog)
            .s_step_id = t, this.Agc.End(e)), i
    }
    async DownloadManifests(t) {
        LauncherLog_1.LauncherLog.Info("download remote manifests", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
        var e = "diffUpdate_downloadManifests",
            i = new HotPatchLogReport_1.HotPatchLog,
            a = (i.s_step_id = e, new HotPatchLogReport_1.HotPatchLog);
        if (a.s_step_id = e, this.Agc?.Start(i), t.length <= 0) return this.Agc?.End(a), !0;
        let o = !0;
        e = BigInt(10485760);
        return !!await this.DoesSavedDirHaveEnoughSpace(e) && ((i = new HotPatchLogReport_1.HotPatchLog)
            .s_step_id = "diffUpdate_downloadManifests_spaceEnough", this.Agc?.Event(i), await (0,
                ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
                var e = await this.wgc.RequestFiles(t, !0, 3);
                return {
                    Success: e.Success,
                    Others: e
                }
            }, async (e, t) => {
                let i = DownloadDefine_1.EDownloadState.None,
                    a = 0;
                e && (e = e, i = e.DownloadState || i, a = e.HttpCode || a);
                e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1
                    .LauncherTextLib.DownloadStateFormat(i) + `(http code: ${a})` :
                    LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
                return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "DownloadIndexFileFailed",
                        "HotFixQuit", "HotFixRetry", void 0, e)
                    .catch(e => {
                        LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载Index文件失败）", e)
                    }) ? t() : (o = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil
                        .QuitGame("DownloadIndexFile failed"), await this.Rgc?.WaitFrame(), {
                            Success: !0
                        })
            }, this.sOc !== EUpdateType.NormalUpdate), this.Agc?.End(a), o)
    }
    Ugc(e) {
        var t, i = (0, puerts_1.$ref)(void 0);
        return UE.KuroStaticLibrary.LoadFileToString(i, e) ? (t = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary
            .Decrypt((0, puerts_1.$unref)(i), t) ? [!0, (0, puerts_1.$unref)(t)
                .trim()
            ] : (LauncherLog_1.LauncherLog.Warn("index文件内容无法解析", ["file", e]), [!1, ""])) : (LauncherLog_1
            .LauncherLog.Warn("index文件不存在", ["file", e]), [!1, ""])
    }
    async ResolveManifests() {
        LauncherLog_1.LauncherLog.Info("get remote manifests content", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
        var e = "diffUpdate_resolveManifests",
            t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e, this.Agc?.Start(t), await this.Rgc?.ShowInfo(!1, "ResolveIndexFile"), await this.Rgc
            ?.WaitFrame();
        for (const n of this.Lgc)
            if (n.NeedProcessUpdate(this.T1a))
                if (n.IsAggregatedManifest()) {
                    if (!n.GetManifestHash()) continue;
                    LauncherLog_1.LauncherLog.Info("解析聚合清单", ["manifest", n.GetManifestSavePath()]);
                    var [i, a] = this.Ugc(n.GetManifestSavePath());
                    if (!i || !a) return !1;
                    let e = void 0;
                    if (n.MustRevertVersion()) {
                        var [i, o] = this.Ugc(n.GetRevertManifestPath());
                        if (!i) return !1;
                        e = o
                    }
                    ResPackageInfo_1.ResPackageInfo.BuildAggregatedItems(a, e)
                } else {
                    i = !1;
                    let e = "";
                    if (n.GetManifestHash()) {
                        o = n.GetManifestSavePath();
                        if ([i, e] = this.Ugc(o), !i) return !1
                    }
                    let t = void 0;
                    var s, r, a = !1;
                    if (n.MustRevertVersion()) {
                        if ([a, t] = this.Ugc(n.GetRevertManifestPath()), !a) return !1;
                        if (!t || t.length <= 0) continue
                    }!e || e.length <= 0 || (s = LauncherSerialize_1.LauncherJson.Parse(e), r = t && 0 < t.length ?
                        LauncherSerialize_1.LauncherJson.Parse(t) : void 0, n.SetManifest(s, r), n
                        .CollectAllFiles())
                } t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e, this.Agc?.End(t), !0
    }
    ForEachExpectedTargetFile(e) {
        for (const t of this.Lgc) t.NeedProcessUpdate(this.T1a) && t.EnumerateExpectedTargetFiles(e)
    }
    ForEachExpectedExtraTargetFile(e) {
        if (this.R2f && 0 < this.R2f.length)
            for (const a of this.R2f) {
                var t = a.LocalPath.replace(/\\/g, "/"),
                    i = t.lastIndexOf("/");
                e(t.substring(i + 1), a.Hash, a.Size, a.LocalPath)
            }
    }
    async AnalyzeRequireFiles(e = EUpdateMode.All, t = !1, i = !1) {
        LauncherLog_1.LauncherLog.Info("analyze all resource files", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
        var a, o, s, r, n = "diffUpdate_analyze_res_files",
            h = new HotPatchLogReport_1.HotPatchLog,
            h = (h.s_step_id = n, this.Agc?.Start(h), new HotPatchLogReport_1.HotPatchLog);
        h.s_step_id = n, await this.Rgc?.ShowInfo(!0, void 0), await this.Rgc?.WaitFrame();
        let c = 0n,
            d = 0n,
            p = 0n,
            l = [],
            u = [];
        for (const x of this.Lgc) x.NeedProcessUpdate(this.T1a) && ([a, , , o, s, r] = x.AnalyzeRequireFiles(), d +=
            s, p += o, c += r, u = u.concat(a));
        l = l.concat(this.b2f), u = u.concat(this.R2f);
        let f = d,
            _ = d - p;
        for (const E of l) f += E.ExpectSize, _ += E.GetLocalSize();
        var w, L, g, n = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(),
            [U, v] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(n),
            T = f - _ + 10n * 1024n * 1024n,
            D = T < v;
        if (e === EUpdateMode.All || e === EUpdateMode.Diff) {
            if (D) return this.Agc?.End(h), [!0, u, T, EUpdateMode.Diff, _, f];
            if (e === EUpdateMode.Diff) return LauncherLog_1.LauncherLog.Info(
                "only analyze resource files for diff path."), this.Agc?.End(h), [!1, u, T, EUpdateMode
                .Diff, _, f
            ];
            LauncherLog_1.LauncherLog.Info("re analyze all resource files, because space not enough.", ["path", n],
                ["totalSpace", U], ["freeSpace", v], ["needSpace", T], ["forceUpdate", this.T1a], ["updateType",
                    EUpdateType[this.sOc]
                ]);
            var y = new HotPatchLogReport_1.HotPatchLog;
            y.s_step_id = "diffUpdate_reanalyze_res_files", y.s_step_result = LauncherSerialize_1.LauncherJson
                .Stringify({
                    Path: n,
                    TotalSpace: U,
                    FreeSpace: v,
                    NeedSpace: T
                }), this.Agc?.Event(y)
        }
        if (Platform_1.Platform.IsMobilePlatform() && t && !i && e === EUpdateMode.All) {
            let e = 0n;
            for (const P of u) e += P.Size;
            y = c;
            if (await this.CheckUsedPatch(T, e, y)) return LauncherLog_1.LauncherLog.Info(
                "Selected patch mode after cleaning space "), this.Agc?.End(h), [!0, u, T, EUpdateMode.Diff,
                _, f
            ]
        }
        d = 0n, p = 0n, l.length = 0, u.length = 0;
        for (const H of this.Lgc) H.NeedProcessUpdate(this.T1a) && ([w, , , L, g] = H.AnalyzeRequireFiles(!0), d +=
            g, p += L, u = u.concat(w));
        l = l.concat(this.b2f), u = u.concat(this.R2f), f = d, _ = d - p;
        for (const R of l) f += R.ExpectSize, _ += R.GetLocalSize();
        return [U, v] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(n), D = (T = f - _ + 10n * 1024n *
            1024n) < v, LauncherLog_1.LauncherLog.Info("analyze space of all resource files is not enough.", [
            "path", n
        ], ["totalSpace", U], ["freeSpace", v], ["needSpace", T], ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]), this.Agc?.End(h), [D, u, T, EUpdateMode.Full, _, f]
    }
    async DownloadFiles(e, t, i = !1) {
        LauncherLog_1.LauncherLog.Info("begin download files.", ["fileCount", e.length], ["bgDownload", i], [
            "forceUpdate", this.T1a
        ], ["updateType", EUpdateType[this.sOc]]);
        var a = "diffUpdate_download_files",
            o = new HotPatchLogReport_1.HotPatchLog,
            o = (o.s_step_id = a, this.Agc?.Start(o), new HotPatchLogReport_1.HotPatchLog);
        if (o.s_step_id = a, e.length <= 0) return this.Agc?.End(o), !0;
        a = BigInt(2097152);
        let s = 0n;
        for (const c of e) {
            var r = new RequireFileInfo_1.DestFileInfo(c.LocalPath, c.LocalPath, c.Size, c.RemoteRoute, c.Hash);
            s += r.GetLocalSize()
        }
        LauncherLog_1.LauncherLog.Info("begin download files, space info.", ["needSpace", t], ["localSaved", s]);
        var n = new HotPatchLogReport_1.HotPatchLog,
            h = (n.s_step_id = "diffUpdate_download_files_space_info", {
                NeedSpace: t,
                LocalSaved: s
            }),
            h = (n.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(h), this.Agc?.Event(n), s = (s = t -
                s) >= a ? s : a, await this.DoesSavedDirHaveEnoughSpace(s));
        return !!h && ((n = new HotPatchLogReport_1.HotPatchLog)
            .s_step_id = "diffUpdate_download_files_spaceEnough", this.Agc?.Event(n), await this.Rgc?.ShowInfo(!
                0, void 0), i ? (t = await this.Dgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(o), t) : (a =
                await this.Bgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(o), a))
    }
    async ExecutePatch() {
        LauncherLog_1.LauncherLog.Info("begin to execute patch res.", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
        var e = "diffUpdate_bin_patch",
            t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e, this.Agc?.Start(t);
        let i = !0,
            a = 0n,
            o = [],
            s = !1;
        for (const _ of this.Lgc) _.NeedProcessUpdate(this.T1a) && _.NeedPatch() && (s || (await this.Rgc?.ShowInfo(
            !0, void 0), s = !0), a += _.PatchTotalSize());
        let r = !0,
            n = 0n,
            h = 0n;
        const c = e => {
            e < h && r && (n += h), h = e;
            var e = +Number(n + h) / Number(a),
                t = (LauncherLog_1.LauncherLog.Debug("patch 进度", ["progress", e]), "" + (100 * e)
                    .toFixed(0));
            this.Rgc?.UpdateProgress(!0, e, "BinPatchProgress", t), this.Rgc?.IsCompatible() && this.Rgc
                ?.UpdatePatchProgress(0n, n + h, a, 0n)
        };
        var d = async (e, t) => {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "BinPatchFailed", "HotFixQuit",
                    "HotFixRetry", void 0, "" + TsPatchApi_1.EKuroPatchResult[e])
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（二进制Patch失败）", e)
                }) ? (r = !1, t()) : (i = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil
                    .QuitGame("bin patch failed"), await this.Rgc?.WaitFrame(), {
                        Success: !0
                    })
        };
        for (const w of this.Lgc) w.NeedProcessUpdate(this.T1a) && w.NeedPatch() && (r = !0, await (0,
            ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var [e, t, i] = await w.ExecutePatch(c);
            return e && (o = o.concat(i)), {
                Success: e,
                Others: t
            }
        }, d, this.sOc !== EUpdateType.NormalUpdate));
        await this.Rgc?.WaitFrame(), 0 < o.length && LauncherLog_1.LauncherLog.Info("has miss files after patch.", [
            "forceUpdate", this.T1a
        ], ["updateType", EUpdateType[this.sOc]]);
        var p = [];
        let l = 0n,
            u = 0n;
        for (const L of o) u += L.GetLocalSize(), l += L.ExpectSize, p.push(L.GetRequireInfo());
        var t = l - u + 10n * 1024n * 1024n,
            f = new HotPatchLogReport_1.HotPatchLog;
        return f.s_step_id = e, this.Agc?.End(f), [i, p, t]
    }
    async DownloadMissFiles(e, t, i, a = !1) {
        LauncherLog_1.LauncherLog.Info("will download miss files.", ["fileCount", e], ["bgDownload", a], [
            "forceUpdate", this.T1a
        ], ["updateType", EUpdateType[this.sOc]]);
        var o = "diffUpdate_download_missing_files",
            s = new HotPatchLogReport_1.HotPatchLog,
            s = (s.s_step_id = o, this.Agc?.Start(s), new HotPatchLogReport_1.HotPatchLog);
        if (s.s_step_id = o, !i) return this.Agc?.End(s), !0;
        if (e.length <= 0) return this.Agc?.End(s), !0;
        o = BigInt(2097152);
        let r = 0n;
        for (const d of e) {
            var n = new RequireFileInfo_1.DestFileInfo(d.LocalPath, d.LocalPath, d.Size, d.RemoteRoute, d.Hash);
            r += n.GetLocalSize()
        }
        LauncherLog_1.LauncherLog.Info("will download miss files, space info.", ["needSpace", t], ["localSaved",
        r]);
        var i = new HotPatchLogReport_1.HotPatchLog,
            h = (i.s_step_id = "diffUpdate_download_missing_files_space_info", {
                NeedSpace: t,
                LocalSaved: r
            }),
            h = (i.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(h), this.Agc?.Event(i), r = (r = t -
                r) >= o ? r : o, await this.DoesSavedDirHaveEnoughSpace(r));
        if (!h) return !1;
        i = new HotPatchLogReport_1.HotPatchLog;
        i.s_step_id = "diffUpdate_download_missing_files_spaceEnough", this.Agc?.Event(i), await this.Rgc?.ShowInfo(
            !0, void 0);
        let c = !0;
        return a ? (c = await this.Dgc(e), await this.Rgc?.WaitFrame(), this.Agc?.End(s)) : (c = await this.Bgc(e),
            await this.Rgc?.WaitFrame(), this.Agc?.End(s)), c
    }
    async MoveSameFiles() {
        LauncherLog_1.LauncherLog.Info("will move or copy files after patch.", ["forceUpdate", this.T1a], [
            "updateType", EUpdateType[this.sOc]
        ]);
        var e = "diffUpdate_move_files",
            t = new HotPatchLogReport_1.HotPatchLog,
            i = (t.s_step_id = e, this.Agc?.Start(t), new HotPatchLogReport_1.HotPatchLog);
        i.s_step_id = e;
        let a = !0;
        var o = async (e, t) => {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "MoveFilesFailed", "HotFixQuit",
                    "HotFixRetry", void 0)
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（移动文件失败）", e)
                }) ? t() : (a = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame(
                    "move file failed"), await this.Rgc?.WaitFrame(), {
                    Success: !0
                })
        };
        for (const s of this.Lgc)
            if (s.NeedProcessUpdate(this.T1a) && (await (0, ProcedureUtil_1.whetherRepeatDoOnFailed)(() => ({
                    Success: a = s.MoveFiles()
                }), o, this.sOc !== EUpdateType.NormalUpdate), !a)) return this.Agc?.End(i), !1;
        return this.Agc?.End(i), a
    }
    ProcessRecord() {
        LauncherLog_1.LauncherLog.Info("res updated and update record.", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]);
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
        LauncherLog_1.LauncherLog.Info("will mount the res files.", ["forceUpdate", this.T1a], ["updateType",
            EUpdateType[this.sOc]
        ]), this.Rgc?.ShowInfo(!1, "MountPak");
        for (const s of this.Lgc)
            if (s.NeedProcessUpdate(this.T1a)) {
                var e, t, i, [a, o] = s.GetMountInfos();
                for (const r of a) UE.KuroPakMountStatic.UnmountPak(r);
                for ([e, t, i] of o) UE.KuroPakMountStatic.MountPak(e, i), Platform_1.Platform.IsCloudGame() || UE
                    .KuroPakMountStatic.AddSha1Check(e, t)
            } Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()
    }
    CalcNeedSizeInfo() {
        let e = 0n,
            t = 0n,
            i = [];
        for (const p of this.Lgc) {
            var a, o, s;
            p.NeedProcessUpdate(this.T1a) && ([a, , , o, s] = p.AnalyzeRequireFiles(), e += s, t += o, i = i.concat(
                a))
        }
        let r = e - t;
        for (const l of this.b2f) e += l.ExpectSize, r += l.GetLocalSize();
        let n = 0n;
        for (const u of i) n += u.Size;
        for (const f of this.R2f) n += f.Size;
        var h = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(),
            [, c] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(h),
            d = e - r + 10n * 1024n * 1024n;
        return LauncherLog_1.LauncherLog.Info("calc need size info.", ["path", h], ["needSize", d], ["freeSize", c],
            ["savedSize", r], ["totalNeed", e], ["totalReqFileSize", n]), [d, c, r, e, n]
    }
    Stop() {
        this.Pgc = !0, this.wgc?.CancelDownload(), this.JSr?.Cancel()
    }
    Resume() {
        this.Pgc = !1
    }
    async PromptNetwork(e) {
        if (UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell && e > 10n *
            LauncherTextLib_1.bigIntMb) {
            if (!await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "HotFixNewPatch", "HotFixCancel",
                    "HotFixUseNetworkDownload", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e)))
                return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("用户取消下载"), await this.Rgc
                    ?.WaitFrame(), !1;
            this.oyr = !0
        }
        return !0
    }
    async Bgc(e) {
        let h = 0n;
        const i = [];
        for (const r of e) {
            var t = new UrlPrefixDownload_1.RequestFileInfo,
                t = (t.FileName = r.LocalPath, t.SavePath = r.LocalPath, t.HashString = r.Hash, t.Size = r.Size, t
                    .Url = r.RemoteRoute, t.bUseDownloadCache = !0, i.push(t), t.SavePath.substring(0, t.SavePath
                        .lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(t) || UE.KuroLauncherLibrary.MakeDirectory(t), h += r.Size
        }
        const c = 0n;
        let d = 0,
            p = 0,
            l = 0n,
            u = -1,
            f = 0n;
        const _ = new Map,
            a = (e, t, i, a, o) => {
                _.set(e, o);
                let s = 0n;
                for (var [r, n] of _) s += n;
                f += i;
                var e = (new Date)
                    .getTime(),
                    o = e - p;
                (u -= o) < 0 && e !== d && (u = 500, l = 1000n * f / (BigInt(e) - BigInt(d)), f = 0n, d = e), p = e,
                    this.Rgc && (e = 100n * (o = c + s) / h, e = Number(e) / 100, this.Rgc.UpdatePatchDownProgress(!
                            1, e, t, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(l), LauncherTextLib_1
                            .LauncherTextLib.SpaceSizeFormat(o), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(
                                h)), this.Rgc.IsCompatible() && this.Rgc.UpdatePatchProgress(i, s, h, l), this.Rgc
                        ?.TryShowNoticeWindowOnce) && this.Rgc.TryShowNoticeWindowOnce(h,
                        "调用位置: DiffUpdate.ForegroundDownload")
            };
        e = new Date;
        d = e.getTime(), p = d;
        let o = !0;
        const s = new HotPatchLogReport_1.HotPatchLog;
        return s.s_step_id = "download_files_failed", await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(
        async () => {
                var e, t = await this.wgc.RequestFiles(i, !1, 3, a, !0);
                return o = t.Success, t.Success || (e = LauncherSerialize_1.LauncherJson.Stringify(t),
                    LauncherLog_1.LauncherLog.Error("下载补丁文件失败!", ["err", e]), s.s_step_result = e, this
                    .Agc?.Event(s)), {
                    Success: t.Success,
                    Others: t
                }
            }, async (e, t) => {
                if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                    Success: !(o = !1)
                };
                let i = DownloadDefine_1.EDownloadState.None,
                    a = 0;
                e && (e = e, i = e.DownloadState || i, a = e.HttpCode || a);
                e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib
                    .DownloadStateFormat(i) + `(http code: ${a})` : LauncherTextLib_1.LauncherTextLib
                    .DownloadStateFormat(i), i === DownloadDefine_1.EDownloadState.NotEnoughSpace &&
                    this.InvokeSpaceNotEnoughHandlers(0n, 0n, !1), e = await this.Rgc?.ShowDialog(!0,
                        "HotFixTipsTitle", "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry",
                        void 0, e)
                    .catch(e => {
                        LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载资源文件失败）", e)
                    });
                return e ? t() : (o = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil
                    .QuitGame("DownloadResFiles failed"), await this.Rgc?.WaitFrame(), {
                        Success: !0
                    })
            }, this.sOc !== EUpdateType.NormalUpdate), o
    }
    async Dgc(e) {
        this.wgc = void 0, this.ZSr = !1, this.eyr = !1, this.zSr = NetworkDefine_1.ENetworkType.None, this.tyr =
            e => {
                LauncherLog_1.LauncherLog.Info("原始等待(promise1)被调用！")
            }, this.iyr = e => {
                LauncherLog_1.LauncherLog.Info("监听到切换网络", ["state", NetworkDefine_1.ENetworkType[e]]), this.oyr ||
                    this.zSr === NetworkDefine_1.ENetworkType.Cell || e !== NetworkDefine_1.ENetworkType.Cell ||
                    this.ZSr || (LauncherLog_1.LauncherLog.Info("因网络切换为蜂窝数据，自动取消了下载，并弹窗提示玩家！"), this.ZSr = !0, this
                        .eyr = !1, this.JSr?.Cancel(), this.wgc?.CancelDownload(), this.Rgc?.ShowDialog(!0,
                            "HotFixTipsTitle", "HotFixNetworkChange", "HotFixQuit", "HotFixUseNetworkDownload",
                            void 0)
                        .then(e => {
                            LauncherLog_1.LauncherLog.Info("用户确认了网络切为蜂窝数据确认框", ["result", e]), this.eyr = !0,
                                this.oyr = this.oyr || e, this.tyr(e)
                        })
                        .catch(e => {
                            LauncherLog_1.LauncherLog.ErrorWithStack("ui弹窗提示网络切换出现异常", e)
                        }))
            }, this.NetworkListener.NetworkChangeDelegate.Add(this.iyr);
        var t = "hotpatch_mobile_procedure_evaluate",
            i = new HotPatchLogReport_1.HotPatchLog;
        i.s_step_id = t, this.Agc?.Start(i);
        const o = new Array;
        let n = 0n;
        for (const y of e) {
            var a = new UrlPrefixDownload_1.RequestFileInfo,
                a = (a.FileName = y.LocalPath, a.SavePath = y.LocalPath, a.Url = y.RemoteRoute, a.Size = y.Size, a
                    .HashString = y.Hash, a.bUseDownloadCache = !0, n += y.Size, o.push(a), a.SavePath.substring(0,
                        a.SavePath.lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(a) || UE.KuroLauncherLibrary.MakeDirectory(a)
        }
        let h = 0n,
            c = 0n;
        const d = new Map;
        let p = (new Date)
            .getTime(),
            l = 0,
            u = 0n,
            f = -1,
            _ = 0n;
        const s = (e, t, i, a, o) => {
            d.set(e, o), c = 0n;
            for (var [s, r] of d) c += r;
            h = c, _ += i;
            e = (new Date)
                .getTime(), o = e - l, (f -= o) < 0 && e !== p && (f = 500, u = 1000n * _ / (BigInt(e) - BigInt(
                    p)), _ = 0n, p = e), l = e, i = 100n * c / n, o = Number(i) / 100;
            this.Rgc?.UpdatePatchDownProgress(!1, o, t, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(
                    u), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib
                    .SpaceSizeFormat(n))
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("ui显示评估进度出现异常", e)
                })
        };
        let r = !1,
            w = !1,
            L = 0;
        if (this.tyr = e => {
                LauncherLog_1.LauncherLog.Info("原始等待(promise2)被调用！")
            }, i = await this.ryr(async () => {
                this.wgc = new UrlPrefixDownload_1.UrlPrefixDownload;
                var e = await this.wgc.StartEvaluatePrefix(o, !0, s);
                return r = e.Complete, L = e.FileIndex, LauncherLog_1.LauncherLog.Info("评估结束", [
                    "completeEvaluate", r
                ], ["startIndex", L], ["fileCount", o.length]), L >= o.length ? {
                    Success: w = !0,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                } : {
                    Success: e.Complete,
                    DownloadState: e.DownloadState,
                    HttpCode: e.HttpCode
                }
            }, async (e = "") => (this.wgc = void 0) !== this.Rgc && this.Rgc.ShowDialog(!0,
                "HotFixTipsTitle", "EvaluateDownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry",
                void 0, e)), this.wgc = void 0, !i) return this.NetworkListener.NetworkChangeDelegate.Remove(this
            .iyr), !1;
        e = new HotPatchLogReport_1.HotPatchLog;
        if (e.s_step_id = t, this.Agc?.End(e), w) return this.NetworkListener.NetworkChangeDelegate.Remove(this
            .iyr), !0;
        var g, t = "hotpatch_mobile_procedure_bg_download",
            e = new HotPatchLogReport_1.HotPatchLog;
        e.s_step_id = t, this.Agc?.Start(e);
        const U = UE.NewArray(UE.BuiltinString);
        for (const x of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(!0)) U.Add(x);
        const v = UE.NewArray(UE.KuroRequestDownloadInfo);
        let T = 0;
        h = 0n;
        for (const E of o) ++T < L ? h += E.Size : T === L && c - h === E.Size ? h += E.Size : ((g = new UE
                .KuroRequestDownloadInfo)
            .FileName = E.FileName, g.HashString = E.HashString, g.SavePath = E.SavePath, g.Size = E.Size, g
            .Url = E.Url, v.Add(g));
        this.JSr = void 0;
        const D = (e, t) => {
            var i, a = o[e]?.FileName;
            a && (a = cpp_1.KuroApplication.IsBuildShipping() ? o[e]?.HashString : a, i = (e = (new Date)
                    .getTime()) - l, (f -= i) < 0 && (f = 500, u = BigInt(this.JSr.GetBpsSpeed())), l = e,
                i = 100n * (c = h + t) / n, e = Number(i) / 100, this.Rgc?.UpdatePatchDownProgress(!1, e, a,
                    LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(u), LauncherTextLib_1
                    .LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(
                        n))
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("ui显示下载进度出现异常", e)
                }), this.Rgc?.TryShowNoticeWindowOnce) && this.Rgc.TryShowNoticeWindowOnce(n,
                "调用位置: DiffUpdate.UseBgDownload")
        };
        this.tyr = e => {
                LauncherLog_1.LauncherLog.Info("原始等待(promise3)被调用！")
            }, i = await this.ryr(async e => {
                this.JSr = e ? this.JSr : new UE.KuroBgPrefixDownload;
                var [e, t] = await this.nyr(this.JSr, U, v, D, e);
                return LauncherLog_1.LauncherLog.Info("后台下载结束", ["state", DownloadDefine_1.EDownloadState[
                    e]], ["httpCode", t]), {
                    Success: 7 === e,
                    DownloadState: e,
                    HttpCode: t
                }
            }, async (e = "") => void 0 !== this.Rgc && this.Rgc.ShowDialog(!0, "HotFixTipsTitle",
                "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e)), this.NetworkListener
            .NetworkChangeDelegate.Remove(this.iyr);
        e = new HotPatchLogReport_1.HotPatchLog;
        return e.s_step_id = t, this.Agc?.End(e), i
    }
    async ryr(i, s) {
        let r = !1,
            n = !1;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e = AppUtil_1.AppUtil.GetNetworkConnectionType();
            if (e === NetworkDefine_1.ENetworkType.Cell && this.zSr !== e && this.iyr(e), this.zSr = e,
                this.zSr === NetworkDefine_1.ENetworkType.Cell && !this.oyr) {
                const t = this.eyr ? this.oyr : await new Promise(e => {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(doDownload promise)..."), this
                        .tyr = e
                });
                if (!t) return r = !1, this.sOc === EUpdateType.NormalUpdate && (LauncherLog_1
                        .LauncherLog.Info("退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")),
                    await this.Rgc?.WaitFrame(), {
                        Success: !1
                    }
            }
            this.ZSr = !1;
            const t = await i(n);
            return r = t.Success, {
                Success: t.Success,
                Others: t
            }
        }, async (e, t) => {
            if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                Success: !(r = !1)
            };
            LauncherLog_1.LauncherLog.Info("下载失败，进入处理重试逻辑");
            let i = DownloadDefine_1.EDownloadState.None,
                a = 0;
            if (e && (e = e, i = e.DownloadState || i, a = e.HttpCode || a), this.ZSr || i ===
                DownloadDefine_1.EDownloadState.ChangeToCell) {
                LauncherLog_1.LauncherLog.Info("切换网络导致的下载中断", ["userAnsweredDialog", this.eyr], [
                    "allowCellDownload", this.oyr
                ], ["cancelByNetChange", this.ZSr], ["downloadState", DownloadDefine_1
                    .EDownloadState[i]
                ]);
                const o = this.eyr ? this.oyr : await new Promise(e => {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(failedToRetry promise)..."),
                        this.tyr = e
                });
                return o ? (n = !0, LauncherLog_1.LauncherLog.Info("重试下载"), t()) : (r = !1, this
                    .sOc === EUpdateType.NormalUpdate && (LauncherLog_1.LauncherLog.Info(
                        "退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")), await this.Rgc
                    ?.WaitFrame(), {
                        Success: !0
                    })
            }
            LauncherLog_1.LauncherLog.Info("非网络切换导致的下载失败");
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib
                .DownloadStateFormat(i) + `(http code: ${a})` : LauncherTextLib_1.LauncherTextLib
                .DownloadStateFormat(i);
            i === DownloadDefine_1.EDownloadState.NotEnoughSpace && this
                .InvokeSpaceNotEnoughHandlers(0n, 0n, !1);
            const o = await s(e)
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示失败异常", e)
                });
            return o ? (n = !0, t()) : (r = !1, this.sOc === EUpdateType.NormalUpdate && AppUtil_1
                .AppUtil.QuitGame("Download failed"), await this.Rgc?.WaitFrame(), {
                    Success: !0
                })
        }, this.sOc !== EUpdateType.NormalUpdate), r
    }
    async nyr(e, t, a, o, s = !1) {
        return new Promise(i => {
            e.ProgressDelegateNew.Clear(), e.AllCompleteDelegate.Clear(), e.ProgressDelegateNew.Add((e,
                t) => {
                    o(e, t)
                }), e.AllCompleteDelegate.Add((e, t) => {
                i([e, t])
            }), s ? (LauncherLog_1.LauncherLog.Info("----->> ts continue bg download."), e.Continue(this
                .oyr)) : (LauncherLog_1.LauncherLog.Info("----->> ts start bg download."), e.Start(
                ".download", t, a, 3, 3, BaseConfigController_1.BaseConfigController
                .IsUseNewHttpApi(), this.oyr))
        })
    }
    async CheckUsedPatch(e, t, i) {
        if (LauncherLog_1.LauncherLog.Info("analyze whether space  is  enough for patch download.", ["needSize", e],
                ["patchDownloadSize", t], ["allDownloadSize", i]), !this.Rgc) throw new Error("磁盘空间不足以patch！");
        let a = !1;
        if (this.Rgc.IsCompatible()) return a = await this.Rgc.ShowNotEnoughSpaceConfirmation(e), !1;
        a = await this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "ConfirmBox_362_Content",
            "ConfirmBox_362_ButtonText_0", "ConfirmBox_362_ButtonText_1", void 0, LauncherTextLib_1
            .LauncherTextLib.SpaceSizeFormat(e), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t),
            LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(i));
        e = Number(e) / LauncherTextLib_1.NUMBER_MB, t = Number(t) / LauncherTextLib_1.NUMBER_MB, i = Number(i) /
            LauncherTextLib_1.NUMBER_MB;
        return HotPatchLogReport_1.HotPatchLogReport.ReportVersionFirstDownloadType(!a, t, i, e), !a
    }
    async DoesSavedDirHaveEnoughSpace(t) {
        do {
            var i = UE.KuroLauncherLibrary.GameSavedDir(),
                a = (0, puerts_1.$ref)(0n),
                o = UE.KuroLauncherLibrary.GetTotalAndFreeSpace(i, a),
                a = (0, puerts_1.$unref)(a),
                e = t <= a,
                s = new HotPatchLogReport_1.HotPatchLog,
                r = (s.s_step_id = "check_have_enough_space", {
                    IsEnough: e,
                    Path: i,
                    NeedSize: t.toString(),
                    TotalSize: o.toString(),
                    FreeSize: a.toString()
                });
            if (s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), this.Agc?.Event(s), !e) {
                if (!this.Rgc) throw new Error(`磁盘空间不足！path:${i}, total:${o}, free:${a}, need:` + t);
                this.InvokeSpaceNotEnoughHandlers(t, a, !1);
                let e = !1;
                if (!(e = this.Rgc.IsCompatible() ? await this.Rgc.ShowNotEnoughSpaceConfirmation(t) : await this
                        .Rgc.ShowDialog(!0, "HotFixTipsTitle", "HotFixNotEnoughSpace", "HotFixCancel",
                            "HotFixContinue", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t))))
                return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame(
                        "DoesSavedDirHaveEnoughSpace failed"), await this.Rgc.WaitFrame(), !1;
                this.InvokeSpaceNotEnoughHandlers(t, a, !0)
            }
        } while (!e);
        return !0
    }
    RegisterExtraRequireFiles(e, t) {
        this.b2f = e, this.R2f = t
    }
    RemoveExtraRequireFiles(t) {
        var e = this.R2f.length;
        return this.R2f = this.R2f.filter(e => !t(e.LocalPath)), this.b2f = this.b2f.filter(e => !t(e.FilePath)),
            e - this.R2f.length
    }
    AppendResPackageInfo(e) {
        for (const t of e) this.Lgc.includes(t) || this.Lgc.push(t)
    }
    AddSpaceNotEnoughHandler(e) {
        this.WXg.push(e)
    }
    InvokeSpaceNotEnoughHandlers(e, t, i) {
        for (const a of this.WXg) a(e, t, i)
    }
}
exports.DiffUpdate = DiffUpdate;
//# sourceMappingURL=DiffUpdate.js.map
