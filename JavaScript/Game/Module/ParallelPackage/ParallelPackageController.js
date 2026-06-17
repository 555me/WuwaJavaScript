"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ParallelPackageController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Json_1 = require("../../../Core/Common/Json"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Http_1 = require("../../../Core/Http/Http"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    PackageUpdateController_1 = require("../../../Launcher/PackageUpdate/PackageUpdateController"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LogReportController_1 = require("../LogReport/LogReportController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine");
class ParallelPackageController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.zUd(), !0
    }
    static TestParallelPackage() {
        this.GmTest = !0, BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            .ParallelPackageDescUrl = {
                MainUrl: "https://gm-test.aki-game.com/force_update/OptionalUpdate.json",
                SubUrl: "https://gm-test.aki-game.com/force_update/OptionalUpdate.json"
            }, this.zUd()
    }
    static zUd() {
        var e = UE.KuroLauncherLibrary.GetAppParallel();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "InitParallelPackageConfig", ["parallelName",
            e]), this.JUd(!1, this.ZUd)
    }
    static Nrd(e, o, a = 0) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "InitParallelPackageConfig", ["url", e]), Http_1
            .Http.Get(e, void 0, (e, a, r) => {
                o(!(!e || 200 !== a), a, r)
            })
    }
    static JUd(o, t) {
        let l;
        l = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            .ParallelPackageDescUrl ? o ? BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            .ParallelPackageDescUrl.MainUrl : BaseConfigController_1.BaseConfigController
            .GetCdnReturnConfigInfo()
            .ParallelPackageDescUrl.SubUrl : "", this.Nrd(l, (e, a, r) => {
                e ? t(e, r) : o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                    "InitParallelPackageConfig", ["Failed to get parallel package config", l]), t(e,
                    r)) : this.JUd(!0, t)
            })
    }
    static oxd() {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .ParallelPackageVersion);
        return void 0 === e ? "" : e
    }
    static CheckParallelPackageWithCache() {
        var e;
        return !!this.GmTest || !this.nxd && (e = this.oxd(), this.axd() !== e) && this.CheckParallelPackage()
    }
    static CheckParallelPackage() {
        var e, a, r;
        return !(!Info_1.Info.IsMobilePlatform() || void 0 === this.Lo || !(e = this.sxd()) || (a = e
            .parentVersion, e = e.childVersion, r = UE.KuroLauncherLibrary.GetAppVersion(), this.Nnm(
            a) !== this.Nnm(r)) || (a = Number(e), r = Number(UE.KuroLauncherLibrary
        .GetAppChangeList()), isNaN(a)) || isNaN(r)) && r < a
    }
    static Nnm(e) {
        var a = e.split(".");
        return 2 <= a.length ? a[0] + "." + a[1] : e
    }
    static hxd(e) {
        var a = this.Lo.languageConfig;
        return void 0 === a || void 0 === (a = a[e]) ? "" : a.content
    }
    static lxd(e) {
        var a = this.Lo.languageConfig;
        return void 0 === a || void 0 === (a = a[e]) ? "" : a.title
    }
    static axd() {
        var e = this.sxd();
        return void 0 === e ? "" : e.parentVersion + "_" + e.childVersion
    }
    static sxd() {
        if (void 0 !== this.Lo && void 0 !== this.Lo.version) {
            var e = PublicUtil_1.PublicUtil.OverridePackageId ?? ControllerHolder_1.ControllerHolder
                .KuroSdkController.GetPackageId();
            for (const a of this.Lo.packageConfig ?? [])
                if (a.packageId === e) return a
        }
    }
    static TryShowParallelPackageUpdateConfirmBox(o) {
        if (this.CheckParallelPackageWithCache()) {
            this.nxd = !0;
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(373),
                l = LanguageSystem_1.LanguageSystem.PackageLanguage;
            let e = this.lxd(l),
                a = this.hxd(l),
                r = ("" === e && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        "ParallelPackageUpdateDefaultTitle") ?? ""), "" === a && (a = MultiTextLang_1
                        .configMultiTextLang.GetLocalTextNew("ParallelPackageUpdateDefaultDesc") ?? ""), t
                    .SetTitle(e), t.SetTextArgs(a), t.HasToggle = !0, !(t.ToggleTextKey =
                        "ParallelPackageVersionTip"));
            t.SetToggleFunction(e => {
                r = e
            }), t.CanExecuteCloseFunc = e => 2 !== e, t.FunctionMap.set(2, () => {
                PackageUpdateController_1.PackageUpdateController.TryOpenParallelPackageUpdateUrl();
                var e = 0 === o ? 1 : 3,
                    a = new LogReportDefine_1.ParallelDownloadConfirmBoxOperation;
                a.i_type = e, LogReportController_1.LogReportController.LogReport(a)
            }), t.FunctionMap.set(1, () => {
                var e = new LogReportDefine_1.ParallelDownloadConfirmBoxOperation;
                e.i_type = 2, LogReportController_1.LogReportController.LogReport(e)
            }), t.SetCloseFunction(() => {
                var e;
                r && (e = this.axd(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1
                    .ELocalStorageGlobalKey.ParallelPackageVersion, e))
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t), 0 === o && (
                l = new LogReportDefine_1.AutoShowParallelDownloadConfirmBox, LogReportController_1
                .LogReportController.LogReport(l))
        }
    }
}
exports.ParallelPackageController = ParallelPackageController, (_a = ParallelPackageController)
    .GmTest = !1, ParallelPackageController.Lo = void 0, ParallelPackageController.nxd = !1, ParallelPackageController
    .ZUd = (e, a) => {
        e ? _a.Lo = Json_1.Json.Parse(a) : Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
            "InitParallelPackageConfig fail", [a, BaseConfigController_1.BaseConfigController
                .GetCdnReturnConfigInfo()
                .ParallelPackageDescUrl
            ])
    };
//# sourceMappingURL=ParallelPackageController.js.map
