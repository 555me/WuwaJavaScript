"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotPatchKuroSdk = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    PlatformSdkManagerNew_1 = require("../Platform/PlatformSdk/PlatformSdkManagerNew"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    HotPatchKuroTdm_1 = require("./HotPatchKuroTdm"),
    LauncherSdk_1 = require("./LauncherSdk"),
    SdkReportData_1 = require("./SdkReportData"),
    USESDK = "1";
class HotPatchKuroSdk {
    static GetIfGlobalSdk() {
        return "CN" !== BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea")
    }
    static CanUseSdk() {
        return !(!UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") || BaseConfigController_1.BaseConfigController
            .GetPublicValue("UseSDK") !== USESDK)
    }
    static Init() {
        LauncherSdk_1.LauncherSdk.Init(), this.CanUseSdk() ? this.qSr = new Promise(t => {
            UE.KuroLauncherLibrary.IsFirstIntoLauncher() ? (this.GSr(t), this.ReportEvent(SdkReportData_1
                .HotPatchReportData.CreateData(0, void 0))) : t()
        }) : HotPatchKuroTdm_1.HotPatchKuroTdm.Init()
    }
    static GSr(e) {
        if (this.CanUseSdk())
            if (UE.KuroSDKManager.Start(), UE.KuroSDKManager.GetSdkInitState()) LauncherLog_1.LauncherLog.Info(
                "SDK初始化已完成，无需再次初始化"), HotPatchKuroTdm_1.HotPatchKuroTdm.Init(), e?.();
            else {
                const r = t => {
                    UE.KuroSDKManager.Get()
                        .InitDelegate.Remove(r), LauncherLog_1.LauncherLog.Debug("SDK初始化完成"), HotPatchKuroTdm_1
                        .HotPatchKuroTdm.Init(), e?.()
                };
                UE.KuroSDKManager.Get()
                    .InitDelegate.Add(r), UE.KuroSDKManager.DoInitSdkProcedure(), UE.KuroSDKManager.Get()
                    .ExitDelegate.Clear(), UE.KuroSDKManager.Get()
                    .ExitDelegate.Add(() => {
                        LauncherLog_1.LauncherLog.Debug(
                                "HotPatchKuroSdk KuroSDKManager.Get()!.ExitDelegate Call"), cpp_1
                            .KuroApplication.ExitWithReason(!1, "SDK")
                    })
            }
        else e?.()
    }
    static ReportEvent(t) {
        t && this.CanUseSdk() && this.NSr(t)
    }
    static async NSr(t) {
        "" !== t.GetEventName() && (this.qSr && await this.qSr, UE.KuroSDKManager.LogMarketingEvent(t
            .GetReportString()))
    }
    static GetChannelId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .GetChannelId() : this.CanUseSdk() ? UE.KuroSDKManager.GetChannelId() : ""
    }
    static GetPackageId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .GetPackageId() : HotPatchKuroSdk.CanUseSdk() ? UE.KuroSDKManager.GetPackageId() : ""
    }
}(exports.HotPatchKuroSdk = HotPatchKuroSdk)
.qSr = void 0;
//# sourceMappingURL=HotPatchKuroSdk.js.map
