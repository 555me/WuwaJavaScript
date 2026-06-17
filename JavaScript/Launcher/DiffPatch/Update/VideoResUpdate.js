"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.VideoPreDownload = exports.VideoResUpdate = exports.RemoteVideoConfigUpdateTime = exports
    .RemoteVideoConfig = exports.RemotePakMapConfig = exports.VideoItem = exports.VideoResourceInfo = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload"),
    UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest"),
    NetworkDefine_1 = require("../../NetworkDefine"),
    AppUtil_1 = require("../../Update/AppUtil"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    LauncherStorageLib_1 = require("../../Util/LauncherStorageLib"),
    ProcedureUtil_1 = require("../../Util/ProcedureUtil"),
    BaseDefine_1 = require("../../BaseConfig/BaseDefine"),
    Platform_1 = require("../../Platform/Platform"),
    RequireFileInfo_1 = require("../Data/RequireFileInfo"),
    ResPackageInfo_1 = require("../Data/ResPackageInfo"),
    DOWNLOAD_TRY_COUNT = 3,
    CLEAR_VIDEO_RES_GRAY_BOX = "ClearVideoResGrayBox";
class VideoResourceInfo {
    constructor(e, t, i, o, a, s, r, d) {
        this.RemoteRoute = "", this.LocalPath = "", this.PakFileName = "", this.PakSize = 0n, this.PakHash = "",
            this.SigFileName = "", this.SigSize = 0n, this.SigHash = "", this.RemoteRoute = e, this.LocalPath = t,
            this.PakFileName = i, this.PakSize = o, this.PakHash = a, this.SigFileName = s, this.SigSize = r, this
            .SigHash = d
    }
}
exports.VideoResourceInfo = VideoResourceInfo;
class VideoItem {
    constructor() {
        this.PakName = "", this.PakSize = 0n, this.PakHash = "", this.SigName = "", this.SigSize = 0n, this
            .SigHash = ""
    }
}
exports.VideoItem = VideoItem;
class RemotePakMapConfig {
    constructor() {
        this.PakMap = new Map
    }
}
exports.RemotePakMapConfig = RemotePakMapConfig;
class RemoteVideoConfig {
    constructor() {
        this.VideoInfos = void 0, this.UpdateTime = 0
    }
}
exports.RemoteVideoConfig = RemoteVideoConfig;
class RemoteVideoConfigUpdateTime {
    constructor() {
        this.UpdateTime = 0, this.IndexSha1 = ""
    }
}
exports.RemoteVideoConfigUpdateTime = RemoteVideoConfigUpdateTime;
class VideoResUpdate {
    static get NetworkListener() {
        return this.kso || (this.kso = new UE.KuroNetworkChange), this.kso
    }
    static get VideoMap() {
        return this.ZF1
    }
    static SetUiEvent(e) {
        VideoResUpdate.Rgc = e
    }
    static ResetNetworkTypeRecord() {
        this.oyr = !1, this.NetworkListener.NetworkChangeDelegate.Clear(), this.DIm = void 0
    }
    static GetIsCellNetworkType() {
        return this.NetworkListener.GetNetworkType() === NetworkDefine_1.ENetworkType.Cell
    }
    static GetIsAllowCellDownload() {
        return this.oyr
    }
    static SetCallbackOnNetworkTypeChange(e) {
        this.NetworkListener.NetworkChangeDelegate.Clear(), this.DIm = e, this.NetworkListener.NetworkChangeDelegate
            .Add(this.DIm)
    }
    static SetIsAllowCellDownload(e) {
        this.oyr = e
    }
    static GetIsSeparateVideo() {
        return VideoResUpdate.ba1
    }
    static IsVideoClearGrayBoxHit() {
        if (!this.ba1) return !1;
        if (Platform_1.Platform.IsCloudGame()) return LauncherLog_1.LauncherLog.Info("云游戏不开启Mp4分包"), !1;
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) LauncherLog_1.LauncherLog.Info(
            "分包开启, 忽略mp4灰度, 直接命中");
        else {
            if (UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController
                .GetPublicValue("UseSDK") === BaseDefine_1.USESDK) return BaseConfigController_1
                .BaseConfigController.CheckGrayBoxHitByDeviceId(CLEAR_VIDEO_RES_GRAY_BOX, UE.KuroSDKManager
                    .GetBasicInfo()
                    .DeviceId);
            LauncherLog_1.LauncherLog.Info("VideoResUpdate ClearVideoResGrayBox 灰度检查: SDK未启用，灰度命中")
        }
        return !0
    }
    static Init(e, t, i) {
        VideoResUpdate.KSr = e, VideoResUpdate.ba1 = t;
        e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey
            .IsNewUserSelected, 0);
        i ? (0 === e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1
                .ELauncherStorageDeviceKey.IsNewUserSelected, 1), VideoResUpdate.XF1 = i) : VideoResUpdate.XF1 =
            1 === e, LauncherLog_1.LauncherLog.Info("VideoResInit", ["isSeparateVideo", t], ["IsNewUser",
                VideoResUpdate.XF1
            ], ["isNewUserSaved", e])
    }
    static SetVideoResSize(e, t) {
        VideoResUpdate.YF1.set(e, t)
    }
    static GetIsNewUser() {
        return VideoResUpdate.XF1
    }
    static GetIsEnableVideoUpdateEntry() {
        return VideoResUpdate.ba1 && VideoResUpdate.GetIsGrayBoxHit()
    }
    static GetIsGrayBoxHit() {
        return !1
    }
    static GetVideoResSize(e) {
        return VideoResUpdate.YF1.has(e) ? VideoResUpdate.YF1.get(e) : 0n
    }
    static SetVideoResSavedSize(e, t) {
        VideoResUpdate.zF1.set(e, t)
    }
    static GetVideoResSavedSize(e) {
        return VideoResUpdate.zF1.has(e) ? VideoResUpdate.zF1.get(e) : 0n
    }
    static SetVideoResPak(e, t) {
        VideoResUpdate.JF1.set(e, t)
    }
    static GetVideoResPak(e) {
        return VideoResUpdate.JF1.has(e) ? VideoResUpdate.JF1.get(e) : []
    }
    static SetAllSpecialVideoResPak(e, t) {
        VideoResUpdate.ON1.set(e, t)
    }
    static GetAllSpecialVideoResPak(e) {
        return VideoResUpdate.ON1.has(e) ? VideoResUpdate.ON1.get(e) : []
    }
    static GetIsResPakDownloading(t) {
        if (VideoResUpdate.JF1.has(t)) {
            if (VideoResUpdate.XQ1.has(t)) return VideoResUpdate.XQ1.get(t);
            var i = VideoResUpdate.JF1.get(t);
            const a = new Array;
            i.forEach(e => {
                e.endsWith("2") || a.push(e)
            });
            let e = !1;
            var [, i, o] = VideoResUpdate.AnalyzeRequireFilesByNames(a);
            return i !== o && 0n < o && (e = !0), LauncherLog_1.LauncherLog.Info(
                    "VideoDown Is VideoRes Downloading?", ["ResType", t], ["isDownloading", e]), VideoResUpdate.XQ1
                .set(t, e), e
        }
        return !1
    }
    static ResetResPakDownloadingState(e) {
        VideoResUpdate.XQ1.has(e) && VideoResUpdate.XQ1.delete(e)
    }
    static AnalyzeRequireFiles() {
        let e = [],
            t = [];
        for (const a of VideoResUpdate.ZF1) {
            var [i, o] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(i), t = t.concat(o)
        }
        return [e, t]
    }
    static GetRequireFiles() {
        let e = [],
            t = [],
            i = [],
            o = [],
            a = [],
            s = [],
            r = 0n,
            d = 0n;
        for (const R of VideoResUpdate.ZF1) {
            var [n, p, c, u] = VideoResUpdate.AnalyzeSingle(R[1]);
            e = e.concat(n), t = t.concat(p), r += c, d += u, R[0].endsWith("0") ? (i = i.concat(n), o = o.concat(
                p)) : R[0].endsWith("1") ? (a = a.concat(n), s = s.concat(p)) : R[0].endsWith("2") && (i = i
                .concat(n), o = o.concat(p), a = a.concat(n), s = s.concat(p))
        }
        return [e, t, i, o, a, s, r, d]
    }
    static CheckVideoManifestsData() {
        UE.KuroLauncherLibrary.NeedHotPatch() && 0 === VideoResUpdate.ZF1.size && VideoResUpdate.YfC()
    }
    static GetPreDownloadRequireFiles() {
        let e = [],
            t = [];
        for (const a of VideoResUpdate.tN1) {
            var [i, o] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(i), t = t.concat(o)
        }
        return [e, t]
    }
    static AnalyzeSingle(e) {
        var t = new Array,
            i = new Array,
            o = 0n,
            a = 0n,
            s = e.LocalPath + "/" + e.PakFileName,
            r = e.RemoteRoute + "/" + e.PakFileName,
            r = new RequireFileInfo_1.DestFileInfo(e.PakFileName, s, e.PakSize, r, e.PakHash),
            s = (o += r.ExpectSize, a += r.GetLocalSize(), r.IsCompleteFile() || (LauncherLog_1.LauncherLog.Info(
                    "VideoRes new download file", ["res", s]), t.push(r), i.push(r.GetRequireInfo())), e.LocalPath +
                "/" + e.SigFileName),
            r = e.RemoteRoute + "/" + e.SigFileName,
            r = new RequireFileInfo_1.DestFileInfo(e.SigFileName, s, e.SigSize, r, e.SigHash);
        return o += r.ExpectSize, a += r.GetLocalSize(), r.IsCompleteFile() || (LauncherLog_1.LauncherLog.Info(
            "VideoRes new download file", ["res", s]), t.push(r), i.push(r.GetRequireInfo())), [t, i, o, a]
    }
    static DeleteSingle(e) {
        var t = e.LocalPath + "/" + e.PakFileName;
        UE.KuroPakMountStatic.UnmountPak(t), LauncherLog_1.LauncherLog.Info("delete video res dir", ["dir", e
                .LocalPath
            ]), UE.BlueprintPathsLibrary.DirectoryExists(e.LocalPath) ? UE.KuroLauncherLibrary.DeleteDirectory(e
                .LocalPath) ? LauncherLog_1.LauncherLog.Info("delete video res dir success", ["dir", e.LocalPath]) :
            LauncherLog_1.LauncherLog.Warn("VideoRes delete file fail", ["dir", e.LocalPath]) : LauncherLog_1
            .LauncherLog.Warn("VideoRes delete file but dir not exist", ["dir", e.LocalPath])
    }
    static AnalyzeRequireFilesByNames(e) {
        let t = [],
            i = [],
            o = 0n,
            a = 0n;
        for (const p of e) {
            var s, r, d, n = VideoResUpdate.ZF1.get(p);
            n ? ([n, s, r, d] = VideoResUpdate.AnalyzeSingle(n), o += r, a += d, t = t.concat(n), i = i.concat(s)) :
                LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", p])
        }
        return [i, o, a, t]
    }
    static GetFreeSpace() {
        var [, e] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(ResPackageInfo_1.ResPackageInfo
            .GetResSaveDir());
        return e
    }
    static IsVideoDirExists() {
        return UE.BlueprintPathsLibrary.DirectoryExists(ResPackageInfo_1.ResPackageInfo.GetResSaveDir() +
            "Video/Paks")
    }
    static MountPaks() {
        for (const t of VideoResUpdate.ZF1) {
            var e = t[1].LocalPath + "/" + t[1].PakFileName;
            UE.KuroLauncherLibrary.GetFileSize(e) === t[1].PakSize && (UE.KuroPakMountStatic.MountPak(e, 4),
                LauncherLog_1.LauncherLog.Info("VideoRes mount pak", ["res", t[1].PakSize]))
        }
    }
    static MountPaksByName(e) {
        for (const o of e) {
            var t, i = VideoResUpdate.ZF1.get(o);
            i ? (t = i.LocalPath + "/" + i.PakFileName, UE.KuroLauncherLibrary.GetFileSize(t) === i.PakSize && (UE
                .KuroPakMountStatic.MountPak(t, 4), LauncherLog_1.LauncherLog.Info("VideoRes mount pak", [
                    "res", i.PakSize
                ]))) : LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", o])
        }
    }
    static async UpdateVideoSource() {
        let i = !0;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e;
            return await VideoResUpdate.JfC(), await VideoResUpdate.zfC() ? (e = VideoResUpdate.YfC(), {
                Success: i = e
            }) : {
                Success: !1
            }
        }, async (e, t) => {
            return await VideoResUpdate.Rgc?.ShowDialog(!0, "HotFixTipsTitle",
                    "DownloadIndexFileFailed", "HotFixQuit", "HotFixRetry", void 0)
                .catch(e => {
                    LauncherLog_1.LauncherLog.ErrorWithStack("弹窗异常（视频资源清单下载失败）", e)
                }) ? t() : (i = !1, AppUtil_1.AppUtil.QuitGame("UpdateVideoSource failed"),
                    await VideoResUpdate.Rgc?.WaitFrame(), {
                        Success: !0
                    })
        }, void 0 === VideoResUpdate.Rgc), i
    }
    static async JfC() {
        VideoResUpdate.qN1 = await this.RequestVideoCfgForPath(BaseConfigController_1.BaseConfigController
            .GetMixUri() + "/" + this.KSr.GetPlatform())
    }
    static async zfC() {
        return !!VideoResUpdate.qN1 && this.DownloadVideoCfgManifestForConfig(VideoResUpdate.qN1,
            BaseConfigController_1.BaseConfigController.GetMixUri(), AppUtil_1.AppUtil.GetAppVersion())
    }
    static YfC() {
        var e, t = this.ResolveVideoManifestsFromPath(VideoResUpdate.ZF1, BaseConfigController_1
            .BaseConfigController.GetMixUri(), BaseConfigController_1.BaseConfigController.GetResUri(),
            AppUtil_1.AppUtil.GetAppVersion());
        for ([e] of VideoResUpdate.ZF1) {
            var i = Number(e.split("_")[0]);
            isNaN(i) ? LauncherLog_1.LauncherLog.Warn("VideoRes invalid video id", ["res", e]) : VideoResUpdate.XBm
                .set(i, e)
        }
        return t
    }
    static async RequestVideoCfgForPath(e) {
        LauncherLog_1.LauncherLog.Info("get VideoCfg for path", ["path", e]);
        var t = e + "/VideoConfig.json";
        let i = void 0;
        for (const s of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList()) {
            var o, a = s + t,
                a = (LauncherLog_1.LauncherLog.Info("VideoCfg url", ["url", a]), await (0, UrlPrefixHttpRequest_1
                    .httpRequest)(a));
            200 !== a.Code ? LauncherLog_1.LauncherLog.Warn("request VideoCfg failed.", ["code", a.Code]) : a
                .Result && a.Result.trim() ? (a = a.Result.trim(), o = (0, puerts_1.$ref)(void 0), UE
                    .KuroLauncherLibrary.Decrypt(a, o) && (void 0 === (a = LauncherSerialize_1.LauncherJson.Parse((
                            0, puerts_1.$unref)(o)))
                        .UpdateTime || "number" != typeof a.UpdateTime ? LauncherLog_1.LauncherLog.Error(
                            "time of VideoCfg is invalid.") : (!i || a.UpdateTime > i.UpdateTime) && (i = a))) :
                LauncherLog_1.LauncherLog.Warn("VideoCfg content is empty.")
        }
        if (i) return i;
        LauncherLog_1.LauncherLog.Error("VideoCfg is not exist.")
    }
    static async DownloadVideoCfgManifestForConfig(e, t, i) {
        if (!e) return !1;
        var o = this.ZfC(i);
        if (UE.BlueprintPathsLibrary.FileExists(o)) {
            if (UE.KuroLauncherLibrary.CheckFileSha1(o, e.IndexSha1)) return LauncherLog_1.LauncherLog.Info(
                "已下载过清单文件", ["manifest", o]), !0;
            UE.KuroLauncherLibrary.DeleteFile(o)
        }
        var a = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(),
            t = this.egC(t, i),
            i = new UrlPrefixDownload_1.UrlPrefixDownload,
            s = new UrlPrefixDownload_1.RequestFileInfo,
            e = (s.HashString = e.IndexSha1, s.Size = 0n, s.bUseDownloadCache = !1, s.Url = t, s.SavePath = o,
                new Array);
        return e.push(s), i.RequestFilesWithPrefix(e, a, DOWNLOAD_TRY_COUNT)
    }
    static ZfC(e) {
        return ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + `Video/${e}/VideoManifest.json`
    }
    static egC(e, t) {
        return `${e}/${this.KSr.GetPlatform()}/${t}/Video/VideoManifest.json`
    }
    static tgC() {
        return ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks"
    }
    static igC(e, t) {
        return `${e}/${this.KSr.GetPlatform()}/${t}/Video`
    }
    static ResolveVideoManifestsFromPath(i, e, t, o) {
        var a = this.ZfC(o),
            s = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroStaticLibrary.LoadFileToString(s, a)) return !1;
        a = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(s), a)) return !1;
        s = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(a));
        if (!s) return LauncherLog_1.LauncherLog.Error("VideoCfg is not exist."), !1;
        const r = this.igC(t, o),
            d = this.tgC();
        return s.VideoInfos.PakMap.forEach((e, t) => {
            e = new VideoResourceInfo(r, d + "/" + t, e.PakName, e.PakSize, e.PakHash, e.SigName, e.SigSize,
                e.SigHash);
            i.set(t, e)
        }), !0
    }
    static async AnalyzeVideoManifests() {
        this.ManifestInited = !0, this.VideoDownloadState = 2;
        let e = [],
            t = [];
        var i, o, a, s;
        return await VideoResUpdate.UpdateVideoSource() ? ([i, o, , , , , a, s] = VideoResUpdate.GetRequireFiles(),
            e = i, t = o, a === s && (LauncherLog_1.LauncherLog.Info(
                "VideoResUpdate all video resources are downloaded."), this.VideoDownloadState = 1), [e, t, a -
                s
            ]) : [e, t, 0n]
    }
    static GetVideoResPakByVideoIds(e) {
        var t, i = new Array;
        for (const o of e) VideoResUpdate.XBm.has(o) && (t = VideoResUpdate.XBm.get(o), i.includes(t) || i.push(t));
        return i
    }
}(exports.VideoResUpdate = VideoResUpdate)
.qN1 = void 0, VideoResUpdate.ZF1 = new Map, VideoResUpdate.XBm = new Map, VideoResUpdate.tN1 = new Map, VideoResUpdate
    .YF1 = new Map, VideoResUpdate.zF1 = new Map, VideoResUpdate.JF1 = new Map, VideoResUpdate.XQ1 = new Map,
    VideoResUpdate.ON1 = new Map, VideoResUpdate.KSr = void 0, VideoResUpdate.ba1 = !1, VideoResUpdate.XF1 = !1,
    VideoResUpdate.Rgc = void 0, VideoResUpdate.oyr = !1, VideoResUpdate.DIm = void 0, VideoResUpdate.kso = void 0,
    VideoResUpdate.ManifestInited = !1, VideoResUpdate.VideoDownloadState = 2;
