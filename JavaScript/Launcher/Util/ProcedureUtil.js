"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.randomArray = exports.isFirstTimeUpdateForPackage = exports.whetherRepeatDoOnFailed = exports
    .whetherRepeatDoOnFailedAsync = void 0;
const BaseDefine_1 = require("../BaseConfig/BaseDefine"),
    LauncherEnum_1 = require("../Define/LauncherEnum"),
    RemoteConfig_1 = require("../RemoteConfig"),
    LauncherStorageLib_1 = require("./LauncherStorageLib"),
    LauncherLog_1 = require("./LauncherLog");
async function whetherRepeatDoOnFailedAsync(e, r, a = !1) {
    let o = await e()
        .catch(e => {
            LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
        }),
        n = !o || !o.Success;
    for (; n;) try {
        o = await r(o ? o.Others : void 0, e)
    } catch (e) {
        LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
    } finally {
        n = !(a || o && o.Success)
    }
}
async function whetherRepeatDoOnFailed(r, a, o = !1) {
    let n = void 0;
    try {
        n = r()
    } catch (e) {
        LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
    } finally {
        let e = !n || !n.Success;
        for (; e;) try {
            n = await a(n ? n.Others : void 0, r)
        } catch (e) {
            LauncherLog_1.LauncherLog.ErrorWithStack(e instanceof Error ? e.message : e, e)
        } finally {
            e = !(o || n && n.Success)
        }
    }
}

function isFirstTimeUpdateForPackage() {
    var e, r, a, o, n, t = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1
        .ELauncherStorageDeviceKey.PatchVersion, "");
    return void 0 === t || "" === t || (e = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo?.NewConfig :
            RemoteConfig_1.RemoteInfo?.Config)
        ?.PackageVersion, [r, a] = BaseDefine_1.VersionInfo.TryParse(t), [o, n] = BaseDefine_1.VersionInfo.TryParse(
            e), r && o ? n.Major > a.Major || n.Minor > a.Minor : (LauncherLog_1.LauncherLog.Error(
            "package version is invalid", ["localVer", t], ["remoteVer", e]), !1))
}

function randomArray(r) {
    for (let e = r.length - 1; 0 <= e; e--) {
        var a, o;
        0 < e && (a = Math.floor(Math.random() * (e + 1))) !== e && (o = r[a], r[a] = r[e], r[e] = o)
    }
}
exports.whetherRepeatDoOnFailedAsync = whetherRepeatDoOnFailedAsync, exports.whetherRepeatDoOnFailed =
    whetherRepeatDoOnFailed, exports.isFirstTimeUpdateForPackage = isFirstTimeUpdateForPackage, exports.randomArray =
    randomArray;
//# sourceMappingURL=ProcedureUtil.js.map
