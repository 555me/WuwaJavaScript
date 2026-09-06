"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplashRegionBlockLib = void 0;
const BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
SplashRegionBlockConfig_1 = require("../Define/SplashRegionBlockConfig");
LauncherHttp_1 = require("../LauncherHttp");
LauncherLog_1 = require("./LauncherLog");
LauncherStorageLib_1 = require("./LauncherStorageLib");
COUNTRY_CODE_LENGTH = 2;
CHAR_CODE_UPPER_A = 65;
CHAR_CODE_UPPER_Z = 90;
class SplashRegionBlockLib
{
    static Initialize()
    {
        SplashRegionBlockLib.IC || (SplashRegionBlockLib.IC = !0, SplashRegionBlockLib.l0v() && SplashRegionBlockLib._0v())
    }
    static async PrepareAsync()
    {
        try
        {
            var o, e;
            SplashRegionBlockLib.IC && SplashRegionBlockLib.l0v() && (o = Math.floor(Date.now() / 1e3), void 0 !== SplashRegionBlockLib.u0v && o - SplashRegionBlockLib.c0v < SplashRegionBlockConfig_1.SplashRegionBlockConfig.CacheTtlSecs || void 0 !== (e = await SplashRegionBlockLib.d0v()) && SplashRegionBlockLib.m0v(e, Math.floor(Date.now() / 1e3)))
        }
        catch (o)
        {
            LauncherLog_1.LauncherLog.ErrorWithStack("[SplashRegionBlock]PrepareAsync 异常", o)
        }
    }
    static ShouldBlockPhaseOne()
    {
        var o, e;
        return !(!SplashRegionBlockLib.IC || !SplashRegionBlockLib.l0v()) && (void 0 === (o = SplashRegionBlockLib.u0v) ? (e = SplashRegionBlockConfig_1.SplashRegionBlockConfig.FallbackBlockOnFailure, LauncherLog_1.LauncherLog.Warn("[SplashRegionBlock]无 Region, 走兜底", ["fallback", e]), e) : (e = SplashRegionBlockConfig_1.SplashRegionBlockConfig.BlockedRegions.includes(o), LauncherLog_1.LauncherLog.Info("[SplashRegionBlock]", ["region", o], ["blocked", e]), e))
    }
    static l0v()
    {
        return !(!SplashRegionBlockConfig_1.SplashRegionBlockConfig.Enabled || !SplashRegionBlockLib.g0v() && !SplashRegionBlockLib.f0v())
    }
    static f0v()
    {
        return "CN" !== BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea")
    }
    static g0v()
    {
        return SplashRegionBlockConfig_1.SplashRegionBlockConfig.TestMode
    }
    static _0v()
    {
        var o;
        e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SplashRegionBlockRegion, "") ?? "";
        !SplashRegionBlockLib.C0v(e) || (o = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SplashRegionBlockTimestampSecs, 0) ?? 0) <= 0 || (SplashRegionBlockLib.u0v = e; SplashRegionBlockLib.c0v = o)
    }
    static m0v(o, e)
    {
        SplashRegionBlockLib.u0v = o;
        SplashRegionBlockLib.c0v = e, LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SplashRegionBlockRegion, o), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SplashRegionBlockTimestampSecs, e)
    }
    static async d0v()
    {
        var o = SplashRegionBlockConfig_1.SplashRegionBlockConfig.TestForcedRegion.toUpperCase();
        if (SplashRegionBlockLib.g0v() && SplashRegionBlockLib.C0v(o)) return o;
        for (const i of SplashRegionBlockConfig_1.SplashRegionBlockConfig.GeoIpProviders)
        {
            var e = await SplashRegionBlockLib.p0v(i);
            if (void 0 !== e) return LauncherLog_1.LauncherLog.Info("[SplashRegionBlock]查询成功", ["provider", i.Name], ["region", e]), e
        }
        LauncherLog_1.LauncherLog.Warn("[SplashRegionBlock]查询失败, 所有 Provider 均未返回有效国家码")
    }
    static async p0v(o)
    {
        var e = await LauncherHttp_1.LauncherHttp.GetAsync(o.Url, new Map, SplashRegionBlockConfig_1.SplashRegionBlockConfig.RequestTimeoutSecs);
        if (e.Success)
        {
            var i = o.CountryRegex.exec(e.Data);
            if (i) return i = (i.groups?.code ?? "").toUpperCase(), SplashRegionBlockLib.C0v(i) ? i : void 0;
            LauncherLog_1.LauncherLog.Warn("[SplashRegionBlock]Provider 响应未匹配", ["provider", o.Name])
        }
        else LauncherLog_1.LauncherLog.Warn("[SplashRegionBlock]Provider HTTP 失败", ["provider", o.Name], ["code", e.Code])
    }
    static C0v(e)
    {
        if (e.length !== COUNTRY_CODE_LENGTH) return !1;
        for (let o = 0; o < e.length; o++)
        {
            var i = e.charCodeAt(o);
            if (i < CHAR_CODE_UPPER_A || i > CHAR_CODE_UPPER_Z) return !1
        }
        return !0
    }
}(exports.SplashRegionBlockLib = SplashRegionBlockLib).IC = !1;
SplashRegionBlockLib.u0v = void 0;
SplashRegionBlockLib.c0v = 0;
//# sourceMappingURL=SplashRegionBlockLib.js.map
