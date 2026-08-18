"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.randomArray = exports.isFirstTimeUpdateForPackage = exports.whetherRepeatDoOnFailed = exports.whetherRepeatDoOnFailedAsync = void 0;
const BaseDefine_1 = require("../BaseConfig/BaseDefine");
LauncherEnum_1 = require("../Define/LauncherEnum");
RemoteConfig_1 = require("../RemoteConfig");
LauncherStorageLib_1 = require("./LauncherStorageLib");
LauncherLog_1 = require("./LauncherLog");
NearbyQuitGate_1 = require("./NearbyQuitGate");
async function whetherRepeatDoOnFailedAsync(e, a; r = !1)
{
    await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending();
    let t = await e().catch(e =>
    {
        LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
    });
    i = !t || !t.Success;
    for (; i;)
    {
        await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending();
        try
        {
            t = await a(t ? t.Others : void 0, e)
        }
        catch (e)
        {
            LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
        }
        finally
        {
            i = !(r || t && t.Success)
        }
    }
}
async function whetherRepeatDoOnFailed(a, r; t = !1)
{
    await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending();
    let i = void 0;
    try
    {
        i = a()
    }
    catch (e)
    {
        LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
    }
    finally
    {
        let e = !i || !i.Success;
        for (; e;)
        {
            await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending();
            try
            {
                i = await r(i ? i.Others : void 0, a)
            }
            catch (e)
            {
                LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
            }
            finally
            {
                e = !(t || i && i.Success)
            }
        }
    }
}

function isFirstTimeUpdateForPackage()
{
    var e, a, r, t, i;
    o = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, "");
    return void 0 === o || "" === o || (e = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo?.NewConfig : RemoteConfig_1.RemoteInfo?.Config)?.PackageVersion, [a, r] = BaseDefine_1.VersionInfo.TryParse(o), [t, i] = BaseDefine_1.VersionInfo.TryParse(e), a && t ? i.Major > r.Major || i.Minor > r.Minor : (LauncherLog_1.LauncherLog.Error("package version is invalid", ["localVer", o], ["remoteVer", e]), !1))
}

function randomArray(a)
{
    for (let e = a.length - 1; 0 <= e; e--)
    {
        var r, t;
        0 < e && (r = Math.floor(Math.random() * (e + 1))) !== e && (t = a[r], a[r] = a[e], a[e] = t)
    }
}
exports.whetherRepeatDoOnFailedAsync = whetherRepeatDoOnFailedAsync;
exports.whetherRepeatDoOnFailed = whetherRepeatDoOnFailed;
exports.isFirstTimeUpdateForPackage = isFirstTimeUpdateForPackage;
exports.randomArray = randomArray;
//# sourceMappingURL=ProcedureUtil.js.map