class VideoPreDownload {
    static async InitVideoPreDownload(e, t, i) {
        this.tZ || (this.tZ = !0, this.rwi = i, LauncherLog_1.LauncherLog.Info("Init Video PreDownload"), this.qN1 =
            await VideoResUpdate.RequestVideoCfgForPath(e + "/" + this.rwi), this.qN1 && (await VideoResUpdate
                .DownloadVideoCfgManifestForConfig(this.qN1, e, t), VideoResUpdate
                .ResolveVideoManifestsFromPath(this.ZF1, e, e, t)))
    }
    static AnalyzePreDownloadRequireFiles() {
        let e = [],
            t = [];
        var i, o, a, s, r = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetUnusedVideos();
        for ([i, o] of this.ZF1) VideoResUpdate.VideoMap.has(i) || (a = Number(i.split("_")[0]), r.has(a)) || ([a,
            s] = VideoResUpdate.AnalyzeSingle(o), e = e.concat(a), t = t.concat(s));
        return [e, t]
    }
}(exports.VideoPreDownload = VideoPreDownload)
.qN1 = void 0, VideoPreDownload.ZF1 = new Map, VideoPreDownload.tZ = !1, VideoPreDownload.rwi = "";
//# sourceMappingURL=VideoResUpdate.js.map
