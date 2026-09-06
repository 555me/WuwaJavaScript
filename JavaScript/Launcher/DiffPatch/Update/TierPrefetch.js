"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TierPrefetch = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload");
UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest");
RemoteConfig_1 = require("../../RemoteConfig");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherLog_1 = require("../../Util/LauncherLog");
ResPackageInfo_1 = require("../Data/ResPackageInfo");
DiffUpdate_1 = require("./DiffUpdate");
class TierPrefetch
{
    static async FetchTierConfig(e)
    {
        var r = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${ResPackageInfo_1.ResPackageInfo.GetPlatformName()}/config_${e.toLowerCase()}.json`;
        let i = void 0;
        for (const n of UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList())
        {
            var o, t;
            a = await (0, UrlPrefixHttpRequest_1.httpRequest)(n + r);
            200 === a.Code && (o = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(a.Result, o) && "number" == typeof (t = new RemoteConfig_1.RemoteVersionConfig(JSON.parse((0, puerts_1.$unref)(o)))).UpdateTime && (void 0 === i || i.UpdateTime < t.UpdateTime)) && (i = t)
        }
        return i
    }
    static async CalcTierDownloadSize(r)
    {
        if (!r) return 0n;
        try
        {
            var e = (0, LauncherDeviceTierLib_1.LabelToTier)(r);
            if (e !== LauncherDeviceTierLib_1.ETier.None && e === RemoteConfig_1.RemoteInfo.ActiveTier)
            {
                let e = 0n;
                r = 0n;
                for (const _ of ResPackageInfo_1.ResPackageInfo.GetAllTierInfos())
                {
                    var [i, o] = _.CalculateSavedSizeAndTotalSize();
                    e += i, r += o
                }
                return r > e ? r - e : 0n
            }
            var t, a, n, f, c;
            u = RemoteConfig_1.RemoteInfo.NewTierConfig.get(e) ?? await TierPrefetch.FetchTierConfig(r);
            return u && u.PackageVersion === RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion ? (t = ResPackageInfo_1.ResPackageInfo.BuildTierPacks(u, r), 0 < (n = await (a = new DiffUpdate_1.DiffUpdate(t, new UrlPrefixDownload_1.UrlPrefixDownload, void 0, void 0)).HasContentOnRemote()).length && !await a.DownloadManifests(n) ? (LauncherLog_1.LauncherLog.Warn("目标档位清单下载失败，下载大小按0处理", ["tier", r]), 0n) : await a.ResolveManifests() ? ([, , , , f, c] = await a.AnalyzeRequireFiles(DiffUpdate_1.EUpdateMode.Diff), f < c ? c - f : 0n) : (LauncherLog_1.LauncherLog.Warn("目标档位清单解析失败，下载大小按0处理", ["tier", r]), 0n)) : (LauncherLog_1.LauncherLog.Warn("目标档位配置拉取失败或母包版本不一致，下载大小按0处理", ["tier", r]), 0n)
        }
        catch (e)
        {
            return e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("计算目标档位下载大小异常", e) : LauncherLog_1.LauncherLog.Error("计算目标档位下载大小异常", ["tier", r]), 0n
        }
    }
}
exports.TierPrefetch = TierPrefetch;
//# sourceMappingURL=TierPrefetch.js.map
