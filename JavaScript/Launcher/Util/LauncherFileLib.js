"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherFileLib = void 0;
const UE = require("ue");
BaseDefine_1 = require("../BaseConfig/BaseDefine");
LauncherEnum_1 = require("../Define/LauncherEnum");
LauncherLog_1 = require("./LauncherLog");
LauncherStorageLib_1 = require("./LauncherStorageLib");
class LauncherFileLib
{
    static ClearOldPackageResDir(r = "")
    {
        var e, a;
        i = UE.KuroLauncherLibrary.GetAppVersion();
        n = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/";
        o = UE.KuroStaticLibrary.GetDirectories(n);
        let u = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadConfig, "");
        LauncherLog_1.LauncherLog.Info("pre download record", ["preVer", u]), u && ([, e] = BaseDefine_1.VersionInfo.TryParse(i), [, a] = BaseDefine_1.VersionInfo.TryParse(u), BaseDefine_1.VersionInfo.LessThanOrEqual(a, e)) && (u = "", LauncherLog_1.LauncherLog.Info("pre download record is <= appVer, preVer reset.", ["appVer", i], ["preVer", u]));
        var L = o.Num();
        for (let e = 0; e < L; e++)
        {
            var c = o.Get(e);
            c === i || "Video" === c || u && c === u || r && c === r || (UE.KuroLauncherLibrary.DeleteDirectory(n + c); LauncherFileLib.HadDeletion = !0)
        }
    }
    static ClearResDirs(r, a)
    {
        var i = UE.KuroStaticLibrary.GetDirectories(r);
        n = i.Num();
        for (let e = 0; e < n; e++)
        {
            var o = i.Get(e);
            a.has(o) || (UE.KuroLauncherLibrary.DeleteDirectory(r + o); LauncherFileLib.HadDeletion = !0)
        }
    }
    static RemoveDownloadFile(e)
    {
        e && UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e);
        var r = e + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX;
        e && UE.BlueprintPathsLibrary.FileExists(r) && UE.KuroLauncherLibrary.DeleteFile(r)
    }
}(exports.LauncherFileLib = LauncherFileLib).HadDeletion = !1;
//# sourceMappingURL=LauncherFileLib.js.map
