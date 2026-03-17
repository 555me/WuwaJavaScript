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
        for (const a of this.L2f.GetAll()) {
            var e = Number(a.PakName.split("_")[0]);
            a.PakName.endsWith("2") ? (this.w2f.has(a.QuestId) || this.w2f.set(a.QuestId, []), this.w2f.get(a.QuestId).push(e)) : 1 === a.GirlOrBoy ? (this.P2f.has(a.QuestId) || this.P2f.set(a.QuestId, []), this.P2f.get(a.QuestId).push(e)) : 0 === a.GirlOrBoy && (this.A2f.has(a.QuestId) || this.A2f.set(a.QuestId, []), this.A2f.get(a.QuestId).push(e))
        }
        this.ahg(HotFixManager_1.HotFixManager.LoginData?.Uid)
    }
    static ahg(e) {
        if (this.ino.clear(), void 0 === e) LauncherLog_1.LauncherLog.Warn("Optional package 用户SDK Uid未定义, 无法初始化已完成任务列表");
        else {
            var a = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            if (a?.has(e)) {
                for (const t of a.get(e)) this.ino.add(t);
                LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表: " + [...this.ino])
            }
        }
    }
    static async CheckOptionalPacks(e, o) {
        this.tZ || (this.Init(), this.tZ = !0), this.TraceId = Math.floor(1e6 * Math.random()), this.hXg = 2;
        var r = new Date,
            i = (this.StartTime = r.getTime(), LauncherStorageLib_1.LauncherStorageLib.DeleteGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList), Array.from(ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values())),
            r = await this.AnalysisOptionPackManifests(i);
        if (this.IsGrayBoxHit() && void 0 !== HotFixManager_1.HotFixManager.LaunchSubPackageHttpData)
            if (r) {
                var n = [],
                    s = [];
                let a = 0n,
                    t = 0n;
                var f, c, [r, h] = this.CheckCoreBlockAndVideo(),
                    u = (LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList, h), new Set);
                for (const m of r) {
                    var _ = this.D2f.GetById(m);
                    _ ? u.add(_.PackName) : LauncherLog_1.LauncherLog.Warn("Optional package 地块ID不存在: " + m)
                }
                for ([f, c] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo) {
                    var [g, , , , , , p, , l] = c.AnalyzeRequireFiles();
                    let e = 0n;
                    for (const O of g) e += O.Size;
                    (u.has(f) ? (t += e, n) : s).push(c), a += e, LauncherLog_1.LauncherLog.Info("Optional package.", ["地块资源包:", f], ["needSize:", Number(e / MB_SIZE) + " MB"], ["needSpace:", Number(p / MB_SIZE) + " MB"], ["space.count", l], ["requires.count", g.length])
                }
                const [v, k, S, b, P, B] = await this.CheckOldMp4Packs(h, !1, HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1);
                LauncherLog_1.LauncherLog.Info(`Optional package 视频资源大小: Max: ${Number(P/MB_SIZE)} MB, Min: ${Number(B/MB_SIZE)} MB`), a += P, t += B;
                var [, , , , r] = e.CalcNeedSizeInfo(), h = (a += r, t += r, this.SetResSize(1, a), this.SetResSize(2, t), Number(a / MB_SIZE)), r = Number(t / MB_SIZE), L = (LauncherLog_1.LauncherLog.Info(`Optional package 全量包大小: ${h.toFixed(2)} MB, 精简包大小: ${r.toFixed(2)} MB`), LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference1", 2048)), d = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference2", 2048);
                switch (h - r < d ? (this.ResUpdateState = 1, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载全量包, 全量包与精简包大小差值小于阈值: ${d} MB`)) : r < L ? (this.ResUpdateState = 2, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载精简包, 精简包大小小于阈值: ${L} MB`)) : (HotFixManager_1.HotFixManager.DownLoadViewChosePromise = new Promise(e => {
                        HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack = e
                    }), o.SetDownLoadActive(!0), await HotFixManager_1.HotFixManager.DownLoadViewChosePromise, this.ResUpdateState = HotFixManager_1.HotFixManager.ResDownLoadType, this.hXg = 1, LauncherLog_1.LauncherLog.Info("Optional package 用户选择下载类型: " + this.ResUpdateState), this.ReportInitialResDownloadState(!1, !0)), this.ResUpdateState) {
                    case 1:
                        e.AppendResPackageInfo(i), e.RegisterExtraRequireFiles(v, k);
                        break;
                    case 2:
                        e.AppendResPackageInfo(n), LauncherLog_1.LauncherLog.Info("Optional package download min, Mounting complete download packs.");
                        for (const x of s)
                            if (x.IsCompleteDownload()) {
                                var M, R, D, [w, U] = x.GetMountInfos();
                                for (const I of w) UE.KuroPakMountStatic.UnmountPak(I);
                                for ([M, R, D] of U) UE.KuroPakMountStatic.MountPak(M, D), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(M, R)
                            } e.RegisterExtraRequireFiles(S, b);
                        break;
                    default:
                        LauncherLog_1.LauncherLog.Error("Optional package 未知下载选项: " + this.ResUpdateState)
                }
            } else {
                LauncherLog_1.LauncherLog.Warn("Optional package 资源包清单解析失败, 跳过可选包下载"), this.ResUpdateState = 1, e.AppendResPackageInfo(i);
                const [v, k] = await this.CheckOldMp4Packs(this.s9g());
                void e.RegisterExtraRequireFiles(v, k)
            }
        else {
            this.ResUpdateState = 1, e.AppendResPackageInfo(i);
            const [v, k] = await this.CheckOldMp4Packs(this.s9g());
            void e.RegisterExtraRequireFiles(v, k)
        }
    }
    static async CheckOldMp4Packs(e, a = !1, t = -1) {
        var o, r, i, n, s, f;
        return VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() ? ([o, r, i] = await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests(), VideoResUpdate_1.VideoResUpdate.IsVideoClearGrayBoxHit() ? ([n, s, f] = this.XIC(this.s9g(), -1), a ? [n, s, [],
            [], f, f
        ] : ([a, e, t] = this.XIC(e, t), [n, s, a, e, f, t])) : [o, r, o, r, i, i]) : [
            [],
            [],
            [],
            [], 0n, 0n
        ]
    }
    static XIC(e, a) {
        var t = 0n;
        if (0 === e.size) return [
            [],
            [], t
        ];
        let o = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]);
        1 === a ? o = o.filter(e => !e.endsWith("_0")) : 0 === a && (o = o.filter(e => !e.endsWith("_1")));
        var [e, a, r, i] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(o);
        return [i, e, t += a - r]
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
        if (Platform_1.Platform.IsCloudGame()) LauncherLog_1.LauncherLog.Info("云游戏不开启分包");
        else if (UE.KuroLauncherLibrary.NeedHotPatch()) {
            var e = UE.KuroLauncherLibrary.IsEnableOptionalPackage();
            if (LauncherLog_1.LauncherLog.Info(`PlatformType : ${Platform_1.Platform.Type}, EnableOptionalPackage: ` + e), e) return UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK ? BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX, UE.KuroSDKManager.GetBasicInfo().DeviceId) : (LauncherLog_1.LauncherLog.Info("Optional package 灰度检查: SDK未启用, 灰度命中"), !0);
            LauncherLog_1.LauncherLog.Info("Optional package not enabled, skipping gray box check")
        } else LauncherLog_1.LauncherLog.Info("Hot patch not needed, skipping optional package gray box check");
        return !1
    }
    static CheckCoreBlockAndVideo() {
        var e = new Set,
            a = new Set,
            [t, o] = this.U2f();
        for (const r of t) e.add(r);
        for (const i of o) a.add(i);
        var [t, o] = this.x2f();
        for (const n of t) e.add(n);
        for (const s of o) a.add(s);
        var [t, o] = this.B2f();
        for (const f of t) e.add(f);
        for (const c of o) a.add(c);
        return LauncherLog_1.LauncherLog.Info(`最终核心包地块列表: ${[...e]}, Video列表: ` + [...a]), [e, a]
    }
    static SetResSize(e, a) {
        this.k2f.set(e, a)
    }
    static GetResSize(e) {
        return this.k2f.get(e) ?? 0n
    }
    static GetSpendTime() {
        return .001 * ((new Date).getTime() - this.StartTime)
    }
    static IsAllOptionalResourceDownloaded() {
        for (const t of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values()) {
            if (!t.IsCompleteUpdate()) return !1;
            var [e, a] = t.CalculateSavedSizeAndTotalSize();
            if (e < a) return !1
        }
        return !0
    }
    static ReportInitialResDownloadState(e, a = !1) {
        var t = this.ResUpdateState,
            o = this.GetSpendTime(),
            a = a ? 1 : e ? 0 : 2,
            e = HotFixManager_1.HotFixManager.LoginData?.Uid ?? "";
        HotPatchLogReport_1.HotPatchLogReport.ReportInitialResDownloadState(t, o, a, e, "" + this.TraceId, this.hXg)
    }
    static ReportResDownloadDeviceStorageState(e, a, t) {
        var o = this.ResUpdateState,
            t = !t,
            e = Number(e / MB_SIZE),
            a = Number(a / MB_SIZE),
            r = HotFixManager_1.HotFixManager.LoginData?.Uid ?? "";
        HotPatchLogReport_1.HotPatchLogReport.ReportResDownloadDeviceStorageState(o, t, e, a, r, "" + this.TraceId, this.hXg)
    }
    static U2f() {
        var e = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Positions ?? [],
            a = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.NeedConfirmQuestIdSet ?? [],
            t = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1,
            o = new Set,
            r = new Set;
        for (const h of e) {
            var i = this.q2f(h.instanceId, new LauncherTable_1.Vector2D(h.x, h.y)); - 1 !== i && (o.add(i), LauncherLog_1.LauncherLog.Info(`登陆位置 ${h.x},${h.y} 依赖地块: ` + i))
        }
        for (const u of HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.CurrentBlockIdSet ?? []) o.add(u), LauncherLog_1.LauncherLog.Info("登陆依赖地块: " + u);
        for (const _ of a) {
            var n = this.O2f.GetById(_)?.MapBlockId;
            if (void 0 !== n) {
                for (const g of n) o.add(g);
                LauncherLog_1.LauncherLog.Info(`任务 ${_} 依赖地块: ` + n)
            }
            n = this.G2f(_, t);
            if (0 < n.size) {
                for (const p of n) r.add(p);
                LauncherLog_1.LauncherLog.Info(`任务 ${_} 依赖视频: ` + [...n])
            }
        }
        var s = new Set,
            e = this.F2f.GetAll(),
            f = new Map;
        for (const l of e)
            for (const L of l.Area) f.set(L, l);
        for (const d of o) {
            var c = f.get(d);
            if (c) {
                for (const M of c.Area) s.add(M);
                LauncherLog_1.LauncherLog.Info(`地块 ${d} 属于地块组 ` + c.Area)
            } else s.add(d)
        }
        return LauncherLog_1.LauncherLog.Info(`依据登陆数据进核心包地块: ${[...s]}, Video: ` + [...r]), [s, r]
    }
    static G2f(e, a) {
        var t = new Set;
        if (this.w2f.has(e))
            for (const o of this.w2f.get(e)) t.add(o);
        if ((1 === a || -1 === a) && this.P2f.has(e))
            for (const r of this.P2f.get(e)) t.add(r);
        if ((0 === a || -1 === a) && this.A2f.has(e))
            for (const i of this.A2f.get(e)) t.add(i);
        return t
    }
    static x2f() {
        var e = new Set,
            a = new Set;
        for (const t of this.F2f.GetAll())
            if (t.BelongKey) {
                LauncherLog_1.LauncherLog.Info("下载条目配置强制进核心包地块: " + t.Area);
                for (const o of t.Area) e.add(o)
            } return [e, a]
    }
    static B2f() {
        var e = new Set,
            a = new Set,
            t = HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.Sex ?? -1;
        const o = new Set;
        for (const n of HotFixManager_1.HotFixManager.LaunchSubPackageHttpData?.FinishQuestIdSet ?? []) o.add(n);
        for (const s of this.N2f.GetAll()) {
            var r = s.FinishQuest.every(e => o.has(e));
            if (r)
                if (s.UnfinishQuest.every(e => !o.has(e))) {
                    LauncherLog_1.LauncherLog.Info(`关键任务完成度进核心包: 完成任务: ${s.FinishQuest}, 未完成任务: ${s.UnfinishQuest}.`);
                    for (const f of s.VideoQuestId)
                        if (!this.ino.has(f))
                            for (const c of this.G2f(f, t)) a.add(c);
                    for (const h of s.Source) {
                        var i = this.F2f.GetById(h);
                        if (i)
                            for (const u of i.Area) e.add(u);
                        else LauncherLog_1.LauncherLog.Warn("关键任务完成度配置中资源包ID不存在: " + h)
                    }
                }
        }
        return LauncherLog_1.LauncherLog.Info(`依据关键任务完成度进核心包地块: ${[...e]}, Video: ` + [...a]), [e, a]
    }
    static q2f(a, t) {
        var e = this.D2f.GetAll().filter(e => e.MapId === a);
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
    static s9g() {
        var e, a, t, o, r, i, n = new Set;
        for ([e, a] of this.w2f)
            if (!this.ino.has(e))
                for (const s of a) n.add(s);
        for ([t, o] of this.P2f)
            if (!this.ino.has(t))
                for (const f of o) n.add(f);
        for ([r, i] of this.A2f)
            if (!this.ino.has(r))
                for (const c of i) n.add(c);
        return LauncherLog_1.LauncherLog.Info("所有未完成任务引用视频列表: " + [...n]), n
    }
    static GetFinishedVideos() {
        var e = new Set;
        for (const a of this.ino) {
            if (this.w2f.has(a))
                for (const t of this.w2f.get(a)) e.add(t);
            if (this.P2f.has(a))
                for (const o of this.P2f.get(a)) e.add(o);
            if (this.A2f.has(a))
                for (const r of this.A2f.get(a)) e.add(r)
        }
        return LauncherLog_1.LauncherLog.Info("所有已完成任务引用视频列表: " + [...e]), e
    }
}(exports.ResourceDiffUpdaterManager = ResourceDiffUpdaterManager).D2f = new MapBlockInfoTable_1.MapBlockInfoTable, ResourceDiffUpdaterManager.L2f = new QuestRefVideoConfigTable_1.QuestRefVideoConfigTable, ResourceDiffUpdaterManager.N2f = new RecommendPackTable_1.RecommendPackTable, ResourceDiffUpdaterManager.O2f = new QuestRefMapBlockTable_1.QuestRefMapBlockTable, ResourceDiffUpdaterManager.F2f = new DownLoadSubPackageTable_1.DownLoadSubPackageTable, ResourceDiffUpdaterManager.tZ = !1, ResourceDiffUpdaterManager.P2f = new Map, ResourceDiffUpdaterManager.A2f = new Map, ResourceDiffUpdaterManager.w2f = new Map, ResourceDiffUpdaterManager.k2f = new Map, ResourceDiffUpdaterManager.ResUpdateState = 0, ResourceDiffUpdaterManager.TraceId = -1, ResourceDiffUpdaterManager.StartTime = -1, ResourceDiffUpdaterManager.ino = new Set, ResourceDiffUpdaterManager.hXg = 2;
//# sourceMappingURL=ResourceUpdateManager.js.map