"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceDiffUpdaterManager = void 0;
const UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../../BaseConfig/BaseDefine");
LauncherTable_1 = require("../../Define/SimpleTabel/LauncherTable");
ResPackageInfo_1 = require("../../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../../DiffPatch/Update/UpdateEvent");
VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
Platform_1 = require("../../Platform/Platform");
HotFixManager_1 = require("../../Ui/HotFix/HotFixManager");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
DownLoadSubPackageTable_1 = require("./Config/DownLoadSubPackageTable");
MapBlockInfoTable_1 = require("./Config/MapBlockInfoTable");
QuestRefMapBlockTable_1 = require("./Config/QuestRefMapBlockTable");
QuestRefVideoConfigTable_1 = require("./Config/QuestRefVideoConfigTable");
RecommendPackTable_1 = require("./Config/RecommendPackTable");
RoleVoiceLanguageTable_1 = require("./Config/RoleVoiceLanguageTable");
ResourceUpdateUtils_1 = require("./ResourceUpdateUtils");
ResourceDiffUpdater_1 = require("./Updater/ResourceDiffUpdater");
OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX = "OptionalResourceDownloadGrayBox";
MB_SIZE = 1048576n;
class ResourceDiffUpdaterManager
{
    static UpdatePlayerInfoFromHttpData(e = void 0; a = void 0)
    {
        e = e || HotFixManager_1.HotFixManager.LaunchSubPackageHttpData;
        a = a || HotFixManager_1.HotFixManager.LoginData?.Uid;
        this.iLp = e?.NeedConfirmQuestIdSet ?? [];
        this.rLp = e?.CurrentBlockIdSet ?? [];
        this.oLp = e?.Sex ?? -1;
        this.nLp = e?.Positions ?? [];
        this.InitFinishedQuests(a, e?.Mp4FinishQuestFlag)
    }
    static InitFinishedQuests(e, a)
    {
        if (this.ino.clear(), void 0 === e) LauncherLog_1.LauncherLog.Warn("Optional package 用户SDK Uid未定义, 无法初始化已完成任务列表");
        else if (a)
        {
            var t = (0, ResourceUpdateUtils_1.parseMp4FinishQuestFlagToSet)(a);
            LauncherLog_1.LauncherLog.Info(`Optional package 解析Mp4FinishQuestFlag: ${a}, QuestBitIds: ` + [...t]);
            for (const r of t)
            {
                var o = this.ecp.GetById(r);
                o && 1 === o.HasRefResource && this.ino.add(o.QuestId)
            }
            LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表(From Mp4FinishQuestFlag): " + [...this.ino])
        }
        else
        {
            a = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedQuests);
            if (a?.has(e))
            {
                for (const i of a.get(e)) this.ino.add(i);
                LauncherLog_1.LauncherLog.Info("Optional package 用户已完成任务列表: " + [...this.ino])
            }
        }
    }
    static UpdateCurQuests(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新当前任务列表: " + e);
        this.iLp = e
    }
    static AddCurQuests(e)
    {
        this.iLp.includes(e) || this.iLp.push(e)
    }
    static UpdateFinishedQuests(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新已完成任务列表: " + e);
        this.ino.clear();
        for (const a of e) this.ino.add(a)
    }
    static AddFinishedQuests(e)
    {
        this.ino.add(e)
    }
    static UpdateCurrentBlockIds(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新当前地块列表: " + e);
        this.rLp = e
    }
    static UpdateGender(e)
    {
        LauncherLog_1.LauncherLog.Info("Optional package 更新性别: " + e);
        this.oLp = e
    }
    static UpdatePositions(e)
    {
        this.nLp = e
    }
    static Init()
    {
        for (const a of this.L2f.GetAll())
        {
            var e = Number(a.PakName.split("_")[0]);
            a.PakName.endsWith("2") ? (this.w2f.has(a.QuestId) || this.w2f.set(a.QuestId, []); this.w2f.get(a.QuestId).push(e)) : 1 === a.GirlOrBoy ? (this.P2f.has(a.QuestId) || this.P2f.set(a.QuestId, []); this.P2f.get(a.QuestId).push(e)) : 0 === a.GirlOrBoy && (this.A2f.has(a.QuestId) || this.A2f.set(a.QuestId, []); this.A2f.get(a.QuestId).push(e))
        }
        this.tZ = !0
    }
    static async CheckOptionalPacks(o, r)
    {
        this.tZ || this.Init();
        this.UpdatePlayerInfoFromHttpData(), LauncherLog_1.LauncherLog.Info("Optional package CheckOptionalPacks开始");
        this.TraceId = Math.floor(1e6 * Math.random());
        this.KXg = 2;
        var e = new Date;
        i = (this.StartTime = e.getTime(), LauncherStorageLib_1.LauncherStorageLib.DeleteGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList), Array.from(ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values()));
        e = await this.AnalysisOptionPackManifests(i);
        if (this.IsGrayBoxHit() && void 0 !== HotFixManager_1.HotFixManager.LaunchSubPackageHttpData && e)
        {
            var n = [];
            s = [];
            let a = 0n;
            t = 0n;
            var c, f, [h, u] = this.CheckCoreBlockAndVideo();
            g = (LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.UserFinishedVideoList, u), new Set);
            for (const m of h)
            {
                var p = this.D2f.GetById(m);
                p ? g.add(p.PackName) : LauncherLog_1.LauncherLog.Warn("Optional package 地块ID不存在: " + m)
            }
            LauncherLog_1.LauncherLog.Info("Optional package 核心包PackName列表: " + [...g]);
            for ([c, f] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo)
            {
                var [_, , , , , , l, , L] = f.AnalyzeRequireFiles();
                let e = 0n;
                for (const I of _) e += I.Size;
                g.has(c) ? (t += e, n.push(f)) : f.ResourceVersionInfo.SkipUpdate() ? s.push(f) : (t += e, LauncherLog_1.LauncherLog.Info(`Optional package 已经下载过的地块资源包 ${c}, 会自动参与更新.`)), a += e, LauncherLog_1.LauncherLog.Info("Optional package.", ["地块资源包:", c], ["needSize:", Number(e / MB_SIZE) + " MB"], ["needSpace:", Number(l / MB_SIZE) + " MB"], ["space.count", L], ["requires.count", _.length])
            }
            const [w, S, v, O, P, B] = await this.CheckOldMp4Packs(u, !1; this.oLp);
            LauncherLog_1.LauncherLog.Info(`Optional package 视频资源大小: Max: ${Number(P/MB_SIZE)} MB, Min: ${Number(B/MB_SIZE)} MB`), a += P, t += B;
            var [, , , , h] = o.CalcNeedSizeInfo();
            u = (a += h, t += h; this.SetResSize(1, a); this.SetResSize(2, t), Number(a / MB_SIZE));
            h = Number(t / MB_SIZE);
            LauncherLog_1.LauncherLog.Info(`Optional package 全量包大小: ${u.toFixed(2)} MB, 精简包大小: ${h.toFixed(2)} MB`);
            let e = !1;
            (0, ProcedureUtil_1.isFirstTimeUpdateForPackage)() && (LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType), LauncherLog_1.LauncherLog.Info("Optional package 大版本变动，清除上次选包记录"));
            var d;
            U = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 0);
            switch (0 === U ? (d = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference1", 2048), u - h < (u = LauncherTable_1.TableReaderUtil.GetIntFromCommonConfig("DownloadDifference2", 2048)) ? (this.ResUpdateState = 1; e = !0, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载全量包, 全量包与精简包大小差值小于阈值: ${u} MB`)) : h < d ? (this.ResUpdateState = 2; e = !0, LauncherLog_1.LauncherLog.Info(`Optional package 选择下载精简包, 精简包大小小于阈值: ${d} MB`)) : (HotFixManager_1.HotFixManager.DownLoadViewChosePromise = new Promise(e =>
                {
                    HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack = e
                }); r.SetDownLoadActive(!0), await HotFixManager_1.HotFixManager.DownLoadViewChosePromise; this.ResUpdateState = HotFixManager_1.HotFixManager.ResDownLoadType; this.KXg = 1, LauncherLog_1.LauncherLog.Info("Optional package 用户选择下载类型: " + this.ResUpdateState); this.ReportInitialResDownloadState(!1, !0)), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType; this.ResUpdateState), LauncherLog_1.LauncherLog.Info("Optional package 记录玩家选择的包体类型: " + this.ResUpdateState)) : (this.ResUpdateState = 1 === U ? 1 : 2, LauncherLog_1.LauncherLog.Info("Optional package 使用玩家上次选择的包体类型: " + this.ResUpdateState); e = !0), e && (u = Number(this.GetResSize(this.ResUpdateState)); HotFixManager_1.HotFixManager.NeedDownLoadByte = u, (h = VideoResUpdate_1.VideoResUpdate.GetFreeSpace()) < u) && (LauncherLog_1.LauncherLog.Info(`Optional package 剩余空间不足, 需要: ${u} bytes, 剩余: ${h} bytes`); HotFixManager_1.HotFixManager.FreeSpaceCheckPromise = new Promise(e =>
                {
                    HotFixManager_1.HotFixManager.FreeSpaceCheckDoneCallBack = e
                }); r.SetFreeSpaceTipsPopActive(!0), await HotFixManager_1.HotFixManager.FreeSpaceCheckPromise, LauncherLog_1.LauncherLog.Info("Optional package 剩余空间已满足，继续进入热更下载")); this.ResUpdateState)
            {
                case 1:
                    for (const T of i) T.ResourceVersionInfo.ForceUpdate();
                    o.AppendResPackageInfo(i), o.RegisterExtraRequireFiles(w, S);
                    break;
                case 2:
                    for (const x of n) x.ResourceVersionInfo.ForceUpdate();
                    LauncherLog_1.LauncherLog.Info("Optional package download min, Mounting complete download packs.");
                    for (const V of s)
                        if (V.IsCompleteDownload())
                        {
                            var R, k, M, [D, b] = V.GetMountInfos();
                            for (const C of D) UE.KuroPakMountStatic.UnmountPak(C);
                            for ([R, k, M] of b) UE.KuroPakMountStatic.MountPak(R, M), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(R, k)
                        } o.AppendResPackageInfo(i), o.RegisterExtraRequireFiles(v, O);
                    break;
                default:
                    LauncherLog_1.LauncherLog.Error("Optional package 未知下载选项: " + this.ResUpdateState)
            }
        }
        else
        {
            LauncherLog_1.LauncherLog.Info("Optional package 不满足下载条件, 直接全量下载.;
                ",["
                GrayBoxHit ","
                "+this.IsGrayBoxHit()],["
                HttpDataUndefined ","
                "+(void 0===HotFixManager_1.HotFixManager.LaunchSubPackageHttpData)],["
                AnalysisOptionPackManifestsSuccess ","
                "+e]);
                this.ResUpdateState = 1;
                for (const a of i) a.ResourceVersionInfo.ForceUpdate(); o.AppendResPackageInfo(i);
                const [w, S] = await this.CheckOldMp4Packs(this.x9g()); void o.RegisterExtraRequireFiles(w, S)
            }
        }
        static async CheckOldMp4Packs(e; a = !1; t = -1)
        {
            var o, r, i, n, s, c;
            return VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() ? ([o, r, i] = await VideoResUpdate_1.VideoResUpdate.AnalyzeVideoManifests(), VideoResUpdate_1.VideoResUpdate.IsVideoClearGrayBoxHit() ? ([n, s, c] = this.hWC(this.x9g(), -1), a ? [n, s, [], [], c, c] : ([a, e, t] = this.hWC(e, t), [n, s, a, e, c, t])) : [o, r, o, r, i, i]) : [[], [], [], [], 0n, 0n]
        }
        static hWC(e, a)
        {
            var t = 0n;
            if (0 === e.size) return [[], [], t];
            let o = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]);
            1 === a ? o = o.filter(e => !e.endsWith("_0")) : 0 === a && (o = o.filter(e => !e.endsWith("_1")));
            var [e, a, r, i] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(o);
            return [i, e, t += a - r]
        }
        static async AnalysisOptionPackManifests(e)
        {
            if (0 === e.length) return LauncherLog_1.LauncherLog.Info("No optional package to analysis manifests."), !0;
            var a = new UrlPrefixDownload_1.UrlPrefixDownload;
            t = new ResourceDiffUpdater_1.ResourceUpdateViewAgent;
            o = new ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent;
            t = (o.InitEvent(t), "OptionalResourceUpdater");
            r = new UpdateEvent_1.UpdateReportEvent(t);
            e = new DiffUpdate_1.DiffUpdate(e, a, o, r, !0, DiffUpdate_1.EUpdateType.IndependentLang);
            let i = !0;
            try
            {
                var n = await e.HasContentOnRemote();
                (i = await e.DownloadManifests(n)) || LauncherLog_1.LauncherLog.Info("DownloadManifests failed", ["Updater", t]), (i = await e.ResolveManifests()) || LauncherLog_1.LauncherLog.Info("ResolveManifests failed", ["Updater", t])
            }
            catch (e)
            {
                i = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis manifests exception.", e, ["Updater", t]) : LauncherLog_1.LauncherLog.Error("analysis manifests exception.", ["error", e])
            }
            return i
        }
        static IsGrayBoxHit()
        {
            if (Platform_1.Platform.IsCloudGame()) LauncherLog_1.LauncherLog.Info("云游戏不开启分包");
            else if (UE.KuroLauncherLibrary.NeedHotPatch())
            {
                var e = UE.KuroLauncherLibrary.IsEnableOptionalPackage();
                if (LauncherLog_1.LauncherLog.Info(`PlatformType : ${Platform_1.Platform.Type}, EnableOptionalPackage: ` + e), e) return UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK ? BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(OPTIONAL_RESOURCE_DOWNLOAD_GRAY_BOX, UE.KuroSDKManager.GetBasicInfo().DeviceId) : (LauncherLog_1.LauncherLog.Info("Optional package 灰度检查: SDK未启用, 灰度命中"), !0);
                LauncherLog_1.LauncherLog.Info("Optional package not enabled, skipping gray box check")
            }
            else LauncherLog_1.LauncherLog.Info("Hot patch not needed, skipping optional package gray box check");
            return !1
        }
        static CheckCoreBlockAndVideo()
        {
            var e = new Set;
            a = new Set, [t, o] = this.U2f();
            for (const r of t) e.add(r);
            for (const i of o) a.add(i);
            var [t, o] = this.x2f();
            for (const n of t) e.add(n);
            for (const s of o) a.add(s);
            var [t, o] = this.B2f();
            for (const c of t) e.add(c);
            for (const f of o) a.add(f);
            return LauncherLog_1.LauncherLog.Info(`最终核心包地块列表: ${[...e]}, Video列表: ` + [...a]), [e, a]
        }
        static SetResSize(e, a)
        {
            this.k2f.set(e, a)
        }
        static GetResSize(e)
        {
            return this.k2f.get(e) ?? 0n
        }
        static GetSpendTime()
        {
            return .001 * ((new Date).getTime() - this.StartTime)
        }
        static IsAllOptionalResourceDownloaded()
        {
            for (const t of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values())
            {
                if (!t.IsCompleteUpdate()) return !1;
                var [e, a] = t.CalculateSavedSizeAndTotalSize();
                if (e < a) return !1
            }
            return !0
        }
        static ReportInitialResDownloadState(e; a = !1)
        {
            e && 0 !== this.ResUpdateState && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType; this.ResUpdateState), new HotPatchLogReport_1.InitialResDownloadStateLog(this.ResUpdateState; this.GetSpendTime(), a ? 1 : e ? 0 : 2, HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg, Number(HotFixManager_1.HotFixManager.GetAllCanClearSpace() / MB_SIZE)).Report()
        }
        static ReportResDownloadDeviceStorageState(e, a, t)
        {
            new HotPatchLogReport_1.ResDownloadDeviceStorageState(this.ResUpdateState, !t, Number(e / MB_SIZE), Number(a / MB_SIZE), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", "" + this.TraceId; this.KXg).Report()
        }
        static U2f()
        {
            var e = new Set;
            a = new Set;
            for (const c of this.nLp)
            {
                var t = this.q2f(c.instanceId, new LauncherTable_1.Vector2D(c.x, c.y)); -
                1 !== t && (e.add(t), LauncherLog_1.LauncherLog.Info(`登陆位置 ${c.x},${c.y} 依赖地块: ` + t))
            }
            for (const f of this.rLp) e.add(f), LauncherLog_1.LauncherLog.Info("登陆依赖地块: " + f);
            for (const h of this.iLp)
            {
                var o = this.O2f.GetById(h)?.MapBlockId;
                if (void 0 !== o)
                {
                    for (const u of o) e.add(u);
                    LauncherLog_1.LauncherLog.Info(`任务 ${h} 依赖地块: ` + o)
                }
                o = this.G2f(h; this.oLp);
                if (0 < o.size)
                {
                    for (const g of o) a.add(g);
                    LauncherLog_1.LauncherLog.Info(`任务 ${h} 依赖视频: ` + [...o])
                }
            }
            var r = new Set;
            i = this.F2f.GetAll();
            n = new Map;
            for (const p of i)
                for (const _ of p.Area) n.set(_, p);
            for (const l of e)
            {
                var s = n.get(l);
                if (s)
                {
                    for (const L of s.Area) r.add(L);
                    LauncherLog_1.LauncherLog.Info(`地块 ${l} 属于地块组 ` + s.Area)
                }
                else r.add(l)
            }
            return LauncherLog_1.LauncherLog.Info(`依据登陆数据进核心包地块: ${[...r]}, Video: ` + [...a]), [r, a]
        }
        static G2f(e, a)
        {
            var t = new Set;
            if (this.w2f.has(e))
                for (const o of this.w2f.get(e)) t.add(o);
            if ((1 === a || -1 === a) && this.P2f.has(e))
                for (const r of this.P2f.get(e)) t.add(r);
            if ((0 === a || -1 === a) && this.A2f.has(e))
                for (const i of this.A2f.get(e)) t.add(i);
            return t
        }
        static x2f()
        {
            var e = new Set;
            a = new Set;
            for (const t of this.F2f.GetAll())
                if (t.BelongKey)
                {
                    LauncherLog_1.LauncherLog.Info("下载条目配置强制进核心包地块: " + t.Area);
                    for (const o of t.Area) e.add(o)
                } return [e, a]
        }
        static B2f()
        {
            var e = new Set;
            a = new Set;
            for (const r of this.N2f.GetAll())
            {
                var t = r.FinishQuest.every(e => this.ino.has(e));
                if (t)
                    if (r.UnfinishQuest.every(e => !this.ino.has(e)))
                    {
                        LauncherLog_1.LauncherLog.Info(`关键任务完成度进核心包: 完成任务: ${r.FinishQuest}, 未完成任务: ${r.UnfinishQuest}.`);
                        for (const i of r.VideoQuestId)
                            if (!this.ino.has(i))
                                for (const n of this.G2f(i; this.oLp)) a.add(n);
                        for (const s of r.Source)
                        {
                            var o = this.F2f.GetById(s);
                            if (o)
                                for (const c of o.Area) e.add(c);
                            else LauncherLog_1.LauncherLog.Warn("关键任务完成度配置中资源包ID不存在: " + s)
                        }
                    }
            }
            return LauncherLog_1.LauncherLog.Info(`依据关键任务完成度进核心包地块: ${[...e]}, Video: ` + [...a]), [e, a]
        }
        static q2f(a, t)
        {
            var e = this.D2f.GetAll().filter(e => e.MapId === a);
            if (0 === e.length) return LauncherLog_1.LauncherLog.Warn("No map block info found for MapId: " + a), -1;
            let o = -1;
            for (const s of e)
            {
                var r = s.RegionBoxes;
                if (0 === r.length) o = s.BlockId;
                else
                    for (let e = 0; e < r.length; e += 2)
                    {
                        var i = r[e];
                        n = r[e + 1];
                        if (t.X >= i.X && t.X <= n.X && t.Y >= i.Y && t.Y <= n.Y) return s.BlockId
                    }
            }
            return o
        }
        static x9g(e = void 0)
        {
            let a;
            a = e ? new Set(e) : this.ino;
            var t, o, r, i, n, s;
            c = new Set;
            for ([t, o] of this.w2f)
                if (!a.has(t))
                    for (const f of o) c.add(f);
            for ([r, i] of this.P2f)
                if (!a.has(r))
                    for (const h of i) c.add(h);
            for ([n, s] of this.A2f)
                if (!a.has(n))
                    for (const u of s) c.add(u);
            return LauncherLog_1.LauncherLog.Info("所有未完成任务引用视频列表: " + [...c]), c
        }
        static GetUnusedVideos(e = void 0)
        {
            var a = new Set;
            let t;
            for (const i of t = e ? new Set(e) : this.ino)
            {
                if (this.w2f.has(i))
                    for (const n of this.w2f.get(i)) a.add(n);
                if (this.P2f.has(i))
                    for (const s of this.P2f.get(i)) a.add(s);
                if (this.A2f.has(i))
                    for (const c of this.A2f.get(i)) a.add(c)
            }
            var o = this.x9g(e);
            r = new Set;
            for (const f of a) o.has(f) || r.add(f);
            return LauncherLog_1.LauncherLog.Info("不再需要的视频列表: " + [...r]), r
        }
        static DeleteBlocksByPakNames(e)
        {
            ResourceDiffUpdaterManager.DegradeToMinPack();
            for (const t of e)
            {
                var a = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(t);
                a ? (a.DeleteLocalFiles(), a.ClearRecord()) : LauncherLog_1.LauncherLog.Warn("Optional package 卸载地块时未找到资源包信息: " + t)
            }
        }
        static GetBlockPackName(e)
        {
            var a = this.D2f.GetById(e);
            return a ? a.PackName : (LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源包时未找到地块信息: " + e), null)
        }
        static DeleteVideos(e)
        {
            ResourceDiffUpdaterManager.DegradeToMinPack();
            for (const t of VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]))
            {
                var a = VideoResUpdate_1.VideoResUpdate.VideoMap.get(t);
                a ? VideoResUpdate_1.VideoResUpdate.DeleteSingle(a) : LauncherLog_1.LauncherLog.Warn("Optional package 卸载视频时未找到资源包信息: " + t)
            }
        }
        static DegradeToMinPack()
        {
            LauncherLog_1.LauncherLog.Info("Optional package 玩家执行了资源清理，包体选择记录退化为精简包"), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 2)
        }
        static GetBlockResLocalSizeByPakNames(e)
        {
            let a = 0n;
            for (const r of e)
            {
                var t;
                o = ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.get(r);
                o ? ([, o, , , , , , t] = o.AnalyzeRequireFiles(), a += o + t) : LauncherLog_1.LauncherLog.Warn("Optional package 获取地块资源大小时未找到资源包信息: " + r)
            }
            return a
        }
        static GetVideoResLocalSize(e)
        {
            let a = 0n;
            for (const o of VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds([...e]))
            {
                var t = VideoResUpdate_1.VideoResUpdate.VideoMap.get(o);
                t ? ([, , , t] = VideoResUpdate_1.VideoResUpdate.AnalyzeSingle(t), a += t) : LauncherLog_1.LauncherLog.Warn("Optional package 获取视频资源大小时未找到资源包信息: " + o)
            }
            return a
        }
        static GetDownLoadSubPackageTableAll()
        {
            return this.F2f.GetAll()
        }
        static GetDownLoadSubPackageTableById(e)
        {
            return this.F2f.GetById(e)
        }
        static GetRoleVoiceLanguageTableById(e)
        {
            return this.gB0.GetById(e)
        }
    }(exports.ResourceDiffUpdaterManager = ResourceDiffUpdaterManager).D2f = new MapBlockInfoTable_1.MapBlockInfoTable;
    ResourceDiffUpdaterManager.L2f = new QuestRefVideoConfigTable_1.QuestRefVideoConfigTable;
    ResourceDiffUpdaterManager.N2f = new RecommendPackTable_1.RecommendPackTable;
    ResourceDiffUpdaterManager.O2f = new QuestRefMapBlockTable_1.QuestRefMapBlockTable;
    ResourceDiffUpdaterManager.F2f = new DownLoadSubPackageTable_1.DownLoadSubPackageTable;
    ResourceDiffUpdaterManager.ecp = new QuestRefVideoConfigTable_1.RefResourceQuestListTable;
    ResourceDiffUpdaterManager.gB0 = new RoleVoiceLanguageTable_1.RoleVoiceLanguageTable;
    ResourceDiffUpdaterManager.tZ = !1;
    ResourceDiffUpdaterManager.P2f = new Map;
    ResourceDiffUpdaterManager.A2f = new Map;
    ResourceDiffUpdaterManager.w2f = new Map;
    ResourceDiffUpdaterManager.k2f = new Map;
    ResourceDiffUpdaterManager.ResUpdateState = 0;
    ResourceDiffUpdaterManager.TraceId = -1;
    ResourceDiffUpdaterManager.StartTime = -1;
    ResourceDiffUpdaterManager.KXg = 2;
    ResourceDiffUpdaterManager.iLp = [];
    ResourceDiffUpdaterManager.ino = new Set;
    ResourceDiffUpdaterManager.rLp = [];
    ResourceDiffUpdaterManager.oLp = -1;
    ResourceDiffUpdaterManager.nLp = [];
    //# sourceMappingURL=ResourceUpdateManager.js.map
