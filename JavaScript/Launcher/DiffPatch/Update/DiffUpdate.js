"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiffUpdate = exports.EUpdateMode = exports.EUpdateType = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
DownloadDefine_1 = require("../../Download/DownloadDefine");
UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
NetworkDefine_1 = require("../../NetworkDefine");
Platform_1 = require("../../Platform/Platform");
RemoteConfig_1 = require("../../RemoteConfig");
AppUtil_1 = require("../../Update/AppUtil");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
LauncherTextLib_1 = require("../../Util/LauncherTextLib");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
RequireFileInfo_1 = require("../Data/RequireFileInfo");
ResPackageInfo_1 = require("../Data/ResPackageInfo");
TsPatchApi_1 = require("../Data/TsPatchApi");
var EUpdateType, EUpdateMode;
! function (e)
{
    e[e.NormalUpdate = 0] = "NormalUpdate";
    e[e.PreDownload = 1] = "PreDownload";
    e[e.IndependentLang = 2] = "IndependentLang"
}(EUpdateType = exports.EUpdateType || (exports.EUpdateType = {})),
function (e)
{
    e[e.None = 0] = "None";
    e[e.Diff = 1] = "Diff";
    e[e.Full = 2] = "Full";
    e[e.All = 3] = "All"
}(EUpdateMode = exports.EUpdateMode || (exports.EUpdateMode = {}));
class DiffUpdate
{
    constructor(e, t, i, a; o = !1; r = EUpdateType.NormalUpdate)
    {
        this.Lgc = e;
        this.wgc = t;
        this.Rgc = i;
        this.Agc = a;
        this.T1a = o;
        this.sOc = r;
        this.ZSr = !1;
        this.eyr = !1;
        this.zSr = NetworkDefine_1.ENetworkType.None;
        this.oyr = !1;
        this.JSr = void 0;
        this.kso = void 0;
        this.tyr = void 0;
        this.iyr = void 0;
        this.Pgc = !1;
        this.c2M = void 0;
        this.b2f = [];
        this.R2f = [];
        this.WXg = [];
        this.HadDiskChange = !1;
        this.CJM = !1
    }
    get NetworkListener()
    {
        return this.kso || (this.kso = new UE.KuroNetworkChange);
        this.kso
    }
    xgc(e, t, i)
    {
        if (void 0 !== t && 0 !== t.length)
        {
            var a;
            if (!UE.KuroLauncherLibrary.CheckFileSha1(e, t)) return UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e), (a = new UrlPrefixDownload_1.RequestFileInfo).HashString = t;
            a.Size = 0n;
            a.bUseDownloadCache = !1;
            a.Url = "" + i;
            a.SavePath = e, a;
            LauncherLog_1.LauncherLog.Info("已下载过清单文件", ["manifest", e])
        }
    }
    qkS()
    {
        var e = new Set(this.Lgc);
        for (const t of this.Lgc)
            for (const i of t.GetAllTierPackageInfos()) e.add(i);
        return [...e]
    }
    YNS(e = RemoteConfig_1.RemoteInfo.ActiveTier)
    {
        return ResPackageInfo_1.ResPackageInfo.EnumerateWithTierChild(this.Lgc, e)
    }
    async HasContentOnRemote()
    {
        LauncherLog_1.LauncherLog.Info("check has content on remote", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e, t, i, a;
        o = "diffUpdate_checkContentOnRemote";
        r = (this.Agc && ((a = new HotPatchLogReport_1.HotPatchLog).s_step_id = o; this.Agc.Start(a)), await this.Rgc?.ShowInfo(!1, "CheckResourceVersion", !0), await this.Rgc?.WaitFrame(), new Array);
        for (const s of this.qkS()) s.ResourceVersionInfo.GetManifestFileName() && (e = s.GetManifestHash(); t = s.GetManifestSavePath(); i = s.GetRemoteManifestRoute(), (t = this.xgc(t, e, i)) && r.push(t), s.MustRevertVersion()) && (e = s.GetRevertManifestHash(); i = s.GetRevertManifestPath(); t = s.GetRemoteRevertManifestRoute(); i = this.xgc(i, e, t)) && r.push(i);
        return this.Agc && ((a = new HotPatchLogReport_1.HotPatchLog).s_step_id = o; this.Agc.End(a)), r
    }
    async DownloadManifests(t)
    {
        LauncherLog_1.LauncherLog.Info("download remote manifests", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_downloadManifests";
        i = new HotPatchLogReport_1.HotPatchLog;
        a = (i.s_step_id = e, new HotPatchLogReport_1.HotPatchLog);
        if (a.s_step_id = e; this.Agc?.Start(i), t.length <= 0) return this.Agc?.End(a), !0;
        let o = !0;
        e = BigInt(10485760);
        return !!await this.DoesSavedDirHaveEnoughSpace(e) && ((i = new HotPatchLogReport_1.HotPatchLog).s_step_id = "diffUpdate_downloadManifests_spaceEnough"; this.Agc?.Event(i), await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            var e = await this.wgc.RequestFiles(t, !0, 3);
            return {
                Success: e.Success,
                Others: e
            }
        }, async (e, t) =>
        {
            let i = DownloadDefine_1.EDownloadState.None;
            a = 0;
            e && (e = e; i = e.DownloadState || i; a = e.HttpCode || a);
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${a})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "DownloadIndexFileFailed", "HotFixQuit", "HotFixRetry", void 0, e).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载Index文件失败）", e)
            }) ? t() : (o = !1; this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DownloadIndexFile failed"), await this.Rgc?.WaitFrame(),
            {
                Success: !0
            })
        }; this.sOc !== EUpdateType.NormalUpdate); this.Agc?.End(a), o)
    }
    Ugc(e)
    {
        var t;
        i = (0, puerts_1.$ref)(void 0);
        return UE.KuroStaticLibrary.LoadFileToString(i, e) ? (t = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(i), t) ? [!0, (0, puerts_1.$unref)(t).trim()] : (LauncherLog_1.LauncherLog.Warn("index文件内容无法解析", ["file", e]), [!1, ""])) : (LauncherLog_1.LauncherLog.Warn("index文件不存在", ["file", e]), [!1, ""])
    }
    async ResolveManifests()
    {
        LauncherLog_1.LauncherLog.Info("get remote manifests content", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_resolveManifests";
        t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e;
        this.Agc?.Start(t), await this.Rgc?.ShowInfo(!1, "ResolveIndexFile"), await this.Rgc?.WaitFrame();
        for (const n of this.qkS())
            if (n.NeedProcessUpdate(this.T1a) && n.ResourceVersionInfo.GetManifestFileName())
                if (n.IsAggregatedManifest())
                {
                    if (!n.GetManifestHash()) continue;
                    LauncherLog_1.LauncherLog.Info("解析聚合清单", ["manifest";
n.GetManifestSavePath()]);
                    var [i, a] = this.Ugc(n.GetManifestSavePath());
                    if (!i || !a) return !1;
                    let e = void 0;
                    if (n.MustRevertVersion())
                    {
                        var [i, o] = this.Ugc(n.GetRevertManifestPath());
                        if (!i) return !1;
                        e = o
                    }
                    ResPackageInfo_1.ResPackageInfo.BuildAggregatedItems(a, e), n.ResourceVersionInfo.UpdateVersionRecord()
                }
        else
        {
            i = !1;
            let e = "";
            if (n.GetManifestHash())
            {
                o = n.GetManifestSavePath();
                if ([i, e] = this.Ugc(o), !i) return !1
            }
            let t = void 0;
            var r, s;
            a = !1;
            if (n.MustRevertVersion())
            {
                if ([a, t] = this.Ugc(n.GetRevertManifestPath()), !a) return !1;
                if (!t || t.length <= 0) continue
            }!e || e.length <= 0 || (r = LauncherSerialize_1.LauncherJson.Parse(e); s = t && 0 < t.length ? LauncherSerialize_1.LauncherJson.Parse(t) : void 0; n.SetManifest(r, s), n.CollectAllFiles())
        }
        t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e;
        this.Agc?.End(t), !0
    }
    ForEachExpectedTargetFile(e)
    {
        for (const t of this.Lgc) t.NeedProcessUpdate(this.T1a) && t.EnumerateExpectedTargetFiles(e)
    }
    ForEachExpectedExtraTargetFile(e)
    {
        if (this.R2f && 0 < this.R2f.length)
            for (const a of this.R2f)
            {
                var t = a.LocalPath.replace(/\\/g, "/");
                i = t.lastIndexOf("/");
                e(t.substring(i + 1), a.Hash, a.Size, a.LocalPath)
            }
    }
    async AnalyzeRequireFiles(e = EUpdateMode.All; t = !1; i = !1)
    {
        LauncherLog_1.LauncherLog.Info("analyze all resource files", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var a, o;
        r = "diffUpdate_analyze_res_files";
        s = new HotPatchLogReport_1.HotPatchLog;
        s = (s.s_step_id = r; this.Agc?.Start(s), new HotPatchLogReport_1.HotPatchLog);
        s.s_step_id = r, await this.Rgc?.ShowInfo(!0, void 0), await this.Rgc?.WaitFrame();
        let n = 0n;
        h = [];
        c = [];
        for (const g of this.YNS()) g.NeedProcessUpdate(this.T1a) && ([a, , , , , o] = g.AnalyzeRequireFiles(), n += o; c = c.concat(a));
        h = h.concat(this.b2f);
        c = c.concat(this.R2f);
        var d, [r, p] = this.oeS(h);
        u = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(), [l, _] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(u);
        f = r - p + 10n * 1024n * 1024n;
        w = f < _;
        if (e === EUpdateMode.All || e === EUpdateMode.Diff)
        {
            if (w) return this.Agc?.End(s), [!0, c, f, EUpdateMode.Diff, p, r];
            if (e === EUpdateMode.Diff) return LauncherLog_1.LauncherLog.Info("only analyze resource files for diff path.");
            this.Agc?.End(s), [!1, c, f, EUpdateMode.Diff, p, r];
            LauncherLog_1.LauncherLog.Info("re analyze all resource files, because space not enough.", ["path", u], ["totalSpace", l], ["freeSpace", _], ["needSpace", f], ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
            var L = new HotPatchLogReport_1.HotPatchLog;
            L.s_step_id = "diffUpdate_reanalyze_res_files";
            L.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(
            {
                Path: u,
                TotalSpace: l,
                FreeSpace: _,
                NeedSpace: f
            });
            this.Agc?.Event(L)
        }
        if (Platform_1.Platform.IsMobilePlatform() && t && !i && e === EUpdateMode.All)
        {
            let e = 0n;
            for (const U of c) e += U.Size;
            L = n;
            if (await this.CheckUsedPatch(f, e, L)) return LauncherLog_1.LauncherLog.Info("Selected patch mode after cleaning space ");
            this.Agc?.End(s), [!0, c, f, EUpdateMode.Diff, p, r]
        }
        h.length = 0;
        c.length = 0;
        for (const v of this.YNS()) v.NeedProcessUpdate(this.T1a) && ([d] = v.AnalyzeRequireFiles(!0); c = c.concat(d));
        return h = h.concat(this.b2f);
        c = c.concat(this.R2f), [r, p] = this.oeS(h), [l, _] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(u);
        w = (f = r - p + 10n * 1024n * 1024n) < _, LauncherLog_1.LauncherLog.Info("analyze space of all resource files is not enough.", ["path", u], ["totalSpace", l], ["freeSpace", _], ["needSpace", f], ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        this.Agc?.End(s), [w, c, f, EUpdateMode.Full, p, r]
    }
    oeS(e; t = RemoteConfig_1.RemoteInfo.ActiveTier)
    {
        let i = 0n;
        a = 0n;
        o = 0n;
        r = 0n;
        s = 0n;
        for (const u of this.YNS(t))
        {
            var n, h;
            u.NeedProcessUpdate(this.T1a) && (n = u.SpaceModel, i += n.DownloadSize, a += n.SavedSize; h = r + n.PatchPeak, s < h && (s = h), r += n.PatchNetDelta, o += n.CopySize)
        }
        t = r + o;
        let c = s > t ? s : t;
        d = (c < 0n && (c = 0n), i + c);
        p = a;
        for (const l of e) d += l.ExpectSize, p += l.GetLocalSize();
        return [d, p, c]
    }
    woS(e, t)
    {
        var i = BigInt(2097152);
        let a = 0n;
        o = 0n;
        for (const n of e)
        {
            var r = new RequireFileInfo_1.DestFileInfo(n.LocalPath, n.LocalPath, n.Size, n.RemoteRoute, n.Hash).GetLocalSize();
            r = (o += r, n.Size - r);
            0n < r && (a += r)
        }
        let s = 0n;
        return t && (s = this.oeS([])[2], a += s), [(a += 10n * 1024n * 1024n) >= i ? a : i, o, s]
    }
    async DownloadFiles(e, t; i = !1)
    {
        LauncherLog_1.LauncherLog.Info("begin download files.", ["fileCount", e.length], ["bgDownload", i], ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var a, o, r;
        s = "diffUpdate_download_files";
        n = new HotPatchLogReport_1.HotPatchLog;
        n = (n.s_step_id = s; this.Agc?.Start(n), new HotPatchLogReport_1.HotPatchLog);
        return n.s_step_id = s;
        this.sOc !== EUpdateType.PreDownload && 1 < this.Lgc.length && !this.CJM && (this.CJM = this.CJM || 0 < e.length; this.CJM && ((s = new HotPatchLogReport_1.HotPatchLog).s_step_id = "kuro_hotfix_update_need_download"; s.i_need_update = 1; this.Agc?.Event(s)), LauncherLog_1.LauncherLog.Info("kuro_hotfix_update_need_download down", ["i_need_update";
this.CJM ? 1 : 0])), e.length <= 0 ? (this.Agc?.End(n), !0) : ([s, o, r] = this.woS(e, !0), LauncherLog_1.LauncherLog.Info("begin download files, space info.", ["needSpace", t], ["realtimeNeed", s], ["localSaved", o]), (a = new HotPatchLogReport_1.HotPatchLog).s_step_id = "diffUpdate_download_files_space_info"; t = {
            NeedSpace: t,
            LocalSaved: o,
            RealtimeNeed: s,
            PatchExtra: r
        }; a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t); this.Agc?.Event(a), !!await this.DoesSavedDirHaveEnoughSpace(s) && ((o = new HotPatchLogReport_1.HotPatchLog).s_step_id = "diffUpdate_download_files_spaceEnough"; this.Agc?.Event(o), await this.Rgc?.ShowInfo(!0, void 0), i ? (r = await this.Dgc(e), await this.Rgc?.WaitFrame(); this.Agc?.End(n), r) : (t = await this.Bgc(e), await this.Rgc?.WaitFrame(); this.Agc?.End(n), t)))
    }
    async ExecutePatch()
    {
        LauncherLog_1.LauncherLog.Info("begin to execute patch res.", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_bin_patch";
        t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e;
        this.Agc?.Start(t);
        let i = !0;
        a = 0n;
        o = [];
        r = !1;
        for (const f of this.YNS()) f.NeedProcessUpdate(this.T1a) && f.NeedPatch() && (r || (await this.Rgc?.ShowInfo(!0, void 0); r = !0), a += f.PatchTotalSize());
        let s = !0;
        n = 0n;
        h = 0n;
        const c = e =>
        {
            e < h && s && (n += h);
            h = e;
            var e = +Number(n + h) / Number(a);
            t = (LauncherLog_1.LauncherLog.Debug("patch 进度", ["progress", e]), "" + (100 * e).toFixed(0));
            this.Rgc?.UpdateProgress(!0, e, "BinPatchProgress", t);
            this.Rgc?.IsCompatible() && this.Rgc?.UpdatePatchProgress(0n, n + h, a, 0n)
        };
        var d = async (e, t) =>
        {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "BinPatchFailed", "HotFixQuit", "HotFixRetry", void 0, "" + TsPatchApi_1.EKuroPatchResult[e]).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（二进制Patch失败）", e)
            }) ? (s = !1, t()) : (i = !1; this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("bin patch failed"), await this.Rgc?.WaitFrame(),
            {
                Success: !0
            })
        };
        for (const w of this.YNS()) w.NeedProcessUpdate(this.T1a) && w.NeedPatch() && (s = !0, await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            var [e, t, i] = await w.ExecutePatch(c);
            return e && (o = o.concat(i)),
            {
                Success: e,
                Others: t
            }
        }, d; this.sOc !== EUpdateType.NormalUpdate));
        await this.Rgc?.WaitFrame(), 0 < o.length && LauncherLog_1.LauncherLog.Info("has miss files after patch.", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var p = [];
        let u = 0n;
        l = 0n;
        for (const L of o) l += L.GetLocalSize(), u += L.ExpectSize, p.push(L.GetRequireInfo());
        var t = u - l + 10n * 1024n * 1024n;
        _ = new HotPatchLogReport_1.HotPatchLog;
        return _.s_step_id = e;
        this.Agc?.End(_), [i, p, t]
    }
    async DownloadMissFiles(e, t, i; a = !1)
    {
        LauncherLog_1.LauncherLog.Info("will download miss files.", ["fileCount", e], ["bgDownload", a], ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var o = "diffUpdate_download_missing_files";
        r = new HotPatchLogReport_1.HotPatchLog;
        r = (r.s_step_id = o; this.Agc?.Start(r), new HotPatchLogReport_1.HotPatchLog);
        if (r.s_step_id = o; this.sOc !== EUpdateType.PreDownload && 1 < this.Lgc.length && !this.CJM && ((o = new HotPatchLogReport_1.HotPatchLog).s_step_id = "kuro_hotfix_update_need_download"; o.i_need_update = 0 < e.length ? 1 : 0; this.Agc?.Event(o); this.CJM = this.CJM || 0 < o.i_need_update, LauncherLog_1.LauncherLog.Info("kuro_hotfix_update_need_download miss", ["i_need_update", o.i_need_update])), !i) return this.Agc?.End(r), !0;
        if (e.length <= 0) return this.Agc?.End(r), !0;
        var [o, i] = this.woS(e, !1);
        s = (LauncherLog_1.LauncherLog.Info("will download miss files, space info.", ["needSpace", t], ["realtimeNeed", o], ["localSaved", i]), new HotPatchLogReport_1.HotPatchLog);
        t = (s.s_step_id = "diffUpdate_download_missing_files_space_info",
        {
            NeedSpace: t,
            LocalSaved: i,
            RealtimeNeed: o
        });
        i = (s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t); this.Agc?.Event(s), await this.DoesSavedDirHaveEnoughSpace(o));
        if (!i) return !1;
        t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = "diffUpdate_download_missing_files_spaceEnough";
        this.Agc?.Event(t), await this.Rgc?.ShowInfo(!0, void 0);
        let n = !0;
        return a ? (n = await this.Dgc(e), await this.Rgc?.WaitFrame(); this.Agc?.End(r)) : (n = await this.Bgc(e), await this.Rgc?.WaitFrame(); this.Agc?.End(r)), n
    }
    async MoveSameFiles()
    {
        LauncherLog_1.LauncherLog.Info("will move or copy files after patch.", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_move_files";
        t = new HotPatchLogReport_1.HotPatchLog;
        i = (t.s_step_id = e; this.Agc?.Start(t), new HotPatchLogReport_1.HotPatchLog);
        i.s_step_id = e;
        let a = !0;
        var o = async (e, t) =>
        {
            return await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "MoveFilesFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（移动文件失败）", e)
            }) ? t() : (a = !1; this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("move file failed"), await this.Rgc?.WaitFrame(),
            {
                Success: !0
            })
        };
        for (const r of this.YNS())
            if (r.NeedProcessUpdate(this.T1a) && (await (0, ProcedureUtil_1.whetherRepeatDoOnFailed)(() => (
                {
                    Success: a = r.MoveFiles()
                }), o; this.sOc !== EUpdateType.NormalUpdate), !a)) return this.Agc?.End(i), !1;
        return this.Agc?.End(i), a
    }
    ProcessRecord()
    {
        LauncherLog_1.LauncherLog.Info("res updated and update record.", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        var e = "diffUpdate_update_record";
        t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e;
        this.Agc?.Start(t);
        for (const i of this.YNS()) i.NeedProcessUpdate(this.T1a) && (i.UpdateRecord(), i.HadDeletion) && (this.HadDiskChange = !0);
        t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e;
        this.Agc?.End(t), !0
    }
    NeedReboot()
    {
        for (const e of this.YNS())
            if (e.NeedProcessUpdate(this.T1a) && e.NeedRebootModuleOrApp()) return !0;
        return !1
    }
    IsHotFixOrNot()
    {
        for (const e of this.YNS())
            if (e.NeedProcessUpdate(this.T1a) && e.IsHotFixOrNot()) return !0;
        return !1
    }
    MountFiles()
    {
        LauncherLog_1.LauncherLog.Info("will mount the res files.", ["forceUpdate";
this.T1a], ["updateType", EUpdateType[this.sOc]]);
        this.Rgc?.ShowInfo(!1, "MountPak");
        for (const r of this.YNS())
            if (r.NeedProcessUpdate(this.T1a))
            {
                var e, t, i, [a, o] = r.GetMountInfos();
                for (const s of a) UE.KuroPakMountStatic.UnmountPak(s);
                for ([e, t, i] of o) UE.KuroPakMountStatic.MountPak(e, i), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(e, t)
            } Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()
    }
    CalcNeedSizeInfo(e = LauncherDeviceTierLib_1.ETier.None)
    {
        let t = [];
        for (const h of this.YNS(e))
        {
            var i;
            h.NeedProcessUpdate(this.T1a) && ([i] = h.AnalyzeRequireFiles(); t = t.concat(i))
        }
        var [e, a] = this.oeS(this.b2f, e);
        let o = 0n;
        for (const c of t) o += c.Size;
        for (const d of this.R2f) o += d.Size;
        var r = ResPackageInfo_1.ResPackageInfo.GetResSaveDir(),
            [, s] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(r);
        n = e - a + 10n * 1024n * 1024n;
        return LauncherLog_1.LauncherLog.Info("calc need size info.", ["path", r], ["needSize", n], ["freeSize", s], ["savedSize", a], ["totalNeed", e], ["totalReqFileSize", o]), [n, s, a, e, o]
    }
    Stop()
    {
        this.Pgc = !0;
        this.wgc?.CancelDownload();
        this.JSr?.Cancel()
    }
    Resume()
    {
        this.Pgc = !1
    }
    async PromptNetwork(e)
    {
        if (UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell && e > 10n * LauncherTextLib_1.bigIntMb)
        {
            if (!await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "HotFixNewPatch", "HotFixCancel", "HotFixUseNetworkDownload", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e))) return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("用户取消下载"), await this.Rgc?.WaitFrame(), !1;
            this.oyr = !0
        }
        return !0
    }
    async Bgc(e)
    {
        let h = 0n;
        const i = [];
        for (const s of e)
        {
            var t = new UrlPrefixDownload_1.RequestFileInfo;
            t = (t.FileName = s.LocalPath; t.SavePath = s.LocalPath; t.HashString = s.Hash; t.Size = s.Size; t.Url = s.RemoteRoute; t.bUseDownloadCache = !0, i.push(t), t.SavePath.substring(0, t.SavePath.lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(t) || UE.KuroLauncherLibrary.MakeDirectory(t), h += s.Size
        }
        const c = 0n;
        let d = 0;
        p = 0;
        u = 0n;
        l = -1;
        _ = 0n;
        const f = new Map;
        a = (e, t, i, a, o) =>
        {
            f.set(e, o);
            let r = 0n;
            for (var [s, n] of f) r += n;
            _ += i;
            var e = (new Date).getTime();
            o = e - p;
            (l -= o) < 0 && e !== d && (l = 500; u = 1000n * _ / (BigInt(e) - BigInt(d)); _ = 0n; d = e);
            p = e;
            this.Rgc && (e = 100n * (o = c + r) / h; e = Number(e) / 100; this.Rgc.UpdatePatchDownProgress(!1, e, t, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(u), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(o), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(h)); this.Rgc.IsCompatible() && this.Rgc.UpdatePatchProgress(i, r, h, u); this.Rgc?.TryShowNoticeWindowOnce) && this.Rgc.TryShowNoticeWindowOnce(h, "调用位置: DiffUpdate.ForegroundDownload")
        };
        e = new Date;
        d = e.getTime();
        p = d;
        let o = !0;
        const r = new HotPatchLogReport_1.HotPatchLog;
        return r.s_step_id = "download_files_failed", await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            var e;
            t = await this.wgc.RequestFiles(i, !1, 3, a, !0);
            return o = t.Success, t.Success || (e = LauncherSerialize_1.LauncherJson.Stringify(t), LauncherLog_1.LauncherLog.Error("下载补丁文件失败!", ["err", e]); r.s_step_result = e; this.Agc?.Event(r)),
            {
                Success: t.Success,
                Others: t
            }
        }, async (e, t) =>
        {
            if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                Success: !(o = !1)
            };
            let i = DownloadDefine_1.EDownloadState.None;
            a = 0;
            e && (e = e; i = e.DownloadState || i; a = e.HttpCode || a);
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${a})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            i === DownloadDefine_1.EDownloadState.NotEnoughSpace && this.InvokeSpaceNotEnoughHandlers(0n, 0n, !1);
            e = await this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（下载资源文件失败）", e)
            });
            return e ? t() : (o = !1; this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DownloadResFiles failed"), await this.Rgc?.WaitFrame(),
            {
                Success: !0
            })
        }; this.sOc !== EUpdateType.NormalUpdate), o
    }
    async Dgc(e)
    {
        const i = {};
        this.c2M = i;
        this.wgc = void 0;
        this.ZSr = !1;
        this.eyr = !1;
        this.zSr = NetworkDefine_1.ENetworkType.None;
        this.tyr = e =>
        {
            LauncherLog_1.LauncherLog.Info("原始等待(promise1)被调用！")
        };
        this.iyr = e =>
        {
            LauncherLog_1.LauncherLog.Info("监听到切换网络", ["state", NetworkDefine_1.ENetworkType[e]]);
            this.oyr || this.zSr === NetworkDefine_1.ENetworkType.Cell || e !== NetworkDefine_1.ENetworkType.Cell || this.ZSr || (LauncherLog_1.LauncherLog.Info("因网络切换为蜂窝数据，自动取消了下载，并弹窗提示玩家！"); this.ZSr = !0; this.eyr = !1; this.JSr?.Cancel(); this.wgc?.CancelDownload(); this.Rgc?.ShowDialog(!0, "HotFixTipsTitle", "HotFixNetworkChange", "HotFixQuit", "HotFixUseNetworkDownload", void 0).then(e =>
            {
                LauncherLog_1.LauncherLog.Info("用户确认了网络切为蜂窝数据确认框", ["result", e]);
                this.eyr = !0;
                this.oyr = this.oyr || e;
                this.tyr(e)
            }).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("ui弹窗提示网络切换出现异常", e)
            }))
        };
        this.NetworkListener.NetworkChangeDelegate.Add(this.iyr);
        var t = "hotpatch_mobile_procedure_evaluate";
        a = new HotPatchLogReport_1.HotPatchLog;
        a.s_step_id = t;
        this.Agc?.Start(a);
        const o = new Array;
        let n = 0n;
        for (const H of e)
        {
            var r = new UrlPrefixDownload_1.RequestFileInfo;
            r = (r.FileName = H.LocalPath; r.SavePath = H.LocalPath; r.Url = H.RemoteRoute; r.Size = H.Size; r.HashString = H.Hash; r.bUseDownloadCache = !0, n += H.Size, o.push(r), r.SavePath.substring(0, r.SavePath.lastIndexOf("/")));
            UE.BlueprintPathsLibrary.DirectoryExists(r) || UE.KuroLauncherLibrary.MakeDirectory(r)
        }
        let h = 0n;
        c = 0n;
        const d = new Map;
        let p = (new Date).getTime();
        u = 0;
        l = 0n;
        _ = -1;
        f = 0n;
        const w = (new Date).getTime();
        let L = 0;
        const g = new HotPatchLogReport_1.HotPatchLog;
        s = (g.s_step_id = "download_progress_quarter"; g.i_download_type = ResourceUpdateManager_1.ResourceDiffUpdaterManager.ResUpdateState, (t, e, i, a, o) =>
        {
            d.set(t, o);
            c = 0n;
            for (var [r, s] of d) c += s;
            h = c, f += i;
            t = (new Date).getTime();
            o = t - u, (_ -= o) < 0 && t !== p && (_ = 500; l = 1000n * f / (BigInt(t) - BigInt(p)); f = 0n; p = t);
            u = t;
            i = 100n * c / n;
            o = Number(i) / 100;
            if (this.Rgc?.UpdatePatchDownProgress(!1, o, e, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(l), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(n)).catch(e =>
                {
                    LauncherLog_1.LauncherLog.ErrorWithStack("ui显示评估进度出现异常", e)
                }); this.Rgc)
            {
                let e = !1;
                1 <= o && L < 4 ? (e = !0; L = 4; g.i_type = 100) : .75 <= o && L < 3 ? (e = !0; L = 3; g.i_type = 75) : .5 <= o && L < 2 ? (e = !0; L = 2; g.i_type = 50) : .25 <= o && L < 1 && (e = !0; L = 1; g.i_type = 25), e && (g.i_download_time = Math.round((t - w) / 1e3); g.i_avg_speed = g.i_download_time <= 0 ? 0 : Math.floor(Number(c / (1024n * BigInt(g.i_download_time)))); g.i_resource_size = Math.floor(Number(c / (1024n * 1024n))); this.Agc?.Event(g))
            }
        });
        let U = !1;
        v = !1;
        T = 0;
        D = !1;
        if (this.tyr = e =>
            {
                LauncherLog_1.LauncherLog.Info("原始等待(promise2)被调用！")
            }; a = await this.ryr(async () =>
            {
                this.wgc = new UrlPrefixDownload_1.UrlPrefixDownload;
                var e = await this.wgc.StartEvaluatePrefix(o, !0, s);
                return U = e.Complete;
                T = e.FileIndex;
                D = e.Skipped ?? !1, LauncherLog_1.LauncherLog.Info("评估结束", ["completeEvaluate", U], ["startIndex", T], ["fileCount", o.length]), T >= o.length ?
                {
                    Success: v = !0,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                } :
                {
                    Success: e.Complete,
                    DownloadState: e.DownloadState,
                    HttpCode: e.HttpCode
                }
            }, async (e = "") => (this.wgc = void 0) !== this.Rgc && (this.sOc === EUpdateType.PreDownload ? this.Rgc.ShowDialog(!1, "HotFixTipsTitle", "EvaluateDownloadResourcePatchFailed", void 0, void 0, "ConfirmText", e) : this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "EvaluateDownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e))); this.wgc = void 0, !a) return this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr), !1;
        e = new HotPatchLogReport_1.HotPatchLog;
        if (e.s_step_id = t; this.Agc?.End(e), v) return L < 4 && (t = (new Date).getTime(); L = 4; g.i_type = 100; g.i_download_time = Math.round((t - w) / 1e3); g.i_avg_speed = g.i_download_time <= 0 ? 0 : Math.floor(Number(n / (1024n * BigInt(g.i_download_time)))); g.i_resource_size = Math.floor(Number(n / (1024n * 1024n))); this.Agc?.Event(g));
        this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr), !0;
        var x;
        e = "hotpatch_mobile_procedure_bg_download";
        t = new HotPatchLogReport_1.HotPatchLog;
        t.s_step_id = e;
        this.Agc?.Start(t);
        const y = UE.NewArray(UE.BuiltinString);
        for (const m of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(!D)) y.Add(m);
        const E = UE.NewArray(UE.KuroRequestDownloadInfo);
        let P = 0;
        h = 0n;
        for (const S of o) ++P < T ? h += S.Size : P === T && c - h === S.Size ? h += S.Size : ((x = new UE.KuroRequestDownloadInfo).FileName = S.FileName; x.HashString = S.HashString; x.SavePath = S.SavePath; x.Size = S.Size; x.Url = S.Url, E.Add(x));
        this.JSr = void 0;
        const R = (t, i) =>
        {
            if (e = o[t]?.FileName)
            {
                var e = cpp_1.KuroApplication.IsBuildShipping() ? o[t]?.HashString : e;
                t = (new Date).getTime();
                a = t - u;
                a = ((_ -= a) < 0 && (_ = 500; l = BigInt(this.JSr.GetBpsSpeed())); u = t, 100n * (c = h + i) / n);
                i = Number(a) / 100;
                if (this.Rgc?.UpdatePatchDownProgress(!1, i, e, LauncherTextLib_1.LauncherTextLib.DownloadSpeedFormat(l), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(c), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(n)).catch(e =>
                    {
                        LauncherLog_1.LauncherLog.ErrorWithStack("ui显示下载进度出现异常", e)
                    }); this.Rgc?.TryShowNoticeWindowOnce && this.Rgc.TryShowNoticeWindowOnce(n, "调用位置: DiffUpdate.UseBgDownload"); this.Rgc)
                {
                    let e = !1;
                    1 <= i && L < 4 ? (e = !0; L = 4; g.i_type = 100) : .75 <= i && L < 3 ? (e = !0; L = 3; g.i_type = 75) : .5 <= i && L < 2 ? (e = !0; L = 2; g.i_type = 50) : .25 <= i && L < 1 && (e = !0; L = 1; g.i_type = 25), e && (g.i_download_time = Math.round((t - w) / 1e3); g.i_avg_speed = g.i_download_time <= 0 ? 0 : Math.floor(Number(c / (1024n * BigInt(g.i_download_time)))); g.i_resource_size = Math.floor(Number(c / (1024n * 1024n))); this.Agc?.Event(g))
                }
            }
        };
        this.tyr = e =>
        {
            LauncherLog_1.LauncherLog.Info("原始等待(promise3)被调用！")
        }, (a = await this.ryr(async e =>
        {
            if (this.c2M !== i) return LauncherLog_1.LauncherLog.Warn("后台下载已被新流程接管，本流程放弃启动/重试", ["retry", e], ["updateType", EUpdateType[this.sOc]]),
            {
                Success: !1,
                DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                HttpCode: 0
            };
            !e && this.JSr && (LauncherLog_1.LauncherLog.Info("退役上一个后台下载器实例"); this.JSr.Cancel());
            this.JSr = e ? this.JSr : new UE.KuroBgPrefixDownload;
            var [e, t] = await this.nyr(this.JSr, y, E, R, e);
            return LauncherLog_1.LauncherLog.Info("后台下载结束", ["state", DownloadDefine_1.EDownloadState[e]], ["httpCode", t]),
            {
                Success: 7 === e,
                DownloadState: e,
                HttpCode: t
            }
        }, async (e = "") => void 0 !== this.Rgc && (this.sOc === EUpdateType.PreDownload ? this.Rgc.ShowDialog(!1, "HotFixTipsTitle", "DownloadResourcePatchFailed", void 0, void 0, "ConfirmText", e) : this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "DownloadResourcePatchFailed", "HotFixQuit", "HotFixRetry", void 0, e)))) && L < 4 && (t = (new Date).getTime(); L = 4; g.i_type = 100; g.i_download_time = Math.round((t - w) / 1e3); g.i_avg_speed = g.i_download_time <= 0 ? 0 : Math.floor(Number(n / (1024n * BigInt(g.i_download_time)))); g.i_resource_size = Math.floor(Number(n / (1024n * 1024n))); this.Agc?.Event(g));
        this.NetworkListener.NetworkChangeDelegate.Remove(this.iyr);
        t = new HotPatchLogReport_1.HotPatchLog;
        return t.s_step_id = e;
        this.Agc?.End(t), a
    }
    async ryr(i, r)
    {
        let s = !1;
        n = !1;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            var e = AppUtil_1.AppUtil.GetNetworkConnectionType();
            if (e === NetworkDefine_1.ENetworkType.Cell && this.zSr !== e && this.iyr(e); this.zSr = e; this.zSr === NetworkDefine_1.ENetworkType.Cell && !this.oyr)
            {
                const t = this.eyr ? this.oyr : await new Promise(e =>
                {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(doDownload promise)...");
                    this.tyr = e
                });
                if (!t) return s = !1;
                this.sOc === EUpdateType.NormalUpdate && (LauncherLog_1.LauncherLog.Info("退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")), await this.Rgc?.WaitFrame(),
                {
                    Success: !1
                }
            }
            this.ZSr = !1;
            const t = await i(n);
            return s = t.Success,
            {
                Success: t.Success,
                Others: t
            }
        }, async (e, t) =>
        {
            if (this.sOc !== EUpdateType.NormalUpdate && this.Pgc) return {
                Success: !(s = !1)
            };
            LauncherLog_1.LauncherLog.Info("下载失败，进入处理重试逻辑");
            let i = DownloadDefine_1.EDownloadState.None;
            a = 0;
            if (e && (e = e; i = e.DownloadState || i; a = e.HttpCode || a); this.ZSr || i === DownloadDefine_1.EDownloadState.ChangeToCell)
            {
                LauncherLog_1.LauncherLog.Info("切换网络导致的下载中断", ["userAnsweredDialog";
this.eyr], ["allowCellDownload";
this.oyr], ["cancelByNetChange";
this.ZSr], ["downloadState", DownloadDefine_1.EDownloadState[i]]);
                const o = this.eyr ? this.oyr : await new Promise(e =>
                {
                    LauncherLog_1.LauncherLog.Info("等待用户做出选择(failedToRetry promise)...");
                    this.tyr = e
                });
                return o ? (n = !0, LauncherLog_1.LauncherLog.Info("重试下载"), t()) : (s = !1; this.sOc === EUpdateType.NormalUpdate && (LauncherLog_1.LauncherLog.Info("退出应用"), AppUtil_1.AppUtil.QuitGame("Download failed")), await this.Rgc?.WaitFrame(),
                {
                    Success: !0
                })
            }
            LauncherLog_1.LauncherLog.Info("非网络切换导致的下载失败");
            e = i === DownloadDefine_1.EDownloadState.HttpError ? LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i) + `(http code: ${a})` : LauncherTextLib_1.LauncherTextLib.DownloadStateFormat(i);
            i === DownloadDefine_1.EDownloadState.NotEnoughSpace && this.InvokeSpaceNotEnoughHandlers(0n, 0n, !1);
            const o = await r(e).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示失败异常", e)
            });
            if (this.sOc === EUpdateType.PreDownload) LauncherLog_1.LauncherLog.Info("预下载弹窗玩家点击后直接结束，是否继续交由玩家点击预下载UI");
            s = !1;
            else
            {
                if (o) return n = !0, t();
                s = !1;
                this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("Download failed")
            }
            return await this.Rgc?.WaitFrame(),
            {
                Success: !0
            }
        }; this.sOc !== EUpdateType.NormalUpdate), s
    }
    async nyr(e, t, a, o; r = !1)
    {
        return new Promise(i =>
        {
            e.ProgressDelegateNew.Clear(), e.AllCompleteDelegate.Clear(), e.ProgressDelegateNew.Add((e, t) =>
            {
                o(e, t)
            }), e.AllCompleteDelegate.Add((e, t) =>
            {
                i([e, t])
            }), r ? (LauncherLog_1.LauncherLog.Info("-----\x3e> ts continue bg download."), e.Continue(this.oyr)) : (LauncherLog_1.LauncherLog.Info("-----\x3e> ts start bg download."), e.Start(".download", t, a, 3, 3, BaseConfigController_1.BaseConfigController.IsUseNewHttpApi(); this.oyr))
        })
    }
    async CheckUsedPatch(e, t, i)
    {
        if (LauncherLog_1.LauncherLog.Info("analyze whether space  is  enough for patch download.", ["needSize", e], ["patchDownloadSize", t], ["allDownloadSize", i]), !this.Rgc) throw new Error("磁盘空间不足以patch！");
        let a = !1;
        if (this.Rgc.IsCompatible()) return a = await this.Rgc.ShowNotEnoughSpaceConfirmation(e), !1;
        a = await this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "ConfirmBox_362_Content", "ConfirmBox_362_ButtonText_0", "ConfirmBox_362_ButtonText_1", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t), LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(i));
        e = Number(e) / LauncherTextLib_1.NUMBER_MB;
        t = Number(t) / LauncherTextLib_1.NUMBER_MB;
        i = Number(i) / LauncherTextLib_1.NUMBER_MB;
        return HotPatchLogReport_1.HotPatchLogReport.ReportVersionFirstDownloadType(!a, t, i, e), !a
    }
    async DoesSavedDirHaveEnoughSpace(t)
    {
        do {
            var i = UE.KuroLauncherLibrary.GameSavedDir();
            a = (0, puerts_1.$ref)(0n);
            o = UE.KuroLauncherLibrary.GetTotalAndFreeSpace(i, a);
            a = (0, puerts_1.$unref)(a);
            e = t <= a;
            r = new HotPatchLogReport_1.HotPatchLog;
            s = (r.s_step_id = "check_have_enough_space",
            {
                IsEnough: e,
                Path: i,
                NeedSize: t.toString(),
                TotalSize: o.toString(),
                FreeSize: a.toString()
            });
            if (r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s); this.Agc?.Event(r), !e)
            {
                if (!this.Rgc) throw new Error(`磁盘空间不足！path:${i}, total:${o}, free:${a}, need:` + t);
                this.InvokeSpaceNotEnoughHandlers(t, a, !1);
                let e = !1;
                if (!(e = this.Rgc.IsCompatible() ? await this.Rgc.ShowNotEnoughSpaceConfirmation(t) : await this.Rgc.ShowDialog(!0, "HotFixTipsTitle", "HotFixNotEnoughSpace", "HotFixCancel", "HotFixContinue", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t)))) return this.sOc === EUpdateType.NormalUpdate && AppUtil_1.AppUtil.QuitGame("DoesSavedDirHaveEnoughSpace failed"), await this.Rgc.WaitFrame(), !1;
                this.InvokeSpaceNotEnoughHandlers(t, a, !0)
            }
        } while (!e);
        return !0
    }
    RegisterExtraRequireFiles(e, t)
    {
        this.b2f = e;
        this.R2f = t
    }
    RemoveExtraRequireFiles(t)
    {
        var e = this.R2f.length;
        return this.R2f = this.R2f.filter(e => !t(e.LocalPath));
        this.b2f = this.b2f.filter(e => !t(e.FilePath)), e - this.R2f.length
    }
    AppendResPackageInfo(e)
    {
        for (const t of e) this.Lgc.includes(t) || this.Lgc.push(t)
    }
    AddSpaceNotEnoughHandler(e)
    {
        this.WXg.push(e)
    }
    InvokeSpaceNotEnoughHandlers(e, t, i)
    {
        for (const a of this.WXg) a(e, t, i)
    }
}
exports.DiffUpdate = DiffUpdate;
//# sourceMappingURL=DiffUpdate.js.map
