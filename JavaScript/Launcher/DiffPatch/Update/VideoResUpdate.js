"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoResUpdate = exports.RemoteVideoConfigUpdateTime = exports.RemoteVideoConfig = exports.RemotePakMapConfig = exports.VideoItem = exports.VideoResourceInfo = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload"),
    UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest"),
    NetworkDefine_1 = require("../../NetworkDefine"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    LauncherStorageLib_1 = require("../../Util/LauncherStorageLib"),
    RequireFileInfo_1 = require("../Data/RequireFileInfo"),
    ResPackageInfo_1 = require("../Data/ResPackageInfo"),
    DOWNLOAD_TRY_COUNT = 3;
class VideoResourceInfo {
    constructor(e, t, o, i, a, s, r, d) {
        this.RemoteRoute = "", this.LocalPath = "", this.PakFileName = "", this.PakSize = 0n, this.PakHash = "", this.SigFileName = "", this.SigSize = 0n, this.SigHash = "", this.RemoteRoute = e, this.LocalPath = t, this.PakFileName = o, this.PakSize = i, this.PakHash = a, this.SigFileName = s, this.SigSize = r, this.SigHash = d
    }
}
exports.VideoResourceInfo = VideoResourceInfo;
class VideoItem {
    constructor() {
        this.PakName = "", this.PakSize = 0n, this.PakHash = "", this.SigName = "", this.SigSize = 0n, this.SigHash = ""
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
        this.NetworkListener.NetworkChangeDelegate.Clear(), this.DIm = e, this.NetworkListener.NetworkChangeDelegate.Add(this.DIm)
    }
    static SetIsAllowCellDownload(e) {
        this.oyr = e
    }
    static GetIsSeparateVideo() {
        return VideoResUpdate.ba1
    }
    static Init(e, t, o) {
        VideoResUpdate.KSr = e, VideoResUpdate.ba1 = t;
        e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.IsNewUserSelected, 0);
        o ? (0 === e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.IsNewUserSelected, 1), VideoResUpdate.XF1 = o) : VideoResUpdate.XF1 = 1 === e, LauncherLog_1.LauncherLog.Info("VideoResInit", ["isSeparateVideo", t], ["IsNewUser", VideoResUpdate.XF1], ["isNewUserSaved", e])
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
            var o = VideoResUpdate.JF1.get(t);
            const a = new Array;
            o.forEach(e => {
                e.endsWith("2") || a.push(e)
            });
            let e = !1;
            var [, o, i] = VideoResUpdate.AnalyzeRequireFilesByNames(a);
            return o !== i && 0n < i && (e = !0), LauncherLog_1.LauncherLog.Info("VideoDown Is VideoRes Downloading?", ["ResType", t], ["isDownloading", e]), VideoResUpdate.XQ1.set(t, e), e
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
            var [o, i] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(o), t = t.concat(i)
        }
        return [e, t]
    }
    static GetRequireFiles() {
        let e = [],
            t = [],
            o = [],
            i = [],
            a = [],
            s = [],
            r = 0n,
            d = 0n;
        for (const R of VideoResUpdate.ZF1) {
            var [n, V, p, c] = VideoResUpdate.AnalyzeSingle(R[1]);
            e = e.concat(n), t = t.concat(V), r += p, d += c, R[0].endsWith("0") ? (o = o.concat(n), i = i.concat(V)) : R[0].endsWith("1") ? (a = a.concat(n), s = s.concat(V)) : R[0].endsWith("2") && (o = o.concat(n), i = i.concat(V), a = a.concat(n), s = s.concat(V))
        }
        return [e, t, o, i, a, s, r, d]
    }
    static CheckVideoManifestsData() {
        UE.KuroLauncherLibrary.NeedHotPatch() && 0 === VideoResUpdate.ZF1.size && VideoResUpdate.ResolveVideoManifests()
    }
    static GetPreDownloadRequireFiles() {
        let e = [],
            t = [];
        for (const a of VideoResUpdate.tN1) {
            var [o, i] = VideoResUpdate.AnalyzeSingle(a[1]);
            e = e.concat(o), t = t.concat(i)
        }
        return [e, t]
    }
    static AnalyzeSingle(e) {
        var t = new Array,
            o = new Array,
            i = 0n,
            a = 0n,
            s = e.LocalPath + "/" + e.PakFileName,
            r = new RequireFileInfo_1.FileSpace(s, e.PakSize, !0),
            r = (i += r.Size, a += r.SavedSize, r.NeedDownload() && (LauncherLog_1.LauncherLog.Info("VideoRes new download file", ["res", s]), t.push(r), o.push(new RequireFileInfo_1.RequireFileInfo(e.RemoteRoute + "/" + e.PakFileName, s, e.PakSize, e.PakHash))), e.LocalPath + "/" + e.SigFileName),
            s = new RequireFileInfo_1.FileSpace(r, e.SigSize, !0);
        return i += s.Size, a += s.SavedSize, s.NeedDownload() && (LauncherLog_1.LauncherLog.Info("VideoRes new download file", ["res", r]), t.push(s), o.push(new RequireFileInfo_1.RequireFileInfo(e.RemoteRoute + "/" + e.SigFileName, r, e.SigSize, e.SigHash))), [t, o, i, a]
    }
    static DeleteSingle(e) {
        UE.BlueprintPathsLibrary.DirectoryExists(e.LocalPath) && UE.KuroLauncherLibrary.DeleteDirectory(e.LocalPath)
    }
    static AnalyzeRequireFilesByNames(e) {
        let t = [],
            o = [],
            i = 0n,
            a = 0n;
        for (const V of e) {
            var s, r, d, n = VideoResUpdate.ZF1.get(V);
            n ? ([n, s, r, d] = VideoResUpdate.AnalyzeSingle(n), i += r, a += d, t = t.concat(n), o = o.concat(s)) : LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", V])
        }
        return [o, i, a, t]
    }
    static GetFreeSpace() {
        var [, e] = ResPackageInfo_1.ResPackageInfo.GetTotalAndFreeSpace(ResPackageInfo_1.ResPackageInfo.GetResSaveDir());
        return e
    }
    static IsVideoDirExists() {
        return UE.BlueprintPathsLibrary.DirectoryExists(ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks")
    }
    static MountPaks() {
        for (const t of VideoResUpdate.ZF1) {
            var e = t[1].LocalPath + "/" + t[1].PakFileName;
            UE.KuroLauncherLibrary.GetFileSize(e) === t[1].PakSize && (UE.KuroPakMountStatic.MountPak(e, 4), LauncherLog_1.LauncherLog.Info("VideoRes mount pak", ["res", t[1].PakSize]))
        }
    }
    static MountPaksByName(e) {
        for (const i of e) {
            var t, o = VideoResUpdate.ZF1.get(i);
            o ? (t = o.LocalPath + "/" + o.PakFileName, UE.KuroLauncherLibrary.GetFileSize(t) === o.PakSize && (UE.KuroPakMountStatic.MountPak(t, 4), LauncherLog_1.LauncherLog.Info("VideoRes mount pak", ["res", o.PakSize]))) : LauncherLog_1.LauncherLog.Warn("VideoRes not find remote video info ", ["res", i])
        }
    }
    static async UpdateVideoSource() {
        return await VideoResUpdate.RequestVideoCfg(), !!await VideoResUpdate.RequestVideoCfgManifest() && VideoResUpdate.ResolveVideoManifests()
    }
    static async RequestVideoCfg() {
        LauncherLog_1.LauncherLog.Info("get VideoCfg");
        var e = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(),
            t = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.KSr.GetPlatform()}/VideoConfig.json`;
        VideoResUpdate.qN1 = void 0;
        for (const a of e) {
            var o, i = a + t,
                i = (LauncherLog_1.LauncherLog.Info("VideoCfg url", ["url", i]), await (0, UrlPrefixHttpRequest_1.httpRequest)(i));
            200 !== i.Code ? LauncherLog_1.LauncherLog.Warn("request VideoCfg failed.", ["code", i.Code]) : i.Result && i.Result.trim() ? (i = i.Result.trim(), o = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(i, o) && (void 0 === (i = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(o))).UpdateTime || "number" != typeof i.UpdateTime ? LauncherLog_1.LauncherLog.Error("time of VideoCfg is invalid.") : (!VideoResUpdate.qN1 || i.UpdateTime > VideoResUpdate.qN1.UpdateTime) && (VideoResUpdate.qN1 = i))) : LauncherLog_1.LauncherLog.Warn("VideoCfg content is empty.")
        }
        VideoResUpdate.qN1 || LauncherLog_1.LauncherLog.Error("VideoCfg is not exist.")
    }
    static async RequestVideoCfgManifest() {
        if (!VideoResUpdate.qN1) return !1;
        var e = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/VideoManifest.json";
        if (UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.CheckFileSha1(e, VideoResUpdate.qN1.IndexSha1)) return LauncherLog_1.LauncherLog.Info("已下载过清单文件", ["manifest", e]), !0;
        var t = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(),
            o = UE.KuroLauncherLibrary.GetAppVersion(),
            o = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.KSr.GetPlatform()}/${o}/Video/VideoManifest.json`,
            i = new UrlPrefixDownload_1.UrlPrefixDownload,
            a = new UrlPrefixDownload_1.RequestFileInfo,
            o = (a.HashString = VideoResUpdate.qN1.IndexSha1, a.Size = 0n, a.bUseDownloadCache = !1, a.Url = o, a.SavePath = e, new Array),
            e = (o.push(a), await i.RequestFilesWithPrefix(o, t, DOWNLOAD_TRY_COUNT));
        return e
    }
    static ResolveVideoManifests() {
        var e = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/VideoManifest.json",
            t = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroStaticLibrary.LoadFileToString(t, e)) return !1;
        e = (0, puerts_1.$ref)(void 0);
        if (!UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(t), e)) return !1;
        t = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(e));
        if (!t) return LauncherLog_1.LauncherLog.Error("VideoCfg is not exist."), !1;
        const o = `${BaseConfigController_1.BaseConfigController.GetResUri()}/${this.KSr.GetPlatform()}/${UE.KuroLauncherLibrary.GetAppVersion()}/Video`;
        return VideoResUpdate.iN1 = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks", t.VideoInfos.PakMap.forEach((e, t) => {
            e = new VideoResourceInfo(o, VideoResUpdate.iN1 + "/" + t, e.PakName, e.PakSize, e.PakHash, e.SigName, e.SigSize, e.SigHash), VideoResUpdate.ZF1.set(t, e), e = Number(t.split("_")[0]);
            isNaN(e) ? LauncherLog_1.LauncherLog.Warn("VideoRes invalid video id", ["res", t]) : VideoResUpdate.XBm.set(e, t)
        }), !0
    }
    static async RequestPreDownloadVideoCfg() {
        LauncherLog_1.LauncherLog.Info("get pre download VideoCfg config");
        var e = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(),
            t = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.KSr.GetPlatform()}/VideoManifest.json`,
            o = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadVideoCfgUpdateTime, 0) ?? 0;
        let i = void 0;
        for (const r of e) {
            var a = r + t,
                a = (LauncherLog_1.LauncherLog.Info("pre download VideoCfg url", ["url", a]), await (0, UrlPrefixHttpRequest_1.httpRequest)(a));
            if (200 !== a.Code) LauncherLog_1.LauncherLog.Warn("request pre download VideoCfg failed.", ["code", a.Code]);
            else if (a.Result && a.Result.trim()) {
                var a = a.Result.trim(),
                    s = (0, puerts_1.$ref)(void 0);
                if (!UE.KuroLauncherLibrary.Decrypt(a, s)) return;
                a = LauncherSerialize_1.LauncherJson.Parse((0, puerts_1.$unref)(s));
                void 0 === a.UpdateTime || "number" != typeof a.UpdateTime ? LauncherLog_1.LauncherLog.Error("time of pre download VideoCfg is invalid.") : a.UpdateTime < o ? LauncherLog_1.LauncherLog.Error("pre download VideoCfg is out date.") : (LauncherLog_1.LauncherLog.Info("get the pre download VideoCfg"), (!i || a.UpdateTime > i.UpdateTime) && (i = a))
            } else LauncherLog_1.LauncherLog.Warn("pre download VideoCfg content is empty.")
        }
        if (i) {
            i.UpdateTime > o && (LauncherLog_1.LauncherLog.Info("update local time of pre download VideoCfg."), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadVideoCfgUpdateTime, i.UpdateTime));
            e = i.VideoInfos;
            if (!e) throw new Error("远程版本配置中，没有PakMap的信息");
            const d = `${BaseConfigController_1.BaseConfigController.GetResUri()}/${this.KSr.GetPlatform()}/` + UE.KuroLauncherLibrary.GetAppVersion();
            VideoResUpdate.iN1 = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks", e.PakMap.forEach((e, t) => {
                e = new VideoResourceInfo(d, VideoResUpdate.iN1 + "/" + t, e.PakName, e.PakSize, e.PakHash, e.SigName, e.SigSize, e.SigHash);
                VideoResUpdate.tN1.set(t, e)
            })
        } else LauncherLog_1.LauncherLog.Error("pre download VideoCfg is not exist.")
    }
    static async AnalyzeVideoManifests() {
        this.ManifestInited = !0, this.VideoDownloadState = 2;
        let e = [],
            t = [];
        var o, i, a, s;
        return await VideoResUpdate.UpdateVideoSource() ? ([o, i, , , , , a, s] = VideoResUpdate.GetRequireFiles(), e = o, t = i, a === s && (LauncherLog_1.LauncherLog.Info("VideoResUpdate all video resources are downloaded."), this.VideoDownloadState = 1), [e, t, a - s]) : [e, t, 0n]
    }
    static GetVideoResPakByVideoIds(e) {
        var t, o = new Array;
        for (const i of e) VideoResUpdate.XBm.has(i) && (t = VideoResUpdate.XBm.get(i), o.includes(t) || o.push(t));
        return o
    }
}(exports.VideoResUpdate = VideoResUpdate).qN1 = void 0, VideoResUpdate.ZF1 = new Map, VideoResUpdate.XBm = new Map, VideoResUpdate.tN1 = new Map, VideoResUpdate.YF1 = new Map, VideoResUpdate.zF1 = new Map, VideoResUpdate.JF1 = new Map, VideoResUpdate.XQ1 = new Map, VideoResUpdate.ON1 = new Map, VideoResUpdate.KSr = void 0, VideoResUpdate.iN1 = "", VideoResUpdate.ba1 = !1, VideoResUpdate.XF1 = !1, VideoResUpdate.oyr = !1, VideoResUpdate.DIm = void 0, VideoResUpdate.kso = void 0, VideoResUpdate.ManifestInited = !1, VideoResUpdate.VideoDownloadState = 2;
//# sourceMappingURL=VideoResUpdate.js.map