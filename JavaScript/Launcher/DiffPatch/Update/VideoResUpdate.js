"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VideoPreDownload = exports.VideoResUpdate = exports.RemoteVideoConfigUpdateTime = exports.RemoteVideoConfig = exports.RemotePakMapConfig = exports.VideoItem = exports.VideoResourceInfo = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload");
UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest");
NetworkDefine_1 = require("../../NetworkDefine");
AppUtil_1 = require("../../Update/AppUtil");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
BaseDefine_1 = require("../../BaseConfig/BaseDefine");
Platform_1 = require("../../Platform/Platform");
RemoteConfig_1 = require("../../RemoteConfig");
RequireFileInfo_1 = require("../Data/RequireFileInfo");
ResPackageInfo_1 = require("../Data/ResPackageInfo");
DOWNLOAD_TRY_COUNT = 3;
CLEAR_VIDEO_RES_GRAY_BOX = "ClearVideoResGrayBox";
class VideoResourceInfo
{
    constructor(e, t, i, o, a, r, s, d)
    {
        this.RemoteRoute = "";
        this.LocalPath = "";
        this.PakFileName = "";
        this.PakSize = 0n;
        this.PakHash = "";
        this.SigFileName = "";
        this.SigSize = 0n;
        this.SigHash = "";
        this.RemoteRoute = e;
        this.LocalPath = t;
        this.PakFileName = i;
        this.PakSize = o;
        this.PakHash = a;
        this.SigFileName = r;
        this.SigSize = s;
        this.SigHash = d
    }
}
exports.VideoResourceInfo = VideoResourceInfo;
class VideoItem
{
    constructor()
    {
        this.PakName = "";
        this.PakSize = 0n;
        this.PakHash = "";
        this.SigName = "";
        this.SigSize = 0n;
        this.SigHash = ""
    }
}
exports.VideoItem = VideoItem;
class RemotePakMapConfig
{
    constructor()
    {
        this.PakMap = new Map
    }
}
exports.RemotePakMapConfig = RemotePakMapConfig;
class RemoteVideoConfig
{
    constructor()
    {
        this.VideoInfos = void 0;
        this.UpdateTime = 0
    }
}
exports.RemoteVideoConfig = RemoteVideoConfig;
class RemoteVideoConfigUpdateTime
{
    constructor()
    {
        this.UpdateTime = 0;
        this.IndexSha1 = ""
    }
}
exports.RemoteVideoConfigUpdateTime = RemoteVideoConfigUpdateTime;
class VideoResUpdate
{
    static get NetworkListener()
    {
        return this.kso || (this.kso = new UE.KuroNetworkChange);
        this.kso
    }
    static FkS(e)
    {
        return RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() ? (e = e ?? RemoteConfig_1.RemoteInfo.ActiveTier) === LauncherDeviceTierLib_1.ETier.None ? LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetHighestSupportTier() : e : LauncherDeviceTierLib_1.ETier.None
    }
    static GetVideoMap(e)
    {
        e = this.FkS(e);
        let t = this.NkS.get(e);
        return t || (t = new Map; this.NkS.set(e, t)), t
    }
    static VkS(e)
    {
        e = this.FkS(e);
        let t = this.HkS.get(e);
        return t || (t = new Map; this.HkS.set(e, t)), t
    }
    static get ZF1()
    {
        return this.GetVideoMap()
    }
    static get VideoMap()
    {
        return this.GetVideoMap()
    }
    static SetViewMgr(e)
    {
        VideoResUpdate.aBM = e
    }
    static ResetNetworkTypeRecord()
    {
        this.oyr = !1;
        this.NetworkListener.NetworkChangeDelegate.Clear();
        this.DIm = void 0
    }
    static GetIsCellNetworkType()
    {
        return this.NetworkListener.GetNetworkType() === NetworkDefine_1.ENetworkType.Cell
    }
    static GetIsAllowCellDownload()
    {
        return this.oyr
    }
    static SetCallbackOnNetworkTypeChange(e)
    {
        this.NetworkListener.NetworkChangeDelegate.Clear();
        this.DIm = e;
        this.NetworkListener.NetworkChangeDelegate.Add(this.DIm)
    }
    static SetIsAllowCellDownload(e)
    {
        this.oyr = e
    }
    static GetIsSeparateVideo()
    {
        return VideoResUpdate.ba1
    }
    static IsVideoClearGrayBoxHit()
    {
        if (!this.ba1) return !1;
        if (Platform_1.Platform.IsCloudGame()) return LauncherLog_1.LauncherLog.Info("云游戏不开启Mp4分包"), !1;
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) LauncherLog_1.LauncherLog.Info("分包开启, 忽略mp4灰度, 直接命中");
        else
        {
            if (UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK) return BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(CLEAR_VIDEO_RES_GRAY_BOX, UE.KuroSDKManager.GetBasicInfo().DeviceId);
            LauncherLog_1.LauncherLog.Info("VideoResUpdate ClearVideoResGrayBox 灰度检查: SDK未启用，灰度命中")
        }
        return !0
    }
    static Init(e, t, i)
    {
        VideoResUpdate.KSr = e;
        VideoResUpdate.ba1 = t;
        e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.IsNewUserSelected, 0);
        i ? (0 === e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.IsNewUserSelected, 1); VideoResUpdate.XF1 = i) : VideoResUpdate.XF1 = 1 === e, LauncherLog_1.LauncherLog.Info("VideoResInit", ["isSeparateVideo", t], ["IsNewUser", VideoResUpdate.XF1], ["isNewUserSaved", e])
    }
    static SetVideoResSize(e, t)
    {
        VideoResUpdate.YF1.set(e, t)
    }
    static GetIsNewUser()
    {
        return VideoResUpdate.XF1
    }
    static GetIsEnableVideoUpdateEntry()
    {
        return VideoResUpdate.ba1 && VideoResUpdate.GetIsGrayBoxHit()
    }
    static GetIsGrayBoxHit()
    {
        return !1
    }
    static GetVideoResSize(e)
    {
        return VideoResUpdate.YF1.has(e) ? VideoResUpdate.YF1.get(e) : 0n
    }
    static SetVideoResSavedSize(e, t)
    {
        VideoResUpdate.zF1.set(e, t)
    }
    static GetVideoResSavedSize(e)
    {
        return VideoResUpdate.zF1.has(e) ? VideoResUpdate.zF1.get(e) : 0n
    }
    static SetVideoResPak(e, t)
    {
        VideoResUpdate.JF1.set(e, t)
    }
    static GetVideoResPak(e)
    {
        return VideoResUpdate.JF1.has(e) ? VideoResUpdate.JF1.get(e) : []
    }
    static SetAllSpecialVideoResPak(e, t)
    {
        VideoResUpdate.ON1.set(e, t)
    }
    static GetAllSpecialVideoResPak(e)
    {
        return VideoResUpdate.ON1.has(e) ? VideoResUpdate.ON1.get(e) : []
    }
    static GetIsResPakDownloading(t)
    {
        if (VideoResUpdate.JF1.has(t))
        {
            if (VideoResUpdate.XQ1.has(t)) return VideoResUpdate.XQ1.get(t);
            var i = VideoResUpdate.JF1.get(t);
            const a = new Array;
            i.forEach(e =>
            {
                e.endsWith("2") || a.push(e)
            });
            let e = !1;
            var [, i, o] = VideoResUpdate.AnalyzeRequireFilesByNames(a);
            return i !== o && 0n < o && (e = !0), LauncherLog_1.LauncherLog.Info("VideoDown Is VideoRes Downloading?", ["ResType", t], ["isDownloading", e]), VideoResUpdate.XQ1.set(t, e), e
        }
        return !1
    }
    static ResetResPakDownloadingState(e)
    {
        VideoResUpdate.XQ1.has(e) && VideoResUpdate.XQ1.delete(e)
    }
    static AnalyzeRequireFiles()
    {
        let e = [];
        t = [];
        for (const a of VideoResUpdate.ZF1)
        {
            var [i, o] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(i);
            t = t.concat(o)
        }
        return [e, t]
    }
    static GetRequireFiles()
    {
        let e = [];
        t = [];
        i = [];
        o = [];
        a = [];
        r = [];
        s = 0n;
        d = 0n;
        for (const R of VideoResUpdate.ZF1)
        {
            var [n, c, u, p] = VideoResUpdate.AnalyzeSingle(R[1]);
            e = e.concat(n);
            t = t.concat(c), s += u, d += p, R[0].endsWith("0") ? (i = i.concat(n); o = o.concat(c)) : R[0].endsWith("1") ? (a = a.concat(n); r = r.concat(c)) : R[0].endsWith("2") && (i = i.concat(n); o = o.concat(c); a = a.concat(n); r = r.concat(c))
        }
        return [e, t, i, o, a, r, s, d]
    }
    static CheckVideoManifestsData()
    {
        UE.KuroLauncherLibrary.NeedHotPatch() && 0 === VideoResUpdate.ZF1.size && VideoResUpdate.YfC(this.FkS())
    }
    static GetPreDownloadRequireFiles()
    {
        let e = [];
        t = [];
        for (const a of VideoResUpdate.tN1)
        {
            var [i, o] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(i);
            t = t.concat(o)
        }
        return [e, t]
    }
    static AnalyzeSingle(e)
    {
        var t = new Array;
        i = new Array;
        o = 0n;
        a = 0n;
        r = e.LocalPath + "/" + e.PakFileName;
        s = e.RemoteRoute + "/" + e.PakFileName;
        s = new RequireFileInfo_1.DestFileInfo(e.PakFileName, r, e.PakSize, s, e.PakHash);
        r = (o += s.ExpectSize, a += s.GetLocalSize(), s.IsCompleteFile() || (LauncherLog_1.LauncherLog.Info("VideoRes new download file", ["res", r]), t.push(s), i.push(s.GetRequireInfo())), e.LocalPath + "/" + e.SigFileName);
        s = e.RemoteRoute + "/" + e.SigFileName;
        s = new RequireFileInfo_1.DestFileInfo(e.SigFileName, r, e.SigSize, s, e.SigHash);
        return o += s.ExpectSize, a += s.GetLocalSize(), s.IsCompleteFile() || (LauncherLog_1.LauncherLog.Info("VideoRes new download file", ["res", r]), t.push(s), i.push(s.GetRequireInfo())), [t, i, o, a]
    }
    static DeleteSingle(e)
    {
        var t = e.LocalPath + "/" + e.PakFileName;
        UE.KuroPakMountStatic.UnmountPak(t), LauncherLog_1.LauncherLog.Info("delete video res dir", ["dir", e.LocalPath]), UE.BlueprintPathsLibrary.DirectoryExists(e.LocalPath) ? UE.KuroLauncherLibrary.DeleteDirectory(e.LocalPath) ? LauncherLog_1.LauncherLog.Info("delete video res dir success", ["dir", e.LocalPath]) : LauncherLog_1.LauncherLog.Warn("VideoRes delete file fail", ["dir", e.LocalPath]) : LauncherLog_1.LauncherLog.Warn("VideoRes delete file but dir not exist", ["dir", e.LocalPath])
    }
    static AnalyzeRequireFilesByNames(e)
    {
        let t = [];
        i = [];
        o = 0n;
        a = 0n;
        for (const c of e)
        {
            var r, s, d;
            n = VideoResUpdate.ZF1.get(c);
            n ? ([n, r, s, d] = VideoResUpdate.AnalyzeSingle(n), o += s, a += d; t = t.concat(n); i = i.concat(r)) : LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", c])
        }
        return [i, o, a, t]
    }
    static GetFreeSpace()
    {
        var [, e] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(ResPackageInfo_1.ResPackageInfo.GetResSaveDir());
        return e
    }
    static IsVideoDirExists()
    {
        return UE.BlueprintPathsLibrary.DirectoryExists(`${ResPackageInfo_1.ResPackageInfo.GetResSaveDir()}Video/${this.mVS()}Paks`)
    }
    static DeleteLegacyVideoDir()
    {
        var e = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks";
        LauncherLog_1.LauncherLog.Info("删除旧视频目录", ["dir", e]), UE.BlueprintPathsLibrary.DirectoryExists(e) && !UE.KuroLauncherLibrary.DeleteDirectory(e) && LauncherLog_1.LauncherLog.Warn("删除旧视频目录失败", ["dir", e])
    }
    static DeleteTierVideoDir(e)
    {
        var t = (0, LauncherDeviceTierLib_1.TierToLabel)(this.FkS(e));
        t = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/" + (t ? t.toLowerCase() : "Paks");
        for (const i of this.GetVideoMap(e).values()) UE.KuroPakMountStatic.UnmountPak(i.LocalPath + "/" + i.PakFileName);
        return LauncherLog_1.LauncherLog.Info("删除档位视频目录", ["dir", t]), UE.BlueprintPathsLibrary.DirectoryExists(t) && UE.KuroLauncherLibrary.DeleteDirectory(t), t
    }
    static MountPaks()
    {
        for (const t of VideoResUpdate.ZF1)
        {
            var e = t[1].LocalPath + "/" + t[1].PakFileName;
            UE.KuroLauncherLibrary.GetFileSize(e) === t[1].PakSize && (UE.KuroPakMountStatic.MountPak(e, 4), LauncherLog_1.LauncherLog.Info("VideoRes mount pak", ["res", t[1].PakSize]))
        }
    }
    static MountPaksByName(e)
    {
        for (const o of e)
        {
            var t;
            i = VideoResUpdate.ZF1.get(o);
            i ? (t = i.LocalPath + "/" + i.PakFileName, UE.KuroLauncherLibrary.GetFileSize(t) === i.PakSize && (UE.KuroPakMountStatic.MountPak(t, 4), LauncherLog_1.LauncherLog.Info("VideoRes mount pak", ["res", i.PakSize]))) : LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", o])
        }
    }
    static async UpdateVideoSource()
    {
        let i = !0;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            for (const e of VideoResUpdate.$kS())
            {
                if (await VideoResUpdate.JfC(e), !await VideoResUpdate.zfC(e)) return {
                    Success: !1
                };
                if (!VideoResUpdate.YfC(e)) return {
                    Success: i = !1
                }
            }
            return {
                Success: i = !0
            }
        }, async (e, t) =>
        {
            return await VideoResUpdate.aBM?.ShowDialog(!0, "HotFixTipsTitle", "DownloadIndexFileFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（视频资源清单下载失败）", e)
            }) ? t() : (i = !1, AppUtil_1.AppUtil.QuitGame("UpdateVideoSource failed"), await VideoResUpdate.aBM?.WaitFrame(),
            {
                Success: !0
            })
        }, void 0 === VideoResUpdate.aBM), i
    }
    static $kS()
    {
        var e;
        return RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() ? 0 < (e = [...RemoteConfig_1.RemoteInfo.NewTierConfig.keys()]).length ? e : [RemoteConfig_1.RemoteInfo.ActiveTier] : [LauncherDeviceTierLib_1.ETier.None]
    }
    static async JfC(e)
    {
        var t = this.FkS(e);
        e = await this.RequestVideoCfgForPath(BaseConfigController_1.BaseConfigController.GetMixUri() + "/" + this.KSr.GetPlatform(), e);
        e ? VideoResUpdate.WkS.set(t, e) : VideoResUpdate.WkS.delete(t)
    }
    static async zfC(e)
    {
        var t = VideoResUpdate.WkS.get(this.FkS(e));
        return !!t && this.DownloadVideoCfgManifestForConfig(t, BaseConfigController_1.BaseConfigController.GetMixUri(), AppUtil_1.AppUtil.GetAppVersion(), e)
    }
    static YfC(e)
    {
        var t;
        i = this.GetVideoMap(e);
        o = this.ResolveVideoManifestsFromPath(i, BaseConfigController_1.BaseConfigController.GetMixUri(), BaseConfigController_1.BaseConfigController.GetResUri(), AppUtil_1.AppUtil.GetAppVersion(), e);
        a = this.VkS(e);
        for ([t] of i)
        {
            var r = Number(t.split("_")[0]);
            isNaN(r) ? LauncherLog_1.LauncherLog.Warn("VideoRes invalid video id", ["res", t]) : a.set(r, t)
        }
        return o
    }
    static async RequestVideoCfgForPath(e, t)
    {
        LauncherLog_1.LauncherLog.Info("get VideoCfg for path", ["path", e], ["tier", (0, LauncherDeviceTierLib_1.TierToLabel)(this.FkS(t))]);
        var i = `${e}/VideoConfig${this.jkS(t)}.json`;
        let o = void 0;
        for (const s of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList())
        {
            var a;
            r = s + i;
            r = (LauncherLog_1.LauncherLog.Info("VideoCfg url", ["url", r]), await (0, UrlPrefixHttpRequest_1.httpRequest)(r));
            200 !== r.Code ? LauncherLog_1.LauncherLog.Warn("request VideoCfg failed.", ["code", r.Code]) : r.Result && r.Result.trim() ? (r = r.Result.trim(); a = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(r, a) && (void 0 === (r = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(a))).UpdateTime || "number" != typeof r.UpdateTime ? LauncherLog_1.LauncherLog.Error("time of VideoCfg is invalid.") : (!o || r.UpdateTime > o.UpdateTime) && (o = r))) : LauncherLog_1.LauncherLog.Warn("VideoCfg content is empty.")
        }
        if (o) return o;
        LauncherLog_1.LauncherLog.Error("VideoCfg is not exist.")
    }
    static async DownloadVideoCfgManifestForConfig(e, t, i, o)
    {
        if (!e) return !1;
        var a = this.ZfC(i, o);
        if (UE.BlueprintPathsLibrary.FileExists(a))
        {
            if (UE.KuroLauncherLibrary.CheckFileSha1(a, e.IndexSha1)) return LauncherLog_1.LauncherLog.Info("已下载过清单文件", ["manifest", a]), !0;
            UE.KuroLauncherLibrary.DeleteFile(a)
        }
        var r = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
        t = this.egC(t, i, o);
        i = new UrlPrefixDownload_1.UrlPrefixDownload;
        o = new UrlPrefixDownload_1.RequestFileInfo;
        e = (o.HashString = e.IndexSha1; o.Size = 0n; o.bUseDownloadCache = !1; o.Url = t; o.SavePath = a, new Array);
        return e.push(o), i.RequestFilesWithPrefix(e, r, DOWNLOAD_TRY_COUNT)
    }
    static jkS(e)
    {
        e = (0, LauncherDeviceTierLib_1.TierToLabel)(this.FkS(e));
        return e ? "_" + e.toLowerCase() : ""
    }
    static mVS(e)
    {
        e = (0, LauncherDeviceTierLib_1.TierToLabel)(this.FkS(e));
        return e ? e.toLowerCase() + "/" : ""
    }
    static ZfC(e, t)
    {
        return `${ResPackageInfo_1.ResPackageInfo.GetResSaveDir()}Video/${this.mVS(t)}${e}/VideoManifest.json`
    }
    static egC(e, t, i)
    {
        return `${e}/${this.KSr.GetPlatform()}/${t}/Video/VideoManifest${this.jkS(i)}.json`
    }
    static GetVideoLocalSavePath(e)
    {
        return `${ResPackageInfo_1.ResPackageInfo.GetResSaveDir()}Video/${this.mVS(e)}Paks`
    }
    static igC(e, t)
    {
        return `${e}/${this.KSr.GetPlatform()}/${t}/Video`
    }
    static ResolveVideoManifestsFromPath(i, e, t, o, a)
    {
        var r = this.ZfC(o, a);
        s = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroStaticLibrary.LoadFileToString(s, r)) return !1;
        r = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(s), r)) return !1;
        s = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(r));
        if (!s) return LauncherLog_1.LauncherLog.Error("VideoCfg is not exist."), !1;
        const d = this.igC(t, o);
        n = this.GetVideoLocalSavePath(a);
        return s.VideoInfos.PakMap.forEach((e, t) =>
        {
            e = new VideoResourceInfo(d, n + "/" + t, e.PakName, e.PakSize, e.PakHash, e.SigName, e.SigSize, e.SigHash);
            i.set(t, e)
        }), !0
    }
    static async AnalyzeVideoManifests()
    {
        this.ManifestInited = !0;
        this.VideoDownloadState = 2;
        let e = [];
        t = [];
        var i, o, a, r;
        return await VideoResUpdate.UpdateVideoSource() ? ([i, o, , , , , a, r] = VideoResUpdate.GetRequireFiles(); e = i; t = o; a === r && (LauncherLog_1.LauncherLog.Info("VideoResUpdate all video resources are downloaded."); this.VideoDownloadState = 1), [e, t, a - r]) : [e, t, 0n]
    }
    static GetVideoResPakByVideoIds(e, t)
    {
        var i;
        o = this.VkS(t);
        a = new Array;
        for (const r of e) o.has(r) && (i = o.get(r), a.includes(i) || a.push(i));
        return a
    }
}(exports.VideoResUpdate = VideoResUpdate).WkS = new Map;
VideoResUpdate.NkS = new Map;
VideoResUpdate.HkS = new Map;
VideoResUpdate.tN1 = new Map;
VideoResUpdate.YF1 = new Map;
VideoResUpdate.zF1 = new Map;
VideoResUpdate.JF1 = new Map;
VideoResUpdate.XQ1 = new Map;
VideoResUpdate.ON1 = new Map;
VideoResUpdate.KSr = void 0;
VideoResUpdate.ba1 = !1;
VideoResUpdate.XF1 = !1;
VideoResUpdate.aBM = void 0;
VideoResUpdate.oyr = !1;
VideoResUpdate.DIm = void 0;
VideoResUpdate.kso = void 0;
VideoResUpdate.ManifestInited = !1;
VideoResUpdate.VideoDownloadState = 2;
class VideoPreDownload
{
    static async InitVideoPreDownload(e, t, i)
    {
        this.tZ || (this.tZ = !0; this.rwi = i, LauncherLog_1.LauncherLog.Info("Init Video PreDownload"); this.qN1 = await VideoResUpdate.RequestVideoCfgForPath(e + "/" + this.rwi); this.qN1 && (await VideoResUpdate.DownloadVideoCfgManifestForConfig(this.qN1, e, t), VideoResUpdate.ResolveVideoManifestsFromPath(this.ZF1, e, e, t)))
    }
    static AnalyzePreDownloadRequireFiles()
    {
        let e = [];
        t = [];
        var i, o, a, r;
        s = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetUnusedVideos(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context.finishedQuests);
        for ([i, o] of this.ZF1) VideoResUpdate.VideoMap.has(i) || (a = Number(i.split("_")[0]), s.has(a)) || ([a, r] = VideoResUpdate.AnalyzeSingle(o); e = e.concat(a); t = t.concat(r));
        return [e, t]
    }
}(exports.VideoPreDownload = VideoPreDownload).qN1 = void 0;
VideoPreDownload.ZF1 = new Map;
VideoPreDownload.tZ = !1;
VideoPreDownload.rwi = "";
//# sourceMappingURL=VideoResUpdate.js.map
