"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherFileLib = void 0;
const UE = require("ue"),
    BaseDefine_1 = require("../BaseConfig/BaseDefine"),
    LauncherEnum_1 = require("../Define/LauncherEnum"),
    LauncherLog_1 = require("./LauncherLog"),
    LauncherStorageLib_1 = require("./LauncherStorageLib");
class LauncherFileLib {
    static ClearOldPackageResDir(r = "") {
        var e, a, i = UE.KuroLauncherLibrary.GetAppVersion(),
            o = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/",
            n = UE.KuroStaticLibrary.GetDirectories(o);
        let u = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1
            .ELauncherStorageDeviceKey.PreDownloadConfig, "");
        LauncherLog_1.LauncherLog.Info("pre download record", ["preVer", u]), u && ([, e] = BaseDefine_1.VersionInfo
            .TryParse(i), [, a] = BaseDefine_1.VersionInfo.TryParse(u), BaseDefine_1.VersionInfo
            .LessThanOrEqual(a, e)) && (u = "", LauncherLog_1.LauncherLog.Info(
            "pre download record is <= appVer, preVer reset.", ["appVer", i], ["preVer", u]));
        var s = n.Num();
        for (let e = 0; e < s; e++) {
            var c = n.Get(e);
            c === i || "Video" === c || u && c === u || r && c === r || UE.KuroLauncherLibrary.DeleteDirectory(o +
                c)
        }
    }
    static ClearResDirs(r, a) {
        var i = UE.KuroStaticLibrary.GetDirectories(r),
            o = i.Num();
        for (let e = 0; e < o; e++) {
            var n = i.Get(e);
            a.has(n) || UE.KuroLauncherLibrary.DeleteDirectory(r + n)
        }
    }
    static RemoveDownloadFile(e) {
        e && UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e);
        var r = e + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX;
        e && UE.BlueprintPathsLibrary.FileExists(r) && UE.KuroLauncherLibrary.DeleteFile(r)
    }
}
exports.LauncherFileLib = LauncherFileLib;
//# sourceMappingURL=LauncherFileLib.js.map
