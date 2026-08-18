"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UrlPrefixDownload = exports.RequestFileInfo = exports.UrlPrefixSelector = exports.DOWNLOAD_SUFFIX = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
HotPatchLogReport_1 = require("../HotPatchLogReport");
NetworkDefine_1 = require("../NetworkDefine");
LauncherLog_1 = require("../Util/LauncherLog");
LauncherSerialize_1 = require("../Util/LauncherSerialize");
ProcedureUtil_1 = require("../Util/ProcedureUtil");
DownloadDefine_1 = require("./DownloadDefine");
INLINE_SPEED_RATIO = .8;
INLINE_PRICE_RATIO = .2;
TEST_TIME = 5;
TIME_OUT = (exports.DOWNLOAD_SUFFIX = ".download", 3);
bigIntZero = 0n;
bigIntTwoToPowerOfTen = 1024n;
bigIntKb = bigIntTwoToPowerOfTen;
KB_PER_MB = 1024;
class UrlPrefixInfo
{
    constructor()
    {
        this.Address = "";
        this.Price = 0;
        this.OriginOrder = 0;
        this.EvalPoint = 0;
        this.IsEvaluated = !1;
        this.RemainDownloadTime = -0;
        this.DownloadedSize = void 0;
        this.Speed = 0
    }
}
class UrlPrefixSelector
{
    static Init()
    {
        UrlPrefixSelector.mSr || UrlPrefixSelector.CSr(UrlPrefixSelector.gSr(), void 0 !== BaseConfigController_1.BaseConfigController.GetSpeedRatio() ? BaseConfigController_1.BaseConfigController.GetSpeedRatio() : INLINE_SPEED_RATIO, void 0 !== BaseConfigController_1.BaseConfigController.GetPriceRatio() ? BaseConfigController_1.BaseConfigController.GetPriceRatio() : INLINE_PRICE_RATIO)
    }
    static gSr()
    {
        var e = new Map;
        t = BaseConfigController_1.BaseConfigController.GetCdnUrl();
        if (t)
            for (const i of t)
            {
                var o = i.url;
                r = i.weight;
                e.set(o, Number(r))
            }
        return e
    }
    static SetUrl(e, t, o)
    {
        LauncherLog_1.LauncherLog.Info("设置远程前缀参数", ["primary", e], ["speedRatio", t], ["priceRatio", o]);
        var r = new HotPatchLogReport_1.HotPatchLog;
        i = (r.s_step_id = "set_remote_prefix"; r.s_step_result = e + `|${t}|` + o, HotPatchLogReport_1.HotPatchLogReport.Report(r), new Map);
        if (e)
        {
            r = e.trim();
            if ("" !== r)
                for (const a of r.split(";
                        ")){var n=a.split(", ");
                        n.length < 2 || i.set(n[0].trim(), Number(n[1].trim()))
                    }
                }
            UrlPrefixSelector.CSr(i, t, o)
        }
        static CSr(t, e, o)
        {
            if (0 < t.size)
            {
                UrlPrefixSelector.mSr = new Array;
                let e = 0;
                var r, i;
                n = UrlPrefixSelector.GetEvalTime();
                for ([r, i] of t)
                {
                    var a = new UrlPrefixInfo;
                    a.Address = r;
                    a.Price = i;
                    a.OriginOrder = e++;
                    a.EvalPoint = 0;
                    a.IsEvaluated = !1;
                    a.RemainDownloadTime = n;
                    a.DownloadedSize = bigIntZero;
                    a.Speed = 0, UrlPrefixSelector.mSr.push(a)
                }
                UrlPrefixSelector.Efy(UrlPrefixSelector.mSr)
            }
            UrlPrefixSelector.pSr = e || INLINE_SPEED_RATIO;
            UrlPrefixSelector.vSr = o || INLINE_PRICE_RATIO
        }
        static Reset()
        {
            var e = UrlPrefixSelector.GetEvalTime();
            for (const t of UrlPrefixSelector.mSr) t.DownloadedSize = 0n;
            t.Speed = 0;
            t.RemainDownloadTime = e;
            t.EvalPoint = 0;
            t.IsEvaluated = !1;
            1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector.Efy(UrlPrefixSelector.mSr)
        }
        static Evaluated()
        {
            if (1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector.mSr.sort((e, t) => t.EvalPoint - e.EvalPoint), UrlPrefixSelector.mSr && 0 < UrlPrefixSelector.mSr.length)
                for (const e of UrlPrefixSelector.mSr) LauncherLog_1.LauncherLog.Info("整体完成评估", ["prefix", e.Address], ["size", e.DownloadedSize], ["price", e.Price], ["point", e.EvalPoint])
        }
        static GetPrimaryPrefixList()
        {
            return UrlPrefixSelector.Efy(UrlPrefixSelector.mSr), UrlPrefixSelector.mSr
        }
        static GetAllPrefixList(e = !1)
        {
            e && 1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector.mSr.sort((e, t) => t.EvalPoint - e.EvalPoint);
            var t = new Array;
            for (const o of UrlPrefixSelector.mSr) t.push(o.Address);
            return !e && UrlPrefixSelector.IsEvalShuffle() && (0, ProcedureUtil_1.randomArray)(t), t
        }
        static CalculateUrlPoint(e, t)
        {
            return t * UrlPrefixSelector.pSr - e * UrlPrefixSelector.vSr
        }
        static Ify()
        {
            var e = BaseConfigController_1.BaseConfigController.GetCdnEvalCfg();
            if (e) return UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell ? e.Cellular : e.Broadband
        }
        static IsEvalShuffle()
        {
            return UrlPrefixSelector.Ify()?.Shuffle ?? !0
        }
        static GetEvalTime()
        {
            var e = UrlPrefixSelector.Ify()?.EvalTime;
            return void 0 !== e && 0 < e ? e : TEST_TIME
        }
        static GetSkipEvalSizeMb()
        {
            var e = UrlPrefixSelector.Ify()?.SkipSize;
            return void 0 !== e && 0 < e ? e : 0
        }
        static Efy(e)
        {
            UrlPrefixSelector.IsEvalShuffle() ? (0, ProcedureUtil_1.randomArray)(e) : 1 < e.length && e.sort((e, t) => e.OriginOrder - t.OriginOrder)
        }
    }
    exports.UrlPrefixSelector = UrlPrefixSelector;
    class RequestFileInfo
    {
        constructor()
        {
            this.FileName = "";
            this.Url = "";
            this.SavePath = "";
            this.Size = void 0;
            this.HashString = "";
            this.bUseDownloadCache = !1
        }
    }
    exports.RequestFileInfo = RequestFileInfo;
    class UrlPrefixDownload
    {
        constructor()
        {
            this.MSr = void 0;
            this.ESr = !1;
            this.QSa = !1;
            this.SSr = void 0
        }
        CancelDownload()
        {
            this.QSa || (this.MSr && this.MSr.Cancel(); this.ESr = !0)
        }
        async StartEvaluatePrefix(e; t = !1; o = void 0)
        {
            if (e.length <= 0) return {
                Complete: !1,
                FileIndex: 0,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0,
                Skipped: !1
            };
            this.ESr = !1, t && (this.SSr = o), 1 < e.length && e.sort((e, t) => e.Size < t.Size ? 1 : e.Size > t.Size ? -1 : 0);
            t = UrlPrefixSelector.GetSkipEvalSizeMb();
            o = e[0].Size;
            if (0 < t && void 0 !== o && o < BigInt(Math.round(t * KB_PER_MB)) * bigIntKb) return r = UE.KuroLauncherLibrary.GetNetworkConnectionType(), LauncherLog_1.LauncherLog.Info("最大文件小于阈值，跳过前缀测速评估", ["network", NetworkDefine_1.ENetworkType[r]], ["skipSizeMb", t], ["maxFileSize", o], ["fileCount", e.length]), (a = new HotPatchLogReport_1.HotPatchLog).s_step_id = "skip_prefixes_evaluate";
            r = {
                Network: "" + NetworkDefine_1.ENetworkType[r],
                SkipSizeMb: t,
                MaxFileSize: o,
                FileCount: e.length
            };
            a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(a),
            {
                Complete: !0,
                FileIndex: 0,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0,
                Skipped: !0
            };
            var t = UrlPrefixSelector.GetPrimaryPrefixList();
            o = new HotPatchLogReport_1.HotPatchLog;
            r = (o.s_step_id = "start_prefixes_evaluate",
            {
                success: !0
            });
            i = [];
            for (const f of t)
            {
                var n = {
                    Address: f.Address,
                    IsEvaluated: f.IsEvaluated,
                    EvalPoint: f.EvalPoint,
                    RemainTime: f.RemainDownloadTime,
                    DownloadSize: f.DownloadedSize,
                    kSpeed: f.Speed
                };
                i.push(n)
            }
            r.info = i;
            o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(o);
            var a = await this.ySr(t, e);
            o = new HotPatchLogReport_1.HotPatchLog;
            o.s_step_id = "end_prefixes_evaluate";
            i.length = 0;
            for (const d of t)
            {
                var l = {
                    Address: d.Address,
                    IsEvaluated: d.IsEvaluated,
                    EvalPoint: d.EvalPoint,
                    RemainTime: d.RemainDownloadTime,
                    DownloadSize: d.DownloadedSize,
                    kSpeed: d.Speed,
                    price: d.Price
                };
                i.push(l)
            }
            return a.Complete ? (r.success = !0; r.info = {
                msg: "evaluate complete",
                info: i
            }; o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(o), UrlPrefixSelector.Evaluated(),
            {
                Complete: !0,
                FileIndex: a.FileIndex,
                DownloadState: a.DownloadState,
                HttpCode: a.HttpCode,
                Skipped: !1
            }) : (a.FileIndex < e.length ? (r.success = !1; r.info = {
                msg: "evaluate not complete, download neither",
                info: i
            }; o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(o), LauncherLog_1.LauncherLog.Info("文件未下载完，评估也未完成")) : (r.success = !1; r.info = {
                msg: "evaluate not complete, but download complete",
                info: i
            }; o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(o), LauncherLog_1.LauncherLog.Info("完成所有文件下载，但是未能完成评估")),
            {
                Complete: !1,
                FileIndex: a.FileIndex,
                DownloadState: a.DownloadState,
                HttpCode: a.HttpCode,
                Skipped: !1
            })
        }
        async RequestFiles(o, e, r; t = void 0; i = !1)
        {
            if (o.length <= 0) return {
                Success: !0,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            this.ESr = !1, e && (UrlPrefixSelector.Init(), UrlPrefixSelector.Reset());
            this.SSr = t;
            try
            {
                let e = 0;
                t = !1;
                if (i)
                {
                    var n = await this.StartEvaluatePrefix(o);
                    if (!n.Complete) return n.FileIndex < o.length ?
                    {
                        Success: !1,
                        DownloadState: n.DownloadState,
                        HttpCode: n.HttpCode
                    } :
                    {
                        Success: !0,
                        DownloadState: DownloadDefine_1.EDownloadState.Success,
                        HttpCode: 0
                    };
                    e = n.FileIndex;
                    t = n.Skipped ?? !1
                }
                var a = UrlPrefixSelector.GetAllPrefixList(i && !t);
                l = (LauncherLog_1.LauncherLog.Info("已完成评估，开始进入正式下载文件列表", ["fileCount", o.length], ["fileIndex", e], ["prefixCount", a.length], ["tryCount", r]), await this.ISr(a, o, r, 0, e));
                return LauncherLog_1.LauncherLog.Info("下载文件列表结束", ["success", l]), l
            }
            catch (e)
            {
                return e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("请求的文件列表异常", e, ["error", e.message]) : LauncherLog_1.LauncherLog.Error("请求的文件列表异常", ["error", e]),
                {
                    Success: !1,
                    DownloadState: DownloadDefine_1.EDownloadState.None,
                    HttpCode: 0
                }
            }
        }
        async RequestFilesWithPrefix(e, t, o; r = void 0)
        {
            if (e.length <= 0) return !0;
            this.ESr = !1;
            this.MSr = new UE.DownloaderProxy;
            this.SSr = r;
            try
            {
                LauncherLog_1.LauncherLog.Info("开始下载文件列表", ["fileCount", e.length], ["fileIndex", 0], ["prefixCount", t.length], ["tryCount", o]);
                var i = await this.ISr(t, e, o, 0, 0);
                return LauncherLog_1.LauncherLog.Info("下载文件列表结束", ["success", i]), i.Success
            }
            catch (e)
            {
                return e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("请求的文件列表异常", e, ["error", e.message]) : LauncherLog_1.LauncherLog.Error("请求的文件列表异常", ["error", e]), !1
            }
        }
        async ySr(e, t; o = 0; r = 0)
        {
            if (e.length <= 1)
            {
                LauncherLog_1.LauncherLog.Info("只有一个前缀不用评估，直接使用这个唯一的前缀", ["prefixCount", e.length], ["prefixIndex", o], ["fileCount", t.length], ["fileIndex", r]);
                const s = {
                    Complete: !0,
                    FileIndex: r,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                };
                return s
            }
            let i = 0 <= o ? o : 0;
            n = 0 <= r ? r : 0;
            for (var a = e.length; i < a; i++)
            {
                var l = e[i];
                if (LauncherLog_1.LauncherLog.Info("开始评估前缀列表", ["prefixCount", e.length], ["prefixIndex", i], ["prefix", l.Address], ["fileCount", t.length], ["fileIndex", n]), !l.IsEvaluated)
                {
                    var f;
                    d = new HotPatchLogReport_1.HotPatchLog;
                    c = (d.s_url_prefix = l.Address; d.s_step_id = "evaluate_prefix", await this.TSr(l.Address, i, t, n, 1, l.RemainDownloadTime, !0, l.DownloadedSize));
                    if (n = c.FileIndex, !(c.RemainedTime <= 0 || c.FileIndex < t.length && !this.ESr)) return l.DownloadedSize = c.DownloadedSize;
                    l.RemainDownloadTime = c.RemainedTime, LauncherLog_1.LauncherLog.Info("评估前缀列表，当前前缀评估未完成", ["prefixCount", e.length], ["prefixIndex", i], ["prefix", l.Address], ["remainTime", c.RemainedTime], ["downloadSize", c.DownloadedSize], ["fileCount", t.length], ["fileIndex", c.FileIndex]);
                    f = {
                        IsComplete: !1,
                        RemainTime: l.RemainDownloadTime,
                        DownloadSize: l.DownloadedSize
                    };
                    d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(f), HotPatchLogReport_1.HotPatchLogReport.Report(d),
                    {
                        Complete: !1,
                        FileIndex: n,
                        DownloadState: c.DownloadState,
                        HttpCode: c.HttpCode
                    };
                    f = c.SpendTime <= 0 ? 0 : Number(c.DownloadedSize / bigIntKb) / c.SpendTime;
                    l.Speed = f;
                    l.EvalPoint = UrlPrefixSelector.CalculateUrlPoint(l.Price, f);
                    l.IsEvaluated = !0, LauncherLog_1.LauncherLog.Info("评估前缀列表，当前前缀评估已完成，换下一前缀评估", ["prefix", l.Address], ["point", l.EvalPoint], ["fileCount", t.length], ["fileIndex", c.FileIndex], ["downSize", c.DownloadedSize], ["spendTime", c.SpendTime]);
                    c = {
                        IsComplete: !0,
                        Point: l.EvalPoint,
                        DownloadSize: l.DownloadedSize,
                        Speed: l.Speed
                    };
                    d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(d)
                }
            }
            LauncherLog_1.LauncherLog.Info("评估前缀列表，使用的下标已超出前缀数组长度，评估完成", ["prefixCount", e.length], ["prefixIndex", i], ["fileCount", t.length], ["fileIndex", n]);
            const s = {
                Complete: !0,
                FileIndex: n,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            return s
        }
        async ISr(r, i, n; e = 0; t = 0)
        {
            if (r.length <= 0) return LauncherLog_1.LauncherLog.Error("使用前缀列表下载文件列表出错，传入的前缀数组为空", ["prefixCount", r.length], ["prefixIndex", e], ["fileCount", i.length], ["fileIndex", t], ["tryCount", n]),
            {
                Success: !1,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0
            };
            var a = 0 <= e ? e : 0;
            e = 0 <= t ? t : 0;
            if (a >= r.length) return LauncherLog_1.LauncherLog.Info("使用前缀列表下载文件列表失败，前缀轮询已超出数组长度", ["prefixCount", r.length], ["prefixIndex", a], ["fileCount", i.length], ["fileIndex", e], ["tryCount", n]),
            {
                Success: !1,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0
            };
            let l = DownloadDefine_1.EDownloadState.None;
            f = 0;
            var d = r.length;
            c = i.length;
            for (let o = e; o < c; o++)
            {
                var s = i[o];
                let t = !1;
                for (let e = a; e < d; e++)
                {
                    var u = r[e];
                    _ = (LauncherLog_1.LauncherLog.Info("开始使用前缀下载单个文件", ["prefixCount", r.length], ["prefixIndex", e], ["prefix", u], ["fileCount", i.length], ["fileIndex", o], ["fileName", s.FileName], ["tryCount", n]), await this.LSr(u, e, s, n, -1, !1));
                    if (_.Complete)
                    {
                        LauncherLog_1.LauncherLog.Info("使用前缀下载单个文件成功", ["prefixIndex", e], ["prefix", u], ["fileIndex", o], ["fileName", s.FileName]);
                        t = !0;
                        break
                    }
                    if (l = _.DownloadState; f = _.HttpCode; _.DownloadState === DownloadDefine_1.EDownloadState.DownloadCanceled) return {
                        Success: !1,
                        DownloadState: l,
                        HttpCode: f
                    };
                    LauncherLog_1.LauncherLog.Info("使用前缀下载单个文件失败，尝试下一个前缀", ["prefixIndex", e + 1], ["prefix", e + 1 >= d ? "" : r[e + 1]], ["fileIndex", o], ["fileName", s.FileName], ["tryCount", n])
                }
                if (!t) return LauncherLog_1.LauncherLog.Error("所有前缀均无法下载该文件", ["fileIndex", o], ["fileName", s.FileName], ["prefixCount", r.length]),
                {
                    Success: !1,
                    DownloadState: l,
                    HttpCode: f
                }
            }
            return {
                Success: !0,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            }
        }
        async TSr(e, t, o, r, i; n = -1; a = !1; l = bigIntZero)
        {
            if (o.length <= 0)
            {
                LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表时，该文件列表为空", ["urlPrefix", e], ["fileCount", o.length], ["downloadedSize", l]);
                const p = {
                    Complete: !0,
                    SpendTime: 0,
                    RemainedTime: n,
                    DownloadedSize: l,
                    FileIndex: r,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                };
                return p
            }
            LauncherLog_1.LauncherLog.Info("开始使用前缀下载文件列表", ["urlPrefix", e], ["fileCount", o.length], ["fileIndex", r], ["tryCount", i], ["tryTime", n], ["bLimitTime", a], ["downloadedSize", l]);
            let f = 0;
            d = l;
            c = n;
            s = r;
            for (var u = o.length; s < u; s++)
            {
                var _ = o[s];
                _ = await this.LSr(e, t, _, i, c, a);
                if (d += _.DownloadedSize; c = _.RemainedTime, f += _.SpendTime, !_.Complete) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表失败，", ["urlPrefix", e], ["fileCount", o.length], ["fileIndex", s], ["downloadedSize", d]),
                {
                    Complete: !1,
                    SpendTime: f,
                    RemainedTime: _.RemainedTime,
                    DownloadedSize: d,
                    FileIndex: s,
                    DownloadState: _.DownloadState,
                    HttpCode: _.HttpCode
                }
            }
            LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表时，该文件列表已全部下载完成", ["urlPrefix", e], ["fileCount", o.length], ["fileIndex", s], ["downloadedSize", d]);
            const p = {
                Complete: !0,
                SpendTime: f,
                RemainedTime: c,
                DownloadedSize: d,
                FileIndex: s,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            return p
        }
        async LSr(o, e, r, i, t, n; a = bigIntZero)
        {
            if (this.ESr) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件，下载被取消", ["urlPrefix", o], ["file", r.FileName], ["tryCount", i], ["downloadedSize", a]),
            {
                Complete: !1,
                SpendTime: 0,
                RemainedTime: t,
                DownloadedSize: a,
                DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                HttpCode: 0
            };
            let l = t;
            f = 0;
            d = a;
            c = DownloadDefine_1.EDownloadState.None;
            s = 0;
            for (let t = 0; t < i; t++)
            {
                if (this.ESr) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件，下载被取消(for-trycount)", ["urlPrefix", o], ["file", r.FileName], ["tryCount", i], ["i", t], ["downloadedSize", d]),
                {
                    Complete: !1,
                    SpendTime: f,
                    RemainedTime: l,
                    DownloadedSize: d,
                    DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                    HttpCode: 0
                };
                if (n && l <= 0) return {
                    Complete: !1,
                    SpendTime: f,
                    RemainedTime: 0,
                    DownloadedSize: d,
                    DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                    HttpCode: 0
                };
                LauncherLog_1.LauncherLog.Info("开始使用前缀下载文件", ["urlPrefix", o], ["file", r.FileName], ["fileSize", r.Size], ["tryCount", t], ["tryDownloadTime", l], ["bLimitTime", n], ["downloadedSize", d]);
                var u = new HotPatchLogReport_1.HotPatchLog;
                u = (u.s_url_prefix = o; u.i_try_count = t.toString(); u.s_step_id = "prefix_download_file_start"; u.s_file_name = r.FileName, HotPatchLogReport_1.HotPatchLogReport.Report(u), new HotPatchLogReport_1.HotPatchLog);
                _ = (u.s_url_prefix = o; u.i_try_count = t.toString(); u.s_step_id = "prefix_download_file_end"; u.s_file_name = r.FileName,
                {
                    success: !0
                });
                try
                {
                    this.MSr = new UE.DownloaderProxy;
                    this.QSa = !1;
                    var p = await this.DSr(o, e, n, r, n ? l : -1);
                    if (d += p.DownloadedSize, f += p.SpendTime; l = p.RemainedTime, p.Complete)
                    {
                        LauncherLog_1.LauncherLog.Info("使用前缀下载文件完成", ["urlPrefix", o], ["file", r.FileName], ["fileSize", r.Size], ["RemainedTime", l], ["bLimitTime", n], ["downloadedSize", d]);
                        u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(u);
                        const S = {
                            Complete: !0,
                            SpendTime: f,
                            RemainedTime: l,
                            DownloadedSize: d,
                            DownloadState: p.DownloadState,
                            HttpCode: p.HttpCode
                        };
                        return S
                    }
                    c = p.DownloadState;
                    s = p.HttpCode, LauncherLog_1.LauncherLog.Info("使用前缀下载文件失败", ["urlPrefix", o], ["file", r.FileName], ["fileSize", r.Size], ["RemainedTime", l], ["bLimitTime", n], ["downloadedSize", d]);
                    _.info = {
                        msg: "not complete",
                        info: p
                    };
                    _.success = !1;
                    u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(u)
                }
                catch (e)
                {
                    e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("使用前缀下载文件出现异常导致下载失败", e, ["urlPrefix", o], ["file", r.FileName], ["fileSize", r.Size], ["error", e.message]) : LauncherLog_1.LauncherLog.Error("使用前缀下载文件出现异常导致下载失败", ["urlPrefix", o], ["file", r.FileName], ["fileSize", r.Size], ["error", e]);
                    _.info = {
                        msg: "download_exception",
                        info: "" + e
                    };
                    _.success = !1;
                    u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(u);
                    _ = new HotPatchLogReport_1.HotPatchLog;
                    _.s_url_prefix = o;
                    _.i_try_count = t.toString();
                    _.s_step_id = "download_exception";
                    _.s_file_name = r.FileName;
                    _.s_step_result = "" + e, HotPatchLogReport_1.HotPatchLogReport.Report(_)
                }
            }
            const S = {
                Complete: !1,
                SpendTime: f,
                RemainedTime: l,
                DownloadedSize: d,
                DownloadState: c,
                HttpCode: s
            };
            return S
        }
        async DSr(x, w, e, L, P)
        {
            return new Promise(_ =>
            {
                const p = new Date;
                S = (e, t, o) =>
                {
                    var r;
                    this.SSr && (r = cpp_1.KuroApplication.IsBuildShipping() ? L.HashString : L.FileName; this.SSr(L.FileName, r, e, t, o))
                };
                h = (e, t) =>
                {
                    this.QSa = !0;
                    var o = new Date;
                    r = 7 === e;
                    i = (L.Size && 0n < L.Size && r && S(0n, 0n, L.Size), (0, puerts_1.releaseManualReleaseDelegate)(h), (0, puerts_1.releaseManualReleaseDelegate)(S); this.MSr.UnbindCallback(), 0 <= P);
                    n = 0 < this.MSr.GetTotalDownloadTime() ? this.MSr.GetTotalDownloadTime() : 0;
                    let a = i ? P - n : -1;
                    l = this.MSr.GetReceivedSize();
                    1 !== e && 4 !== e && 5 !== e || (a = P; l = bigIntZero), L.Size < bigIntZero && (L.Size = this.MSr.GetContentLength()), LauncherLog_1.LauncherLog.Info("下载任务结束！不一定完成下载，有可能取消了", ["fileName", L.FileName], ["requireFileSize", L.Size], ["savedSize";
this.MSr.GetSavedSize()], ["downloadState", e], ["downloadStateString", DownloadDefine_1.EDownloadState[e]], ["httpState", t]);
                    var f = this.MSr.GetReceivedSize();
                    d = Number(f / 1024n);
                    o = .001 * (o.getTime() - p.getTime());
                    c = new HotPatchLogReport_1.HotPatchLog;
                    s = (c.s_url_prefix = x; c.s_file_name = L.FileName; c.s_step_id = "end_download_file"; c.i_download_state = e.toString(), UE.KuroLauncherLibrary.GetNetworkConnectionType());
                    u = {
                        urlPriority: w,
                        isEvalute: i,
                        httpCode: t,
                        network: "" + NetworkDefine_1.ENetworkType[s],
                        end: "down end."
                    };
                    u = (c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(u); c.s_download_speed = (d / o).toFixed(3) + "KB/s", HotPatchLogReport_1.HotPatchLogReport.Report(c), new HotPatchLogReport_1.HotPatchLog);
                    c = (u.s_step_id = "hp_download_info"; u.i_download_size = 0n < f ? d : 0; u.f_download_spend = o; u.s_url_prefix = x; u.s_file_name = L.FileName,
                    {
                        urlPriority: w,
                        isBgDownload: !1,
                        isEvalute: i,
                        httpCode: t,
                        network: "" + NetworkDefine_1.ENetworkType[s]
                    });
                    f = (u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(u),
                    {
                        Complete: r,
                        SpendTime: n,
                        RemainedTime: a,
                        DownloadedSize: l,
                        DownloadState: e,
                        HttpCode: t
                    });
                    _(f)
                };
                var e = L.SavePath.substr(0, L.SavePath.lastIndexOf("/"));
                t = UE.BlueprintPathsLibrary.DirectoryExists(e);
                e = (t || UE.KuroLauncherLibrary.MakeDirectory(e), t && L.Size === bigIntZero && UE.BlueprintPathsLibrary.FileExists(L.SavePath + exports.DOWNLOAD_SUFFIX) && (LauncherLog_1.LauncherLog.Info("未知文件大小的，删除之前下载的临时文件"), UE.KuroLauncherLibrary.DeleteFile(L.SavePath + exports.DOWNLOAD_SUFFIX)), new HotPatchLogReport_1.HotPatchLog);
                t = (e.s_url_prefix = x; e.s_step_id = "start_download_file"; e.s_file_name = L.FileName, UE.KuroLauncherLibrary.GetNetworkConnectionType());
                t = {
                    network: "" + NetworkDefine_1.ENetworkType[t]
                };
                t = (e.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport.Report(e), x + L.Url);
                LauncherLog_1.LauncherLog.Info("开始下载", ["url", t], ["savePath", L.SavePath]);
                this.MSr.SetProgressCallback((0, puerts_1.toManualReleaseDelegate)(S));
                this.MSr.SetCompleteCallback((0, puerts_1.toManualReleaseDelegate)(h));
                this.MSr.Start(x + L.Url, L.SavePath, exports.DOWNLOAD_SUFFIX, L.Size, P, !1, L.bUseDownloadCache, L.HashString, TIME_OUT, BaseConfigController_1.BaseConfigController.IsUseNewHttpTimer())
            })
        }
    }
    exports.UrlPrefixDownload = UrlPrefixDownload;
    //# sourceMappingURL=UrlPrefixDownload.js.map
