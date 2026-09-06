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
CdnScoreFormula_1 = require("./CdnScoreFormula");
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
        r = BaseConfigController_1.BaseConfigController.GetCdnUrl();
        if (r)
            for (const i of r)
            {
                var t = i.url;
                o = i.weight;
                e.set(t, Number(o))
            }
        return e
    }
    static SetUrl(e, r, t)
    {
        LauncherLog_1.LauncherLog.Info("设置远程前缀参数", ["primary", e], ["speedRatio", r], ["priceRatio", t]);
        var o = new HotPatchLogReport_1.HotPatchLog;
        i = (o.s_step_id = "set_remote_prefix"; o.s_step_result = e + `|${r}|` + t, HotPatchLogReport_1.HotPatchLogReport.Report(o), new Map);
        if (e)
        {
            o = e.trim();
            if ("" !== o)
                for (const a of o.split(";
                        ")){var n=a.split(", ");
                        n.length < 2 || i.set(n[0].trim(), Number(n[1].trim()))
                    }
                }
            UrlPrefixSelector.CSr(i, r, t)
        }
        static CSr(r, e, t)
        {
            if (0 < r.size)
            {
                UrlPrefixSelector.mSr = new Array;
                let e = 0;
                var o, i;
                n = UrlPrefixSelector.GetEvalTime();
                for ([o, i] of r)
                {
                    var a = new UrlPrefixInfo;
                    a.Address = o;
                    a.Price = i;
                    a.OriginOrder = e++;
                    a.EvalPoint = 0;
                    a.IsEvaluated = !1;
                    a.RemainDownloadTime = n;
                    a.DownloadedSize = bigIntZero;
                    a.Speed = 0, UrlPrefixSelector.mSr.push(a)
                }
                UrlPrefixSelector._Hy(UrlPrefixSelector.mSr)
            }
            UrlPrefixSelector.pSr = e || INLINE_SPEED_RATIO;
            UrlPrefixSelector.vSr = t || INLINE_PRICE_RATIO
        }
        static Reset()
        {
            var e = UrlPrefixSelector.GetEvalTime();
            for (const r of UrlPrefixSelector.mSr) r.DownloadedSize = 0n;
            r.Speed = 0;
            r.RemainDownloadTime = e;
            r.EvalPoint = 0;
            r.IsEvaluated = !1;
            1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector._Hy(UrlPrefixSelector.mSr)
        }
        static Evaluated(e, r)
        {
            UrlPrefixSelector.QMS = CdnScoreFormula_1.CLIENT_BUILTIN_CDN_SCORE_FORMULA_NAME, UrlPrefixSelector.XMS.clear();
            var t = BaseConfigController_1.BaseConfigController.GetCdnScoreCfg();
            o = (0, CdnScoreFormula_1.selectCdnScoreFormula)(t);
            i = o.Formula;
            let n = o.Reason;
            a = !1;
            if (i && (void 0 !== (o = UrlPrefixSelector.YMS(i, e, r)) ? (n = o, LauncherLog_1.LauncherLog.Info("CDN评分公式执行失败，回退客户端默认公式", ["error", o])) : (UrlPrefixSelector.QMS = i.Name; a = !0)), UrlPrefixSelector.zMS(t?.UsedCandidate, n, a, e, r, a ? i?.Order : "desc"), 1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector.mSr.sort((e, r) => r.EvalPoint - e.EvalPoint || e.OriginOrder - r.OriginOrder), UrlPrefixSelector.mSr && 0 < UrlPrefixSelector.mSr.length)
                for (const l of UrlPrefixSelector.mSr) LauncherLog_1.LauncherLog.Info("整体完成评估", ["prefix", l.Address], ["size", l.DownloadedSize], ["speed", l.Speed], ["price", l.Price], ["originOrder", l.OriginOrder], ["raw";
UrlPrefixSelector.GetLastRawValue(l.Address)], ["point", l.EvalPoint])
        }
        static zMS(e, r, t, o, i, n)
        {
            LauncherLog_1.LauncherLog.Info("CDN评分公式选择结果", ["source", t ? "cdn_config" : "client_builtin"], ["selected", UrlPrefixSelector.QMS], ["used", e], ["reason", r], ["remainSize", o], ["fileCount", i], ["order", n]);
            t = new HotPatchLogReport_1.HotPatchLog;
            t.s_step_id = "cdn_score_cfg_select";
            o = {
                Selected: UrlPrefixSelector.QMS,
                Reason: r,
                Used: e
            };
            t.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(o), HotPatchLogReport_1.HotPatchLogReport.Report(t)
        }
        static YMS(e, r, t)
        {
            var o = UrlPrefixSelector.mSr;
            if (o && !(o.length <= 0))
            {
                var i = UE.KuroLauncherLibrary.GetNetworkConnectionType();
                n = new Array;
                for (const f of o)
                {
                    var a = {
                        speed: f.Speed,
                        weight: f.Price,
                        originOrder: f.OriginOrder,
                        remainSize: r,
                        fileCount: t,
                        networkType: i === NetworkDefine_1.ENetworkType.Cell ? 1 : 0
                    };
                    a = (0, CdnScoreFormula_1.evalCdnScoreFormulaResult)(e, (0, CdnScoreFormula_1.buildCdnScoreVars)(a));
                    if (void 0 !== a.Error) return a.Error;
                    n.push(
                    {
                        Info: f,
                        Value: a.Value
                    })
                }
                const d = "asc" === e.Order ? 1 : -1;
                n.sort((e, r) => (e.Value - r.Value) * d || e.Info.OriginOrder - r.Info.OriginOrder);
                var l = n.length;
                for (let e = 0; e < l; e++) n[e].Info.EvalPoint = l - e, UrlPrefixSelector.XMS.set(n[e].Info.Address, n[e].Value)
            }
        }
        static GetLastFormulaName()
        {
            return UrlPrefixSelector.QMS
        }
        static GetLastRawValue(e)
        {
            return UrlPrefixSelector.XMS.get(e)
        }
        static GetPrimaryPrefixList()
        {
            return UrlPrefixSelector._Hy(UrlPrefixSelector.mSr), UrlPrefixSelector.mSr
        }
        static GetAllPrefixList(e = !1)
        {
            e && 1 < UrlPrefixSelector.mSr.length && UrlPrefixSelector.mSr.sort((e, r) => r.EvalPoint - e.EvalPoint || e.OriginOrder - r.OriginOrder);
            var r = new Array;
            for (const t of UrlPrefixSelector.mSr) r.push(t.Address);
            return !e && UrlPrefixSelector.IsEvalShuffle() && (0, ProcedureUtil_1.randomArray)(r), r
        }
        static CalculateUrlPoint(e, r)
        {
            return r * UrlPrefixSelector.pSr - e * UrlPrefixSelector.vSr
        }
        static uHy()
        {
            var e = BaseConfigController_1.BaseConfigController.GetCdnEvalCfg();
            if (e) return UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell ? e.Cellular : e.Broadband
        }
        static IsEvalShuffle()
        {
            return UrlPrefixSelector.uHy()?.Shuffle ?? !0
        }
        static GetEvalTime()
        {
            var e = UrlPrefixSelector.uHy()?.EvalTime;
            return void 0 !== e && 0 < e ? e : TEST_TIME
        }
        static GetSkipEvalSizeMb()
        {
            var e = UrlPrefixSelector.uHy()?.SkipSize;
            return void 0 !== e && 0 < e ? e : 0
        }
        static _Hy(e)
        {
            UrlPrefixSelector.IsEvalShuffle() ? (0, ProcedureUtil_1.randomArray)(e) : 1 < e.length && e.sort((e, r) => e.OriginOrder - r.OriginOrder)
        }
    }(exports.UrlPrefixSelector = UrlPrefixSelector).QMS = CdnScoreFormula_1.CLIENT_BUILTIN_CDN_SCORE_FORMULA_NAME;
    UrlPrefixSelector.XMS = new Map;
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
        async StartEvaluatePrefix(r; e = !1; t = void 0)
        {
            if (r.length <= 0) return {
                Complete: !1,
                FileIndex: 0,
                CurrentFileSavedSize: bigIntZero,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0,
                Skipped: !1
            };
            this.ESr = !1, e && (this.SSr = t), 1 < r.length && r.sort((e, r) => e.Size < r.Size ? 1 : e.Size > r.Size ? -1 : 0);
            e = UrlPrefixSelector.GetSkipEvalSizeMb();
            t = r[0].Size;
            if (0 < e && void 0 !== t && t < BigInt(Math.round(e * KB_PER_MB)) * bigIntKb) return l = UE.KuroLauncherLibrary.GetNetworkConnectionType(), LauncherLog_1.LauncherLog.Info("最大文件小于阈值，跳过前缀测速评估", ["network", NetworkDefine_1.ENetworkType[l]], ["skipSizeMb", e], ["maxFileSize", t], ["fileCount", r.length]), (d = new HotPatchLogReport_1.HotPatchLog).s_step_id = "skip_prefixes_evaluate";
            l = {
                Network: "" + NetworkDefine_1.ENetworkType[l],
                SkipSizeMb: e,
                MaxFileSize: t,
                FileCount: r.length
            };
            d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(l), HotPatchLogReport_1.HotPatchLogReport.Report(d),
            {
                Complete: !0,
                FileIndex: 0,
                CurrentFileSavedSize: bigIntZero,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0,
                Skipped: !0
            };
            const o = UrlPrefixSelector.GetPrimaryPrefixList();
            e = new HotPatchLogReport_1.HotPatchLog;
            e.s_step_id = "start_prefixes_evaluate";
            t = {
                success: !0
            };
            const i = [];
            for (const u of o)
            {
                var n = {
                    Address: u.Address,
                    IsEvaluated: u.IsEvaluated,
                    EvalPoint: u.EvalPoint,
                    RemainTime: u.RemainDownloadTime,
                    DownloadSize: u.DownloadedSize,
                    kSpeed: u.Speed
                };
                i.push(n)
            }
            t.info = i;
            e.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport.Report(e);
            var a;
            l = await this.ySr(o, r);
            d = new HotPatchLogReport_1.HotPatchLog;
            e = (d.s_step_id = "end_prefixes_evaluate", () =>
            {
                i.length = 0;
                for (const r of o)
                {
                    var e = {
                        Address: r.Address,
                        IsEvaluated: r.IsEvaluated,
                        EvalPoint: r.EvalPoint,
                        RemainTime: r.RemainDownloadTime,
                        DownloadSize: r.DownloadedSize,
                        kSpeed: r.Speed,
                        price: r.Price,
                        Raw: UrlPrefixSelector.GetLastRawValue(r.Address)
                    };
                    i.push(e)
                }
            });
            if (e(), !l.Complete) return l.FileIndex < r.length ? (t.success = !1; t.info = {
                msg: "evaluate not complete, download neither",
                info: i
            }; d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport.Report(d), LauncherLog_1.LauncherLog.Info("文件未下载完，评估也未完成")) : (t.success = !1; t.info = {
                msg: "evaluate not complete, but download complete",
                info: i
            }; d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport.Report(d), LauncherLog_1.LauncherLog.Info("完成所有文件下载，但是未能完成评估")),
            {
                Complete: !1,
                FileIndex: l.FileIndex,
                CurrentFileSavedSize: l.CurrentFileSavedSize,
                DownloadState: l.DownloadState,
                HttpCode: l.HttpCode,
                Skipped: !1
            };
            let f = bigIntZero;
            l.FileIndex < r.length && (c = r[l.FileIndex].Size ?? bigIntZero; a = l.CurrentFileSavedSize, f += a < c ? c - a : bigIntZero);
            for (let e = l.FileIndex + 1; e < r.length; e++) f += r[e].Size ?? bigIntZero;
            var c = Number(f / bigIntKb);
            return UrlPrefixSelector.Evaluated(c, r.length - l.FileIndex), e();
            t.success = !0;
            t.info = {
                msg: "evaluate complete",
                formula: UrlPrefixSelector.GetLastFormulaName(),
                remainKb: c,
                info: i
            };
            d.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(t), HotPatchLogReport_1.HotPatchLogReport.Report(d),
            {
                Complete: !0,
                FileIndex: l.FileIndex,
                CurrentFileSavedSize: l.CurrentFileSavedSize,
                DownloadState: l.DownloadState,
                HttpCode: l.HttpCode,
                Skipped: !1
            }
        }
        async RequestFiles(t, e, o; r = void 0; i = !1)
        {
            if (t.length <= 0) return {
                Success: !0,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            this.ESr = !1, e && (UrlPrefixSelector.Init(), UrlPrefixSelector.Reset());
            this.SSr = r;
            try
            {
                let e = 0;
                r = !1;
                if (i)
                {
                    var n = await this.StartEvaluatePrefix(t);
                    if (!n.Complete) return n.FileIndex < t.length ?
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
                    r = n.Skipped ?? !1
                }
                var a = UrlPrefixSelector.GetAllPrefixList(i && !r);
                l = (LauncherLog_1.LauncherLog.Info("已完成评估，开始进入正式下载文件列表", ["fileCount", t.length], ["fileIndex", e], ["prefixCount", a.length], ["tryCount", o]), await this.ISr(a, t, o, 0, e));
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
        async RequestFilesWithPrefix(e, r, t; o = void 0)
        {
            if (e.length <= 0) return !0;
            this.ESr = !1;
            this.MSr = new UE.DownloaderProxy;
            this.SSr = o;
            try
            {
                LauncherLog_1.LauncherLog.Info("开始下载文件列表", ["fileCount", e.length], ["fileIndex", 0], ["prefixCount", r.length], ["tryCount", t]);
                var i = await this.ISr(r, e, t, 0, 0);
                return LauncherLog_1.LauncherLog.Info("下载文件列表结束", ["success", i]), i.Success
            }
            catch (e)
            {
                return e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("请求的文件列表异常", e, ["error", e.message]) : LauncherLog_1.LauncherLog.Error("请求的文件列表异常", ["error", e]), !1
            }
        }
        async ySr(e, r; t = 0; o = 0)
        {
            if (e.length <= 1)
            {
                LauncherLog_1.LauncherLog.Info("只有一个前缀不用评估，直接使用这个唯一的前缀", ["prefixCount", e.length], ["prefixIndex", t], ["fileCount", r.length], ["fileIndex", o]);
                const s = {
                    Complete: !0,
                    FileIndex: o,
                    CurrentFileSavedSize: bigIntZero,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                };
                return s
            }
            let i = 0 <= t ? t : 0;
            n = 0 <= o ? o : 0;
            a = bigIntZero;
            for (var l = e.length; i < l; i++)
            {
                var d = e[i];
                if (LauncherLog_1.LauncherLog.Info("开始评估前缀列表", ["prefixCount", e.length], ["prefixIndex", i], ["prefix", d.Address], ["fileCount", r.length], ["fileIndex", n]), !d.IsEvaluated)
                {
                    var f;
                    c = new HotPatchLogReport_1.HotPatchLog;
                    u = (c.s_url_prefix = d.Address; c.s_step_id = "evaluate_prefix", await this.TSr(d.Address, i, r, n, 1, d.RemainDownloadTime, !0, d.DownloadedSize));
                    if (n = u.FileIndex; a = u.CurrentFileSavedSize, !(u.RemainedTime <= 0 || u.FileIndex < r.length && !this.ESr)) return d.DownloadedSize = u.DownloadedSize;
                    d.RemainDownloadTime = u.RemainedTime, LauncherLog_1.LauncherLog.Info("评估前缀列表，当前前缀评估未完成", ["prefixCount", e.length], ["prefixIndex", i], ["prefix", d.Address], ["remainTime", u.RemainedTime], ["downloadSize", u.DownloadedSize], ["fileCount", r.length], ["fileIndex", u.FileIndex]);
                    f = {
                        IsComplete: !1,
                        RemainTime: d.RemainDownloadTime,
                        DownloadSize: d.DownloadedSize
                    };
                    c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(f), HotPatchLogReport_1.HotPatchLogReport.Report(c),
                    {
                        Complete: !1,
                        FileIndex: n,
                        CurrentFileSavedSize: a,
                        DownloadState: u.DownloadState,
                        HttpCode: u.HttpCode
                    };
                    d.DownloadedSize = u.DownloadedSize;
                    f = u.SpendTime <= 0 ? 0 : Number(u.DownloadedSize / bigIntKb) / u.SpendTime;
                    d.Speed = f;
                    d.EvalPoint = UrlPrefixSelector.CalculateUrlPoint(d.Price, f);
                    d.IsEvaluated = !0, LauncherLog_1.LauncherLog.Info("评估前缀列表，当前前缀评估已完成，换下一前缀评估", ["prefix", d.Address], ["point", d.EvalPoint], ["fileCount", r.length], ["fileIndex", u.FileIndex], ["downSize", u.DownloadedSize], ["spendTime", u.SpendTime]);
                    u = {
                        IsComplete: !0,
                        Point: d.EvalPoint,
                        DownloadSize: d.DownloadedSize,
                        Speed: d.Speed
                    };
                    c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(u), HotPatchLogReport_1.HotPatchLogReport.Report(c)
                }
            }
            LauncherLog_1.LauncherLog.Info("评估前缀列表，使用的下标已超出前缀数组长度，评估完成", ["prefixCount", e.length], ["prefixIndex", i], ["fileCount", r.length], ["fileIndex", n]);
            const s = {
                Complete: !0,
                FileIndex: n,
                CurrentFileSavedSize: n < r.length ? a : bigIntZero,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            return s
        }
        async ISr(o, i, n; e = 0; r = 0)
        {
            if (o.length <= 0) return LauncherLog_1.LauncherLog.Error("使用前缀列表下载文件列表出错，传入的前缀数组为空", ["prefixCount", o.length], ["prefixIndex", e], ["fileCount", i.length], ["fileIndex", r], ["tryCount", n]),
            {
                Success: !1,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0
            };
            var a = 0 <= e ? e : 0;
            e = 0 <= r ? r : 0;
            if (a >= o.length) return LauncherLog_1.LauncherLog.Info("使用前缀列表下载文件列表失败，前缀轮询已超出数组长度", ["prefixCount", o.length], ["prefixIndex", a], ["fileCount", i.length], ["fileIndex", e], ["tryCount", n]),
            {
                Success: !1,
                DownloadState: DownloadDefine_1.EDownloadState.None,
                HttpCode: 0
            };
            let l = DownloadDefine_1.EDownloadState.None;
            d = 0;
            var f = o.length;
            c = i.length;
            for (let t = e; t < c; t++)
            {
                var u = i[t];
                let r = !1;
                for (let e = a; e < f; e++)
                {
                    var s = o[e];
                    S = (LauncherLog_1.LauncherLog.Info("开始使用前缀下载单个文件", ["prefixCount", o.length], ["prefixIndex", e], ["prefix", s], ["fileCount", i.length], ["fileIndex", t], ["fileName", u.FileName], ["tryCount", n]), await this.LSr(s, e, u, n, -1, !1));
                    if (S.Complete)
                    {
                        LauncherLog_1.LauncherLog.Info("使用前缀下载单个文件成功", ["prefixIndex", e], ["prefix", s], ["fileIndex", t], ["fileName", u.FileName]);
                        r = !0;
                        break
                    }
                    if (l = S.DownloadState; d = S.HttpCode; S.DownloadState === DownloadDefine_1.EDownloadState.DownloadCanceled) return {
                        Success: !1,
                        DownloadState: l,
                        HttpCode: d
                    };
                    LauncherLog_1.LauncherLog.Info("使用前缀下载单个文件失败，尝试下一个前缀", ["prefixIndex", e + 1], ["prefix", e + 1 >= f ? "" : o[e + 1]], ["fileIndex", t], ["fileName", u.FileName], ["tryCount", n])
                }
                if (!r) return LauncherLog_1.LauncherLog.Error("所有前缀均无法下载该文件", ["fileIndex", t], ["fileName", u.FileName], ["prefixCount", o.length]),
                {
                    Success: !1,
                    DownloadState: l,
                    HttpCode: d
                }
            }
            return {
                Success: !0,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            }
        }
        async TSr(e, r, t, o, i; n = -1; a = !1; l = bigIntZero)
        {
            if (t.length <= 0)
            {
                LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表时，该文件列表为空", ["urlPrefix", e], ["fileCount", t.length], ["downloadedSize", l]);
                const _ = {
                    Complete: !0,
                    SpendTime: 0,
                    RemainedTime: n,
                    DownloadedSize: l,
                    CurrentFileSavedSize: bigIntZero,
                    FileIndex: o,
                    DownloadState: DownloadDefine_1.EDownloadState.Success,
                    HttpCode: 0
                };
                return _
            }
            LauncherLog_1.LauncherLog.Info("开始使用前缀下载文件列表", ["urlPrefix", e], ["fileCount", t.length], ["fileIndex", o], ["tryCount", i], ["tryTime", n], ["bLimitTime", a], ["downloadedSize", l]);
            let d = 0;
            f = l;
            c = n;
            u = o;
            for (var s = t.length; u < s; u++)
            {
                var S = t[u];
                S = await this.LSr(e, r, S, i, c, a);
                if (f += S.DownloadedSize; c = S.RemainedTime, d += S.SpendTime, !S.Complete) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表失败，", ["urlPrefix", e], ["fileCount", t.length], ["fileIndex", u], ["downloadedSize", f]),
                {
                    Complete: !1,
                    SpendTime: d,
                    RemainedTime: S.RemainedTime,
                    DownloadedSize: f,
                    CurrentFileSavedSize: S.CurrentFileSavedSize,
                    FileIndex: u,
                    DownloadState: S.DownloadState,
                    HttpCode: S.HttpCode
                }
            }
            LauncherLog_1.LauncherLog.Info("使用前缀下载文件列表时，该文件列表已全部下载完成", ["urlPrefix", e], ["fileCount", t.length], ["fileIndex", u], ["downloadedSize", f]);
            const _ = {
                Complete: !0,
                SpendTime: d,
                RemainedTime: c,
                DownloadedSize: f,
                CurrentFileSavedSize: bigIntZero,
                FileIndex: u,
                DownloadState: DownloadDefine_1.EDownloadState.Success,
                HttpCode: 0
            };
            return _
        }
        async LSr(t, e, o, i, r, n; a = bigIntZero)
        {
            if (this.ESr) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件，下载被取消", ["urlPrefix", t], ["file", o.FileName], ["tryCount", i], ["downloadedSize", a]),
            {
                Complete: !1,
                SpendTime: 0,
                RemainedTime: r,
                DownloadedSize: a,
                CurrentFileSavedSize: bigIntZero,
                DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                HttpCode: 0
            };
            let l = r;
            d = 0;
            f = a;
            c = bigIntZero;
            u = DownloadDefine_1.EDownloadState.None;
            s = 0;
            for (let r = 0; r < i; r++)
            {
                if (this.ESr) return LauncherLog_1.LauncherLog.Info("使用前缀下载文件，下载被取消(for-trycount)", ["urlPrefix", t], ["file", o.FileName], ["tryCount", i], ["i", r], ["downloadedSize", f]),
                {
                    Complete: !1,
                    SpendTime: d,
                    RemainedTime: l,
                    DownloadedSize: f,
                    CurrentFileSavedSize: c,
                    DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                    HttpCode: 0
                };
                if (n && l <= 0) return {
                    Complete: !1,
                    SpendTime: d,
                    RemainedTime: 0,
                    DownloadedSize: f,
                    CurrentFileSavedSize: c,
                    DownloadState: DownloadDefine_1.EDownloadState.DownloadCanceled,
                    HttpCode: 0
                };
                LauncherLog_1.LauncherLog.Info("开始使用前缀下载文件", ["urlPrefix", t], ["file", o.FileName], ["fileSize", o.Size], ["tryCount", r], ["tryDownloadTime", l], ["bLimitTime", n], ["downloadedSize", f]);
                var S = new HotPatchLogReport_1.HotPatchLog;
                S = (S.s_url_prefix = t; S.i_try_count = r.toString(); S.s_step_id = "prefix_download_file_start"; S.s_file_name = o.FileName, HotPatchLogReport_1.HotPatchLogReport.Report(S), new HotPatchLogReport_1.HotPatchLog);
                _ = (S.s_url_prefix = t; S.i_try_count = r.toString(); S.s_step_id = "prefix_download_file_end"; S.s_file_name = o.FileName,
                {
                    success: !0
                });
                try
                {
                    this.MSr = new UE.DownloaderProxy;
                    this.QSa = !1;
                    var p = await this.DSr(t, e, n, o, n ? l : -1);
                    if (f += p.DownloadedSize; c = p.CurrentFileSavedSize, d += p.SpendTime; l = p.RemainedTime, p.Complete)
                    {
                        LauncherLog_1.LauncherLog.Info("使用前缀下载文件完成", ["urlPrefix", t], ["file", o.FileName], ["fileSize", o.Size], ["RemainedTime", l], ["bLimitTime", n], ["downloadedSize", f]);
                        S.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(S);
                        const x = {
                            Complete: !0,
                            SpendTime: d,
                            RemainedTime: l,
                            DownloadedSize: f,
                            CurrentFileSavedSize: c,
                            DownloadState: p.DownloadState,
                            HttpCode: p.HttpCode
                        };
                        return x
                    }
                    u = p.DownloadState;
                    s = p.HttpCode, LauncherLog_1.LauncherLog.Info("使用前缀下载文件失败", ["urlPrefix", t], ["file", o.FileName], ["fileSize", o.Size], ["RemainedTime", l], ["bLimitTime", n], ["downloadedSize", f]);
                    _.info = {
                        msg: "not complete",
                        info: p
                    };
                    _.success = !1;
                    S.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(S)
                }
                catch (e)
                {
                    e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("使用前缀下载文件出现异常导致下载失败", e, ["urlPrefix", t], ["file", o.FileName], ["fileSize", o.Size], ["error", e.message]) : LauncherLog_1.LauncherLog.Error("使用前缀下载文件出现异常导致下载失败", ["urlPrefix", t], ["file", o.FileName], ["fileSize", o.Size], ["error", e]);
                    _.info = {
                        msg: "download_exception",
                        info: "" + e
                    };
                    _.success = !1;
                    S.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(S);
                    _ = new HotPatchLogReport_1.HotPatchLog;
                    _.s_url_prefix = t;
                    _.i_try_count = r.toString();
                    _.s_step_id = "download_exception";
                    _.s_file_name = o.FileName;
                    _.s_step_result = "" + e, HotPatchLogReport_1.HotPatchLogReport.Report(_)
                }
            }
            const x = {
                Complete: !1,
                SpendTime: d,
                RemainedTime: l,
                DownloadedSize: f,
                CurrentFileSavedSize: c,
                DownloadState: u,
                HttpCode: s
            };
            return x
        }
        async DSr(w, L, e, C, P)
        {
            return new Promise(_ =>
            {
                const p = new Date;
                x = (e, r, t) =>
                {
                    var o;
                    this.SSr && (o = cpp_1.KuroApplication.IsBuildShipping() ? C.HashString : C.FileName; this.SSr(C.FileName, o, e, r, t))
                };
                h = (e, r) =>
                {
                    this.QSa = !0;
                    var t = new Date;
                    o = 7 === e;
                    i = (C.Size && 0n < C.Size && o && x(0n, 0n, C.Size), (0, puerts_1.releaseManualReleaseDelegate)(h), (0, puerts_1.releaseManualReleaseDelegate)(x); this.MSr.UnbindCallback(), 0 <= P);
                    n = 0 < this.MSr.GetTotalDownloadTime() ? this.MSr.GetTotalDownloadTime() : 0;
                    let a = i ? P - n : -1;
                    l = this.MSr.GetReceivedSize();
                    var d = this.MSr.GetSavedSize();
                    f = (1 !== e && 4 !== e && 5 !== e || (a = P; l = bigIntZero), C.Size < bigIntZero && (C.Size = this.MSr.GetContentLength()), LauncherLog_1.LauncherLog.Info("下载任务结束！不一定完成下载，有可能取消了", ["fileName", C.FileName], ["requireFileSize", C.Size], ["savedSize";
this.MSr.GetSavedSize()], ["downloadState", e], ["downloadStateString", DownloadDefine_1.EDownloadState[e]], ["httpState", r]); this.MSr.GetReceivedSize());
                    c = Number(f / 1024n);
                    t = .001 * (t.getTime() - p.getTime());
                    u = new HotPatchLogReport_1.HotPatchLog;
                    s = (u.s_url_prefix = w; u.s_file_name = C.FileName; u.s_step_id = "end_download_file"; u.i_download_state = e.toString(), UE.KuroLauncherLibrary.GetNetworkConnectionType());
                    S = {
                        urlPriority: L,
                        isEvalute: i,
                        httpCode: r,
                        network: "" + NetworkDefine_1.ENetworkType[s],
                        end: "down end."
                    };
                    S = (u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(S); u.s_download_speed = (c / t).toFixed(3) + "KB/s", HotPatchLogReport_1.HotPatchLogReport.Report(u), new HotPatchLogReport_1.HotPatchLog);
                    u = (S.s_step_id = "hp_download_info"; S.i_download_size = 0n < f ? c : 0; S.f_download_spend = t; S.s_url_prefix = w; S.s_file_name = C.FileName,
                    {
                        urlPriority: L,
                        isBgDownload: !1,
                        isEvalute: i,
                        httpCode: r,
                        network: "" + NetworkDefine_1.ENetworkType[s]
                    });
                    f = (S.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(u), HotPatchLogReport_1.HotPatchLogReport.Report(S),
                    {
                        Complete: o,
                        SpendTime: n,
                        RemainedTime: a,
                        DownloadedSize: l,
                        CurrentFileSavedSize: d,
                        DownloadState: e,
                        HttpCode: r
                    });
                    _(f)
                };
                var e = C.SavePath.substr(0, C.SavePath.lastIndexOf("/"));
                r = UE.BlueprintPathsLibrary.DirectoryExists(e);
                e = (r || UE.KuroLauncherLibrary.MakeDirectory(e), r && C.Size === bigIntZero && UE.BlueprintPathsLibrary.FileExists(C.SavePath + exports.DOWNLOAD_SUFFIX) && (LauncherLog_1.LauncherLog.Info("未知文件大小的，删除之前下载的临时文件"), UE.KuroLauncherLibrary.DeleteFile(C.SavePath + exports.DOWNLOAD_SUFFIX)), new HotPatchLogReport_1.HotPatchLog);
                r = (e.s_url_prefix = w; e.s_step_id = "start_download_file"; e.s_file_name = C.FileName, UE.KuroLauncherLibrary.GetNetworkConnectionType());
                r = {
                    network: "" + NetworkDefine_1.ENetworkType[r]
                };
                r = (e.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(e), w + C.Url);
                LauncherLog_1.LauncherLog.Info("开始下载", ["url", r], ["savePath", C.SavePath]);
                this.MSr.SetProgressCallback((0, puerts_1.toManualReleaseDelegate)(x));
                this.MSr.SetCompleteCallback((0, puerts_1.toManualReleaseDelegate)(h));
                this.MSr.Start(w + C.Url, C.SavePath, exports.DOWNLOAD_SUFFIX, C.Size, P, !1, C.bUseDownloadCache, C.HashString, TIME_OUT, BaseConfigController_1.BaseConfigController.IsUseNewHttpTimer())
            })
        }
    }
    exports.UrlPrefixDownload = UrlPrefixDownload;
    //# sourceMappingURL=UrlPrefixDownload.js.map
