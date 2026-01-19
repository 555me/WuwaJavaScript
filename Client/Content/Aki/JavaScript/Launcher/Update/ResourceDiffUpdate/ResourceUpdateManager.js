"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResourceDiffUpdaterManager = void 0;
const UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    BaseDefine_1 = require("../../BaseConfig/BaseDefine"),
    LauncherTable_1 = require("../../Define/SimpleTabel/LauncherTable"),
    ResPackageInfo_1 = require("../../DiffPatch/Data/ResPackageInfo"),
    DiffUpdate_1 = require("../../DiffPatch/Update/DiffUpdate"),
    UpdateEvent_1 = require("../../DiffPatch/Update/UpdateEvent"),
    VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate"),
    UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    Platform_1 = require("../../Platform/Platform"),
    HotFixManager_1 = require("../../Ui/HotFix/HotFixManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherStorageLib_1 = require("../../Util/LauncherStorageLib"),
    DownLoadSubPackageTable_1 = require("./Config/DownLoadSubPackageTable"),
    MapBlockInfoTable_1 = require("./Config/MapBlockInfoTable"),
    QuestRefMapBlockTable_1 = require("./Config/QuestRefMapBlockTable"),
    QuestRefVideoConfigTable_1 = require("./Config/QuestRefVideoConfigTable"),
    RecommendPackTable_1 = require("./Config/RecommendPackTable"),
    ResourceDiffUpdater_1 = require("./Updater/ResourceDiffUpdater"),
    OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX = "OptionalResourceDownloadGrayBox",
    MB_SIZE = 1048576n;
class ResourceDiffUpdaterManager {
    static Init() {
        for (const a of this.PPf.GetAll()) {
            var e = Number(a.PakName.split("_")[0]);
            a.PakName.endsWith("2") ? (this.APf.has(a.QuestId) || this.APf.set(a.QuestId, []), this.APf.get(a.QuestId).push(e)) : 1 === a.GirlOrBoy ? (this.DPf.has(a.QuestId) || this.DPf.set(a.QuestId, []), this.DPf.get(a.QuestId).push(e)) : 0 === a.GirlOrBoy && (this.UPf.has(a.QuestId) || this.UPf.set(a.QuestId, []), this.UPf.get(a.QuestId).push(e))
        }
        this._Kf(HotFixManager_1.HotFixManager.LoginData?.Uid)
    }
    static _Kf(e) {
        if (this.ino.clear(), void 0 === e) LauncherLog_1.LauncherLog.Warn("Optional package 用户SDK Uid未定义, 无法初始化已完成任务列表");
        else {
            var a = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            if (a?.has(e)) {
                for (const t of a.get(e)) this.ino.add(t);
                LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表: " + [...this.ino])
            }
        }
    }
    static async CheckOptionalPacks(e, a) {
        this.TraceId = Math.floor(1e6 * Math.random());
        var r = new Date,
            i = (this.StartTime = r.getTime(), LauncherStorageLib_1.LauncherStorageLib.DeleteGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList), Array.from(ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values())),
            r = await this.AnalysisOptionPackManifests(i);
        if (this.IsGrayBoxHit() && void 0 !== HotFixManager_1.HotFixManager.LaunchSubPackageHttpData)
            if (this.tZ || (this.Init(), this.tZ = !0), r) {
                var n = [],
                    s = [];
                let t = 0n,
                    o = 0n;
                var c, f, [r, u] = this.CheckCoreBlockAndVideo(),
                    _ = (LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList, u), new Set);
                for (const v of r) {
                    var h = this.xPf.GetById(v);
                    h ? _.add(h.PackName) : LauncherLog_1.LauncherLog.Warn("Optional package 地块ID不存在: " + v)
                }
                for ([c, f] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo) {
                    var [g, p] = f.AnalyzeRequireFiles();
                    let e = 0n,
                        a = 0n;
                    for (const B of g) e += B.Size;
                    for (const P of p) a += P.Size;
                    (_.has(c) ? (o += a, n) : s).push(f), t += a, LauncherLog_1.LauncherLog.Info("Optional package.", ["地块资源包:", c], ["needSize:", Number(a / MB_SIZE) + " MB"], ["needSpace:", Number(e / MB_SIZE) + " MB"], ["space.count", g.length], ["requires.count", p.length])
                }
                const [R, w, U, S, b, k] = await this.CheckOldMp4Packs(u);
                LauncherLog_1.LauncherLog.Info(`Optional package 视频资源大小: Max: ${Number(b/MB_SIZE)} MB, Min: ${Number(k/MB_SIZE)} MB`), t += b, o += k;
                var [, , , , r] = e.CalcNeedSizeInfo(), u = (t += r, o += r, this.SetResSize(1, t), this.SetResSize(2, o), Number(t / MB_SIZE)), r = Number(o / MB_SIZE), l = (LauncherLog_1.LauncherLog.Info(`Optional package 全量包大小: ${u.toFixed(2)} MB, 精简包大小: ${r.toFixed(2)} MB`), LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference1", 2048)), L = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference2", 2048);
                switch (r < l ? (this.ResUpdateState = 2, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载精简包, 精简包大小小于阈值: ${l} MB`)) : u - r < L ? (this.ResUpdateState = 1, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载全量包, 全量包与精简包大小差值小于阈值: ${L} MB`)) : (HotFixManager_1.HotFixManager.DownLoadViewChosePromise = new Promise(e => {
                        HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack = e
                    }), a.SetDownLoadActive(!0), await HotFixManager_1.HotFixManager.DownLoadViewChosePromise, this.ResUpdateState = HotFixManager_1.HotFixManager.ResDownLoadType), this.ResUpdateState) {
                    case 1:
                        e.AppendResPackageInfo(i), e.RegisterExtraRequireFiles(R, w);
                        break;
                    case 2:
                        e.AppendResPackageInfo(n), LauncherLog_1.LauncherLog.Info("Optional package download min, Mounting complete download packs.");
                        for (const m of s)
                            if (m.IsCompleteDownload()) {
                                var [d, M, D] = m.GetMountInfos();
                                for (const O of d) UE.KuroPakMountStatic.UnmountPak(O);
                                for (const x of M) UE.KuroPakMountStatic.MountPak(x[0], D), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(x[0], x[1])
                            } e.RegisterExtraRequireFiles(U, S);
                        break;
                    default:
                        LauncherLog_1.LauncherLog.Error("Optional package 未知下载选项: " + this.ResUpdateState)
                }
            } else {
                LauncherLog_1.LauncherLog.Warn("Optional package 资源包清单解析失败, 跳过可选包下载"), this.ResUpdateState = 1, e.AppendResPackageInfo(i);
                const [R, w] = await this.CheckOldMp4Packs(new Set, !0);
                void e.RegisterExtraRequireFiles(R, w)
            }
        else {
            this.ResUpdateState = 1, e.AppendResPackageInfo(i);
            const [R, w] = await this.CheckOldMp4Packs(new Set, !0);
            void e.RegisterExtraRequireFiles(R, w)
        }
    }
    static async CheckOldMp4Packs(a, t = !1) {
        var e = 0n;
        let o = 0n;
        if (!VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()) return [
            [],
            [],
            [],
            [], e, o
        ];
        const [r, i, n] = await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests();
        if (t) return [r, i, [],
            [], n, n
        ];
        let s = [],
            c = [];
        t = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1;
        if (0 < a.size) {
            let e = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...a]);
            1 === t ? e = e.filter(e => !e.endsWith("_0")) : 0 === t && (e = e.filter(e => !e.endsWith("_1")));
            const [f, n, u, _] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(e);
            o += n - u, s = _, c = f
        }
        return e += n, [r, i, s, c, e, o]
    }
    static async AnalysisOptionPackManifests(e) {
        if (0 === e.length) return LauncherLog_1.LauncherLog.Info("No optional package to analysis manifests."), !0;
        var a = new UrlPrefixDownload_1.UrlPrefixDownload,
            t = new ResourceDiffUpdater_1.ResourceUpdateViewAgent,
            o = new ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent,
            t = (o.InitEvent(t), "OptionalResourceUpdater"),
            r = new UpdateEvent_1.UpdateReportEvent(t),
            e = new DiffUpdate_1.DiffUpdate(e, a, o, r, !0, DiffUpdate_1.EUpdateType.IndependentLang);
        let i = !0;
        try {
            var n = await e.HasContentOnRemote();
            (i = await e.DownloadManifests(n)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", t]), (i = await e.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", t])
        } catch (e) {
            i = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis manifests exception.", e, ["Updater", t]) : LauncherLog_1.LauncherLog.Error("analysis manifests exception.", ["error", e])
        }
        return i
    }
    static IsGrayBoxHit() {
        if (UE.KuroLauncherLibrary.NeedHotPatch()) {
            var e = UE.KuroLauncherLibrary.IsEnableOptionalPackage();
            if (LauncherLog_1.LauncherLog.Info(`PlatformType : ${Platform_1.Platform.Type}, EnableOptionalPackage: ` + e), e) return UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK ? BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX, UE.KuroSDKManager.GetBasicInfo().DeviceId) : (LauncherLog_1.LauncherLog.Info("Optional package 灰度检查: SDK未启用, 灰度命中"), !0);
            LauncherLog_1.LauncherLog.Info("Optional package not enabled, skipping gray box check")
        } else LauncherLog_1.LauncherLog.Info("Hot patch not needed, skipping optional package gray box check");
        return !1
    }
    static CheckCoreBlockAndVideo() {
        var e = new Set,
            a = new Set,
            [t, o] = this.BPf();
        for (const r of t) e.add(r);
        for (const i of o) a.add(i);
        var [t, o] = this.kPf();
        for (const n of t) e.add(n);
        for (const s of o) a.add(s);
        var [t, o] = this.qPf();
        for (const c of t) e.add(c);
        for (const f of o) a.add(f);
        return LauncherLog_1.LauncherLog.Info(`最终核心包地块列表: ${[...e]}, Video列表: ` + [...a]), [e, a]
    }
    static SetResSize(e, a) {
        this.OPf.set(e, a)
    }
    static GetResSize(e) {
        return this.OPf.get(e) ?? 0n
    }
    static GetSpendTime() {
        return .001 * ((new Date).getTime() - this.StartTime)
    }
    static ReportInitialResDownloadState(e) {
        var a = this.ResUpdateState,
            t = this.GetSpendTime(),
            e = e ? 1 : 0,
            o = HotFixManager_1.HotFixManager.LoginData?.Uid ?? "";
        HotPatchLogReport_1.HotPatchLogReport.ReportInitialResDownloadState(a, t, e, o, "" + this.TraceId)
    }
    static ReportResDownloadDeviceStorageState(e) {
        var [e, a] = e.CalcNeedSizeInfo(), t = this.ResUpdateState, o = a < e, e = Number(e / MB_SIZE), a = Number(a / MB_SIZE), r = HotFixManager_1.HotFixManager.LoginData?.Uid ?? "";
        HotPatchLogReport_1.HotPatchLogReport.ReportResDownloadDeviceStorageState(t, o, e, a, r, "" + this.TraceId)
    }
    static BPf() {
        var e = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Positions ?? [],
            a = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.NeedConfirmQuestIdSet ?? [],
            t = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1,
            o = new Set,
            r = new Set;
        for (const u of e) {
            var i = this.GPf(u.instanceId, new LauncherTable_1.Vector2D(u.x, u.y)); - 1 !== i && (o.add(i), LauncherLog_1.LauncherLog.Info(`登陆位置 ${u.x},${u.y} 依赖地块: ` + i))
        }
        for (const _ of HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.CurrentBlockIdSet ?? []) o.add(_), LauncherLog_1.LauncherLog.Info("登陆依赖地块: " + _);
        for (const h of a) {
            var n = this.FPf.GetById(h)?.MapBlockId;
            if (void 0 !== n) {
                for (const g of n) o.add(g);
                LauncherLog_1.LauncherLog.Info(`任务 ${h} 依赖地块: ` + n)
            }
            n = this.NPf(h, t);
            if (0 < n.size) {
                for (const p of n) r.add(p);
                LauncherLog_1.LauncherLog.Info(`任务 ${h} 依赖视频: ` + [...n])
            }
        }
        var s = new Set,
            e = this.VPf.GetAll(),
            c = new Map;
        for (const l of e)
            for (const L of l.Area) c.set(L, l);
        for (const d of o) {
            var f = c.get(d);
            if (f) {
                for (const M of f.Area) s.add(M);
                LauncherLog_1.LauncherLog.Info(`地块 ${d} 属于地块组 ` + f.Area)
            } else s.add(d)
        }
        return LauncherLog_1.LauncherLog.Info(`依据登陆数据进核心包地块: ${[...s]}, Video: ` + [...r]), [s, r]
    }
    static NPf(e, a) {
        var t = new Set;
        if (this.APf.has(e))
            for (const o of this.APf.get(e)) t.add(o);
        if ((1 === a || -1 === a) && this.DPf.has(e))
            for (const r of this.DPf.get(e)) t.add(r);
        if ((0 === a || -1 === a) && this.UPf.has(e))
            for (const i of this.UPf.get(e)) t.add(i);
        return t
    }
    static kPf() {
        var e = new Set,
            a = new Set;
        for (const t of this.VPf.GetAll())
            if (t.BelongKey) {
                LauncherLog_1.LauncherLog.Info("下载条目配置强制进核心包地块: " + t.Area);
                for (const o of t.Area) e.add(o)
            } return [e, a]
    }
    static qPf() {
        var e = new Set,
            a = new Set,
            t = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1;
        const o = new Set;
        for (const n of HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.FinishQuestIdSet ?? []) o.add(n);
        for (const s of this.HPf.GetAll()) {
            var r = s.FinishQuest.every(e => o.has(e));
            if (r)
                if (s.UnfinishQuest.every(e => !o.has(e))) {
                    LauncherLog_1.LauncherLog.Info(`关键任务完成度进核心包: 完成任务: ${s.FinishQuest}, 未完成任务: ${s.UnfinishQuest}.`);
                    for (const c of s.VideoQuestId)
                        if (!this.ino.has(c))
                            for (const f of this.NPf(c, t)) a.add(f);
                    for (const u of s.Source) {
                        var i = this.VPf.GetById(u);
                        if (i)
                            for (const _ of i.Area) e.add(_);
                        else LauncherLog_1.LauncherLog.Warn("关键任务完成度配置中资源包ID不存在: " + u)
                    }
                }
        }
        return LauncherLog_1.LauncherLog.Info(`依据关键任务完成度进核心包地块: ${[...e]}, Video: ` + [...a]), [e, a]
    }
    static GPf(a, t) {
        var e = this.xPf.GetAll().filter(e => e.MapId === a);
        if (0 === e.length) return LauncherLog_1.LauncherLog.Warn("No map block info found for MapId: " + a), -1;
        let o = -1;
        for (const s of e) {
            var r = s.RegionBoxes;
            if (0 === r.length) o = s.BlockId;
            else
                for (let e = 0; e < r.length; e += 2) {
                    var i = r[e],
                        n = r[e + 1];
                    if (t.X >= i.X && t.X <= n.X && t.Y >= i.Y && t.Y <= n.Y) return s.BlockId
                }
        }
        return o
    }
}(exports.ResourceDiffUpdaterManager = ResourceDiffUpdaterManager).xPf = new MapBlockInfoTable_1.MapBlockInfoTable, ResourceDiffUpdaterManager.PPf = new QuestRefVideoConfigTable_1.QuestRefVideoConfigTable, ResourceDiffUpdaterManager.HPf = new RecommendPackTable_1.RecommendPackTable, ResourceDiffUpdaterManager.FPf = new QuestRefMapBlockTable_1.QuestRefMapBlockTable, ResourceDiffUpdaterManager.VPf = new DownLoadSubPackageTable_1.DownLoadSubPackageTable, ResourceDiffUpdaterManager.tZ = !1, ResourceDiffUpdaterManager.DPf = new Map, ResourceDiffUpdaterManager.UPf = new Map, ResourceDiffUpdaterManager.APf = new Map, ResourceDiffUpdaterManager.OPf = new Map, ResourceDiffUpdaterManager.ResUpdateState = 0, ResourceDiffUpdaterManager.TraceId = -1, ResourceDiffUpdaterManager.StartTime = -1, ResourceDiffUpdaterManager.ino = new Set;
//# sourceMappingURL=ResourceUpdateManager.js.map