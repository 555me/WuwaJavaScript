"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    LauncherConfigLib_1 = require("./Define/LauncherConfigLib"),
    HotPatch_1 = require("./HotPatch"),
    HotPatchLogReport_1 = require("./HotPatchLogReport"),
    InputDevice_1 = require("./InputDevice/InputDevice"),
    CloudGameManagerLauncher_1 = require("./Platform/CloudGameManagerLauncher"),
    AppUtil_1 = require("./Update/AppUtil"),
    LauncherGameSettingLib_1 = require("./Util/LauncherGameSettingLib"),
    LauncherLanguageLib_1 = require("./Util/LauncherLanguageLib"),
    LauncherLog_1 = require("./Util/LauncherLog"),
    LauncherResourceLib_1 = require("./Util/LauncherResourceLib"),
    LauncherStorageLib_1 = require("./Util/LauncherStorageLib");

function checkAndLaunchCs(e) {
    var r = UE.KuroStaticLibrary.IsEditor(e),
        a = UE.CSharpBlueprintFunctionLibrary.HasEnableCSharpEnv();
    return LauncherLog_1.LauncherLog.Info("ts launch called, enableCsEnv: " + a + ", isEditor: " + r), !r && !!a && (UE
        .CSharpBlueprintFunctionLibrary.HasCSharpEnvironmentInitialized() || (LauncherLog_1.LauncherLog.Info(
                "ts launch called, InitializeMonoEnvironment"), UE.CSharpBlueprintFunctionLibrary
            .InitializeMonoEnvironment()), LauncherLog_1.LauncherLog.Info("ts launch called, call cs Launch"), UE
        .CSharpBlueprintFunctionLibrary.CallCSharpFunction("CSharpScript.dll", "", "Launch", "DoLaunch", 1, e), !0)
}

function launch() {
    Error.stackTraceLimit = 500;
    var e = puerts_1.argv.getByName("GameInstance"),
        r = e.GetWorld();
    e.IsStartFromLaunch = !0, checkAndLaunchCs(e) || (AppUtil_1.AppUtil.SetWorldContext(r), InputDevice_1.InputDevice
        .Initialize(), CloudGameManagerLauncher_1.CloudGameManagerLauncher.Init(), LauncherStorageLib_1
        .LauncherStorageLib.Initialize(), LauncherConfigLib_1.LauncherConfigLib.Initialize(), LauncherLanguageLib_1
        .LauncherLanguageLib.Initialize(UE.KuroStaticLibrary.IsEditor(r)), LauncherResourceLib_1.LauncherResourceLib
        .Initialize(), LauncherGameSettingLib_1.LauncherGameSettingLib.InitInLaunch(r), LauncherLog_1.LauncherLog
        .Info("launch called, starting HotPatch"), HotPatchLogReport_1.HotPatchLogReport.World = r, HotPatch_1
        .HotPatch.Start(r, e))
}
launch();
//# sourceMappingURL=Launch.js.map
