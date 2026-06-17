"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PakKeyUpdate = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    LauncherEnum_1 = require("../Define/LauncherEnum"),
    UrlPrefixDownload_1 = require("../Download/UrlPrefixDownload"),
    UrlPrefixHttpRequest_1 = require("../Download/UrlPrefixHttpRequest"),
    HotPatchLogReport_1 = require("../HotPatchLogReport"),
    RemoteConfig_1 = require("../RemoteConfig"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherSerialize_1 = require("../Util/LauncherSerialize"),
    LauncherStorageLib_1 = require("../Util/LauncherStorageLib"),
    PakKeyLogReport_1 = require("./PakKeyLogReport"),
    PakListConfig_1 = require("./PakListConfig"),
    DOWNLOAD_TRY_COUNT = 3,
    KEYLIST_TRY_COUNT = 3,
    MIN_UPDATE_INTERVAL = 60;
class PakKeyUpdate {
    static Init(e) {
        PakKeyUpdate.NeedExtPakKeys = UE.KuroPakKeyLibrary.NeedExtPakKeys(), PakKeyUpdate.UpdateCheckInterval = UE
            .KuroPakKeyLibrary.GetUpdateInterval(), PakKeyUpdate.Pt = e.GetPatchSaveDir() + "PakData", PakKeyUpdate
            .oN1 = e.GetPatchSaveDir() + "VideoPakData", UE.KuroPakKeyLibrary.SetLoadCallback((0, puerts_1
                .toManualReleaseDelegate)(PakKeyUpdate.QP1))
    }
    static Destroy() {
        (0, puerts_1.releaseManualReleaseDelegate)(PakKeyUpdate.QP1), UE.KuroPakKeyLibrary.UnbindLoadCallback()
    }
    static $ne(e) {
        PakKeyUpdate.fIr = !1, PakKeyUpdate.Lo = void 0, PakKeyUpdate.pIr = 0, e && void(PakKeyUpdate.pk = 0) !==
            PakKeyUpdate.vIr && (PakKeyUpdate.vIr(), PakKeyUpdate.vIr = void 0)
    }
    static async CheckPakKey(e, a) {
        var t, o;
        return !PakKeyUpdate.NeedExtPakKeys || BaseConfigController_1.BaseConfigController
            .GetIosAuditFirstDownloadTipWithSkip() ? (void 0 !== e && e(), !0) : (o = (t = .001 * cpp_1.KuroTime
                .GetMilliseconds64()) - PakKeyUpdate.pk, 0 < PakKeyUpdate.pk && o < MIN_UPDATE_INTERVAL ? (
                LauncherLog_1.LauncherLog.Info("尝试更新过于频繁..."), !1) : (PakKeyUpdate.pk = t, PakKeyUpdate.fIr ? (
                LauncherLog_1.LauncherLog.Info("已经在更新中..."), !1) : (PakKeyUpdate.fIr = !0,
                await PakKeyUpdate.Kgd() ? !!await PakKeyUpdate.TryDownloadFile(e, a) && (PakKeyUpdate.$ne(!
                    0), void 0 !== e && e(), !0) : (PakKeyUpdate.$ne(!1), void 0 !== a && a(), !1))))
    }
    static async GetKeyListInfo(e = 0) {
        var a = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
            t = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo.NewConfig : RemoteConfig_1.RemoteInfo
                .Config)
            .PackageVersion,
            a = BaseConfigController_1.BaseConfigController.GetMixUri() + `/${a}/KeyList_${t}.json`;
        PakKeyUpdate.pIr++;
        let o = e;
        PakKeyUpdate.pIr > KEYLIST_TRY_COUNT && (o++, PakKeyUpdate.pIr = 1);
        t = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
        if (o >= t.length) return LauncherLog_1.LauncherLog.Error("KeyList配置文件url前缀获取失败!无法下载KeyList配置!"), _ =
            new PakKeyLogReport_1.PakKeyLog, r = new Date, _.event_time = r.getTime()
            .toString(), _.s_step_id = "end_download_pak_key_list", _.s_step_result = "all_failed",
            HotPatchLogReport_1.HotPatchLogReport.Report(_), !1;
        var r = t[e],
            _ = r + a,
            t = (LauncherLog_1.LauncherLog.Info("开始获取KeyList配置文件", ["fullUrl", _], ["tryCount", PakKeyUpdate.pIr]),
                new PakKeyLogReport_1.PakKeyLog),
            e = new Date,
            e = (t.event_time = e.getTime()
                .toString(), t.s_url_prefix = r, t.s_step_id = "start_download_pak_key_list", t.i_try_count =
                PakKeyUpdate.pIr.toString(), t.s_file_name = a, HotPatchLogReport_1.HotPatchLogReport.Report(t),
                await (0, UrlPrefixHttpRequest_1.httpRequest)(_));
        if (e.Code < 200 || 206 < e.Code) return LauncherLog_1.LauncherLog.Error("获取KeyList配置失败", ["reason", e
                .Result
            ], ["errorCode", e.Code], ["tryCount", PakKeyUpdate.pIr]), a = new PakKeyLogReport_1.PakKeyLog, t =
            new Date, a.event_time = t.getTime()
            .toString(), a.s_url_prefix = r, a.s_step_id = "end_download_pak_key_list", a.i_try_count =
            PakKeyUpdate.pIr.toString(), a.s_step_result = "failed", HotPatchLogReport_1.HotPatchLogReport
            .Report(a), await PakKeyUpdate.GetKeyListInfo(o);
        LauncherLog_1.LauncherLog.Info("获取KeyList配置文件成功");
        _ = new PakKeyLogReport_1.PakKeyLog, t = new Date, _.event_time = t.getTime()
            .toString(), _.s_url_prefix = r, _.s_step_id = "end_download_pak_key_list", _.s_step_result = "success",
            HotPatchLogReport_1.HotPatchLogReport.Report(_), a = (0, puerts_1.$ref)(void 0);
        return UE.KuroLauncherLibrary.Decrypt(e.Result, a) ? (PakKeyUpdate.Lo = JSON.parse((0, puerts_1.$unref)(a)),
            !0) : (LauncherLog_1.LauncherLog.Error("解析KeyList配置文件内容失败"), !1)
    }
    static async Kgd() {
        var e = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
            t = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo.NewConfig : RemoteConfig_1.RemoteInfo
                .Config)
            .PackageVersion,
            a = BaseConfigController_1.BaseConfigController.GetMixUri() + `/${e}/KeyList_${t}.json`,
            e = new PakKeyLogReport_1.PakKeyLog,
            t = (e.s_step_id = "request_server_time", {
                success: !0
            });
        let o = 0;
        var r = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            ?.ServerTimeUrl;
        if (r && 0 !== r.length) {
            let e = !1,
                a = void 0;
            for (const g of r) {
                LauncherLog_1.LauncherLog.Info("尝试获取服务器时间", ["url", g]);
                var _ = await (0, UrlPrefixHttpRequest_1.httpRequest)(g);
                if (200 !== _.Code) LauncherLog_1.LauncherLog.Error("获取服务器时间失败", ["url", g], ["reason", _.Result], [
                    "errorCode", _.Code
                ]), a = {
                    Reason: _.Result,
                    HttpCode: _.Code
                };
                else try {
                    var n = JSON.parse(_.Result)
                        ?.time;
                    if ("number" != typeof n) throw new Error("invalid server time field");
                    o = n - Date.now(), e = !0, LauncherLog_1.LauncherLog.Info("获取服务器时间成功", ["url", g], [
                        "serverTime", n
                    ], ["timeOffset", o]);
                    break
                } catch (e) {
                    a = "failed to parse server time response", e instanceof Error ? LauncherLog_1.LauncherLog
                        .ErrorWithStack("解析服务器时间失败", e) : "string" == typeof e ? LauncherLog_1.LauncherLog
                        .Error("解析服务器时间失败", ["err", e]) : LauncherLog_1.LauncherLog.Error("解析服务器时间失败")
                }
            }
            e || (t.success = !1, t.info = {
                Success: "failed",
                Reason: a ?? "all server time urls failed"
            })
        } else LauncherLog_1.LauncherLog.Error("服务器时间URL未配置，无法获取服务器时间"), t.success = !1, t.info =
            "failed, server time url is not configured";
        e.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport
            .ReportKeyListConfig(e, o);
        var r = new PakKeyLogReport_1.PakKeyLog,
            i = (r.s_step_id = "start_download_pak_key_list", HotPatchLogReport_1.HotPatchLogReport
                .ReportKeyListConfig(r, o), LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(
                    LauncherStorageLib_1.ELauncherStorageDeviceKey.PakKeyUpdateTime, 0));
        if (void 0 === i) {
            LauncherLog_1.LauncherLog.Info("获取PakKey上次更新的本地记录失败！");
            const u = new PakKeyLogReport_1.PakKeyLog,
                U = {
                    success: !0
                };
            return u.s_step_id = "end_download_pak_key_list", U.success = !1, U.info =
                "failed, can not get the last remote config update time from local record.", u.s_step_result =
                LauncherSerialize_1.LauncherJson.Stringify(U), HotPatchLogReport_1.HotPatchLogReport
                .ReportKeyListConfig(u, o), !1
        }
        let d = 0,
            p = void 0;
        for (const h of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList()) {
            LauncherLog_1.LauncherLog.Info("开始获取KeyList配置文件", ["prefix", h], ["configUrl", a]);
            var L = h + a,
                y = await (0, UrlPrefixHttpRequest_1.httpRequest)(L),
                P = new PakKeyLogReport_1.PakKeyLog,
                s = (P.s_url_prefix = h, P.s_file_name = L, P.s_step_id = "request_pak_key_list", {
                    success: !0
                });
            if (200 !== y.Code) {
                LauncherLog_1.LauncherLog.Error("获取KeyList配置失败", ["reason", y.Result], ["errorCode", y.Code]);
                var k = {
                    Success: "failed",
                    Reason: y.Result,
                    HttpCode: y.Code
                };
                s.success = !1, s.info = k, P.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s),
                    HotPatchLogReport_1.HotPatchLogReport.ReportKeyListConfig(P, o)
            } else {
                LauncherLog_1.LauncherLog.Info("获取KeyList配置文件成功"), P.s_step_result = LauncherSerialize_1
                    .LauncherJson.Stringify(s), HotPatchLogReport_1.HotPatchLogReport.ReportKeyListConfig(P, o);
                k = (0, puerts_1.$ref)(void 0);
                if (UE.KuroLauncherLibrary.Decrypt(y.Result, k)) try {
                    var c, l, K = new PakListConfig_1.PakListConfig(JSON.parse((0, puerts_1.$unref)(k)));
                    P.s_hash = K.Hash, s.success = !0, P.s_step_result = LauncherSerialize_1.LauncherJson
                        .Stringify(s), HotPatchLogReport_1.HotPatchLogReport.ReportKeyListConfig(P, o), (
                            void 0 === p || K.UpdateTime > d) && (p = K, d = K.UpdateTime), K.UpdateTime < i &&
                        ((c = new PakKeyLogReport_1.PakKeyLog)
                            .s_step_id = "pak_key_list_invalid", l = {
                                Url: L,
                                Value: K.UpdateTime,
                                Reason: ""
                            }, K.UpdateTime < 0 ? (LauncherLog_1.LauncherLog.Error("KeyList配置时间字段非法", ["Url",
                                L]), l.Reason = "UpdateTime field is invalid") : (LauncherLog_1.LauncherLog
                                .Error("cdn上KeyList配置过时", ["cdn", K.UpdateTime], ["local", i]), l.Reason =
                                "cdn is out date"), c.s_step_result = LauncherSerialize_1.LauncherJson
                            .Stringify(l), HotPatchLogReport_1.HotPatchLogReport.ReportKeyListConfig(c, o))
                } catch (e) {
                    e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("解析KeyList配置出错", e) :
                        "string" == typeof e ? LauncherLog_1.LauncherLog.Error("解析KeyList配置出错", ["err", e]) :
                        LauncherLog_1.LauncherLog.Error("解析KeyList配置出错")
                } else LauncherLog_1.LauncherLog.Error("解析KeyList配置文件内容失败"), s.success = !1, s.info =
                    "failed, can not decrypt file", P.s_step_result = LauncherSerialize_1.LauncherJson
                    .Stringify(s), HotPatchLogReport_1.HotPatchLogReport.ReportKeyListConfig(P, o)
            }
        }
        if (void 0 === p) return LauncherLog_1.LauncherLog.Error("未能获取到任一KeyList配置！"), !1;
        const u = new PakKeyLogReport_1.PakKeyLog,
            U = {
                success: !0
            };
        return u.s_step_id = "end_download_pak_key_list", U.success = !0, U.info = "success", u.s_step_result =
            LauncherSerialize_1.LauncherJson.Stringify(U), HotPatchLogReport_1.HotPatchLogReport
            .ReportKeyListConfig(u, o), (PakKeyUpdate.Lo = p)
            .UpdateTime > i && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1
                .ELauncherStorageDeviceKey.PakKeyUpdateTime, p.UpdateTime), !0
    }
    static async TryDownloadFile(e, a) {
        if (void 0 !== PakKeyUpdate.Lo) {
            var t = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
            const i = PakKeyUpdate.Lo.Hash;
            var o = PakKeyUpdate.Lo.Random,
                r = PakKeyUpdate.Lo.Key,
                _ = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
                n = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo.NewConfig : RemoteConfig_1.RemoteInfo
                    .Config)
                .PackageVersion,
                _ = BaseConfigController_1.BaseConfigController.GetMixUri() + `/${_}/client_key/${n}/${o}/PakData`;
            if ("" === i && "" === r) return !0;
            if (i === PakKeyUpdate.EIr) return LauncherLog_1.LauncherLog.Info("无需更新PakData", ["hash", i]), !0;
            LauncherLog_1.LauncherLog.Info("开始下载PakData文件");
            var n = new PakKeyLogReport_1.PakKeyLog,
                o = new Date,
                o = (n.event_time = o.getTime()
                    .toString(), n.s_step_id = "start_download_pak_data", n.s_file_name = _, HotPatchLogReport_1
                    .HotPatchLogReport.Report(n), new UrlPrefixDownload_1.UrlPrefixDownload),
                n = new UrlPrefixDownload_1.RequestFileInfo,
                _ = (n.HashString = i, n.Size = 0n, n.bUseDownloadCache = !1, n.Url = _, n.SavePath = PakKeyUpdate
                    .Pt, new Array),
                n = (_.push(n), await o.RequestFilesWithPrefix(_, t, DOWNLOAD_TRY_COUNT));
            n ? (LauncherLog_1.LauncherLog.Info("下载PakData文件完成"), o = new PakKeyLogReport_1.PakKeyLog, _ = new Date,
                o.event_time = _.getTime()
                .toString(), o.s_step_id = "end_download_pak_data", o.s_step_result = "success",
                HotPatchLogReport_1.HotPatchLogReport.Report(o), void 0 !== e && (PakKeyUpdate.vIr = e), this
                .KP1.set(i, e => {
                    e && (PakKeyUpdate.EIr = i), UE.BlueprintPathsLibrary.FileExists(PakKeyUpdate.Pt) && UE
                        .KuroLauncherLibrary.DeleteFile(PakKeyUpdate.Pt), LauncherLog_1.LauncherLog.Info(
                            "PakData文件数据读取结束~");
                    var a = new PakKeyLogReport_1.PakKeyLog,
                        t = new Date;
                    a.event_time = t.getTime()
                        .toString(), a.s_step_id = "end_apply_pak_data", a.s_step_result = e ? "success" :
                        "failed", HotPatchLogReport_1.HotPatchLogReport.Report(a), PakKeyUpdate.$ne(!0)
                }), UE.KuroPakKeyLibrary.LoadKeys(r, PakKeyUpdate.Pt, i)) : (LauncherLog_1.LauncherLog.Error(
                    "PakData文件下载失败"), void 0 !== a && a(), t = new PakKeyLogReport_1.PakKeyLog, n = new Date, t
                .event_time = n.getTime()
                .toString(), t.s_step_id = "end_download_pak_data", t.s_step_result = "all_failed",
                HotPatchLogReport_1.HotPatchLogReport.Report(t))
        }
        return !1
    }
    static async CheckVideoPakKey(e, a) {
        var t, o;
        return PakKeyUpdate.NeedExtPakKeys ? (o = (t = .001 * cpp_1.KuroTime.GetMilliseconds64()) - PakKeyUpdate
            .nN1, 0 < PakKeyUpdate.nN1 && o < MIN_UPDATE_INTERVAL ? (LauncherLog_1.LauncherLog.Info(
                "尝试更新过于频繁..."), !1) : (PakKeyUpdate.nN1 = t, PakKeyUpdate.sN1 ? (LauncherLog_1.LauncherLog.Info(
                "已经在更新中..."), !1) : (PakKeyUpdate.sN1 = !0, await PakKeyUpdate.aN1() ? !!await PakKeyUpdate
                .TryDownloadVideoFile(e, a) && (PakKeyUpdate.hN1(!0), void 0 !== e && e(), !0) : (
                    PakKeyUpdate.hN1(!1), void 0 !== a && a(), !1)))) : (void 0 !== e && e(), !0)
    }
    static async aN1(e = 0) {
        var a = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
            a = BaseConfigController_1.BaseConfigController.GetMixUri() + `/${a}/KeyList.json`;
        PakKeyUpdate.lN1++;
        let t = e;
        PakKeyUpdate.lN1 > KEYLIST_TRY_COUNT && (t++, PakKeyUpdate.lN1 = 1);
        var o = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
        if (t >= o.length) return LauncherLog_1.LauncherLog.Error("KeyList配置文件url前缀获取失败!无法下载KeyList配置!"), _ =
            new PakKeyLogReport_1.PakKeyLog, r = new Date, _.event_time = r.getTime()
            .toString(), _.s_step_id = "end_download_pak_key_list", _.s_step_result = "all_failed",
            HotPatchLogReport_1.HotPatchLogReport.Report(_), !1;
        var r = o[e],
            _ = r + a,
            o = (LauncherLog_1.LauncherLog.Info("开始获取KeyList配置文件", ["fullUrl", _], ["tryCount", PakKeyUpdate.lN1]),
                new PakKeyLogReport_1.PakKeyLog),
            e = new Date,
            e = (o.event_time = e.getTime()
                .toString(), o.s_url_prefix = r, o.s_step_id = "start_download_pak_key_list", o.i_try_count =
                PakKeyUpdate.lN1.toString(), o.s_file_name = a, HotPatchLogReport_1.HotPatchLogReport.Report(o),
                await (0, UrlPrefixHttpRequest_1.httpRequest)(_));
        if (e.Code < 200 || 206 < e.Code) return LauncherLog_1.LauncherLog.Error("获取KeyList配置失败", ["reason", e
                .Result
            ], ["errorCode", e.Code], ["tryCount", PakKeyUpdate.lN1]), a = new PakKeyLogReport_1.PakKeyLog, o =
            new Date, a.event_time = o.getTime()
            .toString(), a.s_url_prefix = r, a.s_step_id = "end_download_pak_key_list", a.i_try_count =
            PakKeyUpdate.lN1.toString(), a.s_step_result = "failed", HotPatchLogReport_1.HotPatchLogReport
            .Report(a), await PakKeyUpdate.aN1(t);
        LauncherLog_1.LauncherLog.Info("获取KeyList配置文件成功");
        _ = new PakKeyLogReport_1.PakKeyLog, o = new Date, _.event_time = o.getTime()
            .toString(), _.s_url_prefix = r, _.s_step_id = "end_download_pak_key_list", _.s_step_result = "success",
            HotPatchLogReport_1.HotPatchLogReport.Report(_), a = (0, puerts_1.$ref)(void 0);
        return UE.KuroLauncherLibrary.Decrypt(e.Result, a) ? (PakKeyUpdate._N1 = JSON.parse((0, puerts_1.$unref)(
            a)), !0) : (LauncherLog_1.LauncherLog.Error("解析KeyList配置文件内容失败"), !1)
    }
    static async TryDownloadVideoFile(e, a) {
        if (void 0 !== PakKeyUpdate._N1) {
            var t = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList();
            const i = PakKeyUpdate._N1.Hash;
            var o = PakKeyUpdate._N1.Random,
                r = PakKeyUpdate._N1.Key,
                _ = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
                n = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo.NewConfig : RemoteConfig_1.RemoteInfo
                    .Config)
                .PackageVersion,
                _ = BaseConfigController_1.BaseConfigController.GetMixUri() + `/${_}/client_key/${n}/${o}/PakData`;
            if ("" === i && "" === r) return !0;
            if (i === PakKeyUpdate.uN1) return LauncherLog_1.LauncherLog.Info("无需更新VideoPakData", ["hash", i]), !0;
            LauncherLog_1.LauncherLog.Info("开始下载VideoPakData文件");
            var n = new PakKeyLogReport_1.PakKeyLog,
                o = new Date,
                o = (n.event_time = o.getTime()
                    .toString(), n.s_step_id = "start_download_pak_data", n.s_file_name = _, HotPatchLogReport_1
                    .HotPatchLogReport.Report(n), new UrlPrefixDownload_1.UrlPrefixDownload),
                n = new UrlPrefixDownload_1.RequestFileInfo,
                _ = (n.HashString = i, n.Size = 0n, n.bUseDownloadCache = !1, n.Url = _, n.SavePath = PakKeyUpdate
                    .oN1, new Array),
                n = (_.push(n), await o.RequestFilesWithPrefix(_, t, DOWNLOAD_TRY_COUNT));
            n ? (LauncherLog_1.LauncherLog.Info("下载VideoPakData文件完成"), o = new PakKeyLogReport_1.PakKeyLog, _ =
                new Date, o.event_time = _.getTime()
                .toString(), o.s_step_id = "end_download_video_pak_data", o.s_step_result = "success",
                HotPatchLogReport_1.HotPatchLogReport.Report(o), void 0 !== e && (PakKeyUpdate.vIr = e), this
                .KP1.set(i, e => {
                    e && (PakKeyUpdate.uN1 = i), UE.BlueprintPathsLibrary.FileExists(PakKeyUpdate.oN1) && UE
                        .KuroLauncherLibrary.DeleteFile(PakKeyUpdate.oN1), LauncherLog_1.LauncherLog.Info(
                            "VideoPakData文件数据读取结束~");
                    var a = new PakKeyLogReport_1.PakKeyLog,
                        t = new Date;
                    a.event_time = t.getTime()
                        .toString(), a.s_step_id = "end_apply_pak_data", a.s_step_result = e ? "success" :
                        "failed", HotPatchLogReport_1.HotPatchLogReport.Report(a), PakKeyUpdate.hN1(!0)
                }), UE.KuroPakKeyLibrary.LoadKeys(r, PakKeyUpdate.oN1, i)) : (LauncherLog_1.LauncherLog.Error(
                    "VideoPakData文件下载失败"), void 0 !== a && a(), t = new PakKeyLogReport_1.PakKeyLog, n =
                new Date, t.event_time = n.getTime()
                .toString(), t.s_step_id = "end_download_video_pak_data", t.s_step_result = "all_failed",
                HotPatchLogReport_1.HotPatchLogReport.Report(t))
        }
        return !1
    }
    static hN1(e) {
        PakKeyUpdate.sN1 = !1, PakKeyUpdate._N1 = void 0, PakKeyUpdate.lN1 = 0, e && void(PakKeyUpdate.nN1 = 0) !==
            PakKeyUpdate.cN1 && (PakKeyUpdate.cN1(), PakKeyUpdate.cN1 = void 0)
    }
}
exports.PakKeyUpdate = PakKeyUpdate, (_a = PakKeyUpdate)
    .fIr = !1, PakKeyUpdate.pk = 0, PakKeyUpdate.NeedExtPakKeys = !1, PakKeyUpdate.UpdateCheckInterval = -1,
    PakKeyUpdate.pIr = 0, PakKeyUpdate.EIr = "", PakKeyUpdate.Pt = "", PakKeyUpdate.Lo = void 0, PakKeyUpdate.vIr =
    void 0, PakKeyUpdate.lN1 = 0, PakKeyUpdate.sN1 = !1, PakKeyUpdate.nN1 = 0, PakKeyUpdate.oN1 = "", PakKeyUpdate.uN1 =
    "", PakKeyUpdate._N1 = void 0, PakKeyUpdate.cN1 = void 0, PakKeyUpdate.KP1 = new Map, PakKeyUpdate.QP1 = (e, a) => {
        _a.KP1.has(a) && (_a.KP1.get(a)(e), _a.KP1.delete(a))
    };
//# sourceMappingURL=PakKeyUpdate.js.map
