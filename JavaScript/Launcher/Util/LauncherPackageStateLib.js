"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherPackageStateLib = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LauncherDeviceTierLib_1 = require("./LauncherDeviceTierLib");
LauncherLog_1 = require("./LauncherLog");
LauncherStorageLib_1 = require("./LauncherStorageLib");
SCHEMA_VERSION = 1;
STATE_DIRECTORY = "LauncherBridge";
STATE_FILE_NAME = "PackageState.json";
class LauncherPackageStateLib
{
    static GetCommandLinePackageType()
    {
        var e = UE.KismetSystemLibrary.GetCommandLine();
        e = /(?:^|\s)-krpkg=(?<packageValue>\S+)/i.exec(e);
        if (!e) return 0;
        var a = (e.groups?.packageValue ?? "").replace(/^['"]+|['"]+$/g, "");
        switch (a.toLowerCase())
        {
            case "max":
                return 1;
            case "min":
                return 2;
            default:
                return LauncherLog_1.LauncherLog.Warn("GetCommandLinePackageType-无法识别的包体类型参数", ["krpkg", a]), 0
        }
    }
    static GetSavedPackageType(e)
    {
        if (e === LauncherDeviceTierLib_1.ETier.None)
        {
            const a = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 0);
            return 1 === a || 2 === a ? a : 0
        }
        if (!LauncherPackageStateLib.HWM(e)) return 0;
        const a = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSavedString(LauncherPackageStateLib.jWM(e));
        var r;
        t = void 0 === a ? 0 : Number(a);
        return 1 === t || 2 === t ? t : (t = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier, LauncherDeviceTierLib_1.ETier.None); r = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, 0), t !== e || 1 !== r && 2 !== r ? 0 : (LauncherPackageStateLib.SetSavedPackageType(e, r), r))
    }
    static SetSavedPackageType(e, a)
    {
        return LauncherPackageStateLib.$WM(a) ? e === LauncherDeviceTierLib_1.ETier.None ? (LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType, a), !0) : LauncherPackageStateLib.HWM(e) ? LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString(LauncherPackageStateLib.jWM(e), a.toString()) : (LauncherLog_1.LauncherLog.Error("Optional package 拒绝记录非法档位包体类型", ["tier", e], ["packageType", a]), !1) : (LauncherLog_1.LauncherLog.Error("Optional package 拒绝记录非法档位包体类型", ["tier", e], ["packageType", a]), !1)
    }
    static ClearSavedPackageTypes()
    {
        for (const e of [LauncherDeviceTierLib_1.ETier.SD, LauncherDeviceTierLib_1.ETier.HD, LauncherDeviceTierLib_1.ETier.UHD]) LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSavedString(LauncherPackageStateLib.jWM(e));
        LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType)
    }
    static SetPackageType(e, a)
    {
        return LauncherPackageStateLib.HWM(e) ? 1 !== a && 2 !== a ? (LauncherLog_1.LauncherLog.Error("Optional package 拒绝记录非法包体类型", ["packageType", a]), !1) : LauncherPackageStateLib.WWM(e, a) : (LauncherLog_1.LauncherLog.Error("Optional package 拒绝同步非法资源档位", ["tier", e]), !1)
    }
    static HWM(e)
    {
        return e === LauncherDeviceTierLib_1.ETier.SD || e === LauncherDeviceTierLib_1.ETier.HD || e === LauncherDeviceTierLib_1.ETier.UHD
    }
    static $WM(e)
    {
        return 1 === e || 2 === e
    }
    static jWM(e)
    {
        return "SelectedMaxOrMinPackType_" + (0, LauncherDeviceTierLib_1.TierToLabel)(e)
    }
    static KWM()
    {
        return "" + UE.KuroLauncherLibrary.GameSavedDir() + STATE_DIRECTORY + "/" + STATE_FILE_NAME
    }
    static WWM(a, r)
    {
        var t = "" + UE.KuroLauncherLibrary.GameSavedDir() + STATE_DIRECTORY;
        i = LauncherPackageStateLib.KWM();
        c = t + `/${STATE_FILE_NAME}.${UE.KismetGuidLibrary.NewGuid().ToString()}.tmp`;
        try
        {
            if (!UE.KuroStaticLibrary.MakeDirectory(t, !0)) throw new Error("MakeDirectory failed: " + t);
            var L, n;
            u = 1 === r ? "max" : "min";
            let e = {
                schemaVersion: SCHEMA_VERSION,
                tiers:
                {}
            };
            (e = UE.BlueprintPathsLibrary.FileExists(i) && (L = (0, puerts_1.$ref)(void 0), UE.KuroStaticLibrary.LoadFileToString(L, i)) && (n = JSON.parse((0, puerts_1.$unref)(L))).schemaVersion === SCHEMA_VERSION && n.tiers ? n : e).tiers[(0, LauncherDeviceTierLib_1.TierToLabel)(a)] = {
                packageType: u,
                updatedAtUtc: (new Date).toISOString()
            };
            var g = JSON.stringify(e);
            if (!UE.KuroStaticLibrary.SaveStringToFile(g, c)) throw new Error("SaveStringToFile failed: " + c);
            if (UE.KuroLauncherLibrary.MoveFile(i, c)) return LauncherLog_1.LauncherLog.Info("Optional package 已同步启动器包体状态", ["tier", (0, LauncherDeviceTierLib_1.TierToLabel)(a)], ["packageType", r], ["path", i]), !0;
            throw new Error(`MoveFile failed: ${c} -> ` + i)
        }
        catch (e)
        {
            return LauncherLog_1.LauncherLog.ErrorWithStack("Optional package 同步启动器包体状态失败", e, ["packageType", r], ["path", i]), !1
        }
        finally
        {
            UE.BlueprintPathsLibrary.FileExists(c) && !UE.KuroStaticLibrary.DeleteFile(c) && LauncherLog_1.LauncherLog.Warn("Optional package 清理启动器状态临时文件失败", ["path", c])
        }
    }
}
exports.LauncherPackageStateLib = LauncherPackageStateLib;
//# sourceMappingURL=LauncherPackageStateLib.js.map
