"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenHarmonySdkController = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../GameSettings/GameSettingsDeviceRender");
GameSettingsDeviceRenderDefine_1 = require("../GameSettings/GameSettingsDeviceRenderDefine");
GameSettingsManager_1 = require("../GameSettings/GameSettingsManager");
MESSAGE_TYPE_PACKAGE_INFO = 0;
MESSAGE_TYPE_CONFIG_INFO = 1;
ENGINE_TYPE_UE = 1;
GAME_TYPE = 2;
BUNDLE_NAME = "com.kurogame.mingchao.hongmeng.huawei";
class OpenHarmonySdkController extends ControllerBase_1.ControllerBase
{
    static SetEnable(e)
    {
        OpenHarmonySdkController.IsEnable = e
    }
    static CanUse()
    {
        return OpenHarmonySdkController.IsEnable && Info_1.Info.IsOpenHarmonyPlatform()
    }
    static OnInit()
    {
        return this.CanUse() && (this.InitGamePerformance(); this.UpdateGameConfigInfo(); this.zNv()), !0
    }
    static OnClear()
    {
        return this.JNv && this.ZNv(), !(this.kPt = !1)
    }
    static InitGamePerformance()
    {
        var e, t, n, i, r;
        this.CanUse() && (e = BUNDLE_NAME; t = UE.KuroLauncherLibrary.GetAppVersion(); n = UE.KismetSystemLibrary.GetEngineVersion(); i = 0 < GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsVulkanRHI(); r = new UE.KuroHarmonyGamePackageInfo(MESSAGE_TYPE_PACKAGE_INFO, e, t, ENGINE_TYPE_UE, n, GAME_TYPE, i), UE.KuroOpenHarmonyLibrary.InitGamePerformance(r); this.kPt = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("KuroSdk", 28, "[OpenHarmonySdk] InitGamePerformance", ["BundleName", e], ["AppVersion", t], ["EngineType", ENGINE_TYPE_UE], ["EngineVersion", n], ["GameType", GAME_TYPE], ["bVulkanSupported", i])
    }
    static UpdateGameConfigInfo()
    {
        var e, t, n, i, r, a, o, s;
        this.CanUse() && (this.kPt ? (e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.MOBILERESOLUTION, 0); t = this.e3v(); n = this.t3v(GameSettingsDefine_1.EFunction.MOBILERESOLUTION, e); i = GameSettingsDeviceRender_1.GameSettingsDeviceRender.FrameRate; r = GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony[GameSettingsDeviceRenderDefine_1.frameRateListOpenHarmony.length - 1]; a = t; o = 0 !== GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.ANTIALISING, 0); s = new UE.KuroHarmonyGameConfigInfo(MESSAGE_TYPE_CONFIG_INFO, n, e, r, i, a, t, o, !1, !1, !1, !1), UE.KuroOpenHarmonyLibrary.UpdateGameConfigInfo(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "[OpenHarmonySdk] UpdateGameConfigInfo", ["MaxResolutionLevel", n], ["CurrentResolutionLevel", e], ["MaxFrameRate", r], ["CurrentFrameRate", i], ["MaxResolution", a], ["CurrentResolution", t], ["bAntiAliasing", o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("KuroSdk", 28, "[OpenHarmonySdk] UpdateGameConfigInfo skip: not initialized"))
    }
    static t3v(e, t)
    {
        e = GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap.get(e)?.OptionsValue;
        return e && 0 !== e.length ? e[e.length - 1] : t
    }
    static zNv()
    {
        this.JNv || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshMenuSetting; this.i3v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SettingFrameRateChanged; this.r3v); this.JNv = !0)
    }
    static ZNv()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshMenuSetting; this.i3v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SettingFrameRateChanged; this.r3v);
        this.JNv = !1
    }
    static e3v()
    {
        var e = UE.GameUserSettings.GetGameUserSettings();
        return e ? (e = e.GetScreenResolution()).X + "x" + e.Y : ""
    }
}(exports.OpenHarmonySdkController = OpenHarmonySdkController).IsEnable = !0;
OpenHarmonySdkController.kPt = !1;
OpenHarmonySdkController.JNv = !1;
OpenHarmonySdkController.i3v = e =>
{
    e !== GameSettingsDefine_1.EFunction.MOBILERESOLUTION && e !== GameSettingsDefine_1.EFunction.HIGHESTFPS && e !== GameSettingsDefine_1.EFunction.ANTIALISING || OpenHarmonySdkController.UpdateGameConfigInfo()
};
OpenHarmonySdkController.r3v = e =>
{
    OpenHarmonySdkController.UpdateGameConfigInfo()
};
//# sourceMappingURL=OpenHarmonySdkController.js.map
