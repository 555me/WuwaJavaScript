"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KuroAutoCoolController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    GameSettingsDeviceRender_1 = require("../../../Game/GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../../Game/GameSettings/GameSettingsManager"),
    GameSettingsUtils_1 = require("../../../Game/GameSettings/GameSettingsUtils"),
    GlobalData_1 = require("../../../Game/GlobalData"),
    Platform_1 = require("../../../Launcher/Platform/Platform"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    KuroPerformanceController_1 = require("../KuroPerformance/KuroPerformanceController"),
    ModelManager_1 = require("../../Manager/ModelManager");
class KuroAutoCoolController extends ControllerBase_1.ControllerBase {
    static SetMaxFrameRate(t) {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "t.MaxFPS " + t)
    }
    static GetMaxFrameRate() {
        return UE.KismetSystemLibrary.GetConsoleVariableFloatValue("t.MaxFPS")
    }
    static GetCurrentValue(t) {
        return GameSettingsManager_1.GameSettingsManager.GetCurrentValue(t)
    }
    static ApplyNiagaraQuality(t) {
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsIosAndAndroidHighDevice();
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.DisableDistortion " + (
            0 < t && e ? 0 : 1)), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
            .World, "fx.Niagara.QualityLevel " + (0 < t ? 1 : 0))
    }
    static ApplyMobileResolution(t) {
        let e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetMobileResolutionByIndex(t);
        t = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.SecondaryScreenPercentage.GameViewport");
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDefaultScreenResolution()
            .Y < 750 && t < 70 && (e = Math.min(1.5 * e, 100)), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                GlobalData_1.GlobalData.World, "r.ScreenPercentage " + e)
    }
    static ReduceImageQualityAndFrameRate(t) {
        let e = this.GetCurrentValue(GameSettingsDefine_1.EFunction.MOBILERESOLUTION),
            i = this.GetCurrentValue(GameSettingsDefine_1.EFunction.NIAGARAQUALITY),
            o = this.GetCurrentValue(GameSettingsDefine_1.EFunction.VOLUMELIGHT),
            r = this.GetCurrentValue(GameSettingsDefine_1.EFunction.IMAGEDETAIL),
            s = this.GetCurrentValue(GameSettingsDefine_1.EFunction.SHADOWQUALITY),
            a = this.GetCurrentValue(GameSettingsDefine_1.EFunction.NPCDENSITY);
        this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "自动渲染调节触发前", ["CurrentFps", t], [
                "Resolution", e
            ], ["Niagara", i], ["ImageDetail", r], ["VolumeLight", o], ["Shadow", s], ["NpcDensity", a]), 55 <
            t ? (this.cZa = !0, this.SetMaxFrameRate(55), t = 55, i && i > this.nMl && (this
                .ApplyNiagaraQuality(this.nMl), i = this.nMl), e && e > this.sMl && (this
                .ApplyMobileResolution(this.sMl), e = this.sMl)) : 50 < t && t <= 55 ? (this.cZa = !0, this
                .SetMaxFrameRate(50), t = 50, o && o > this.aMl && (GameSettingsUtils_1.GameSettingsUtils
                    .ApplyVolumeLight(this.aMl), o = this.aMl), r && r > this.lMl && (GameSettingsUtils_1
                    .GameSettingsUtils.ApplyImageDetail(this.lMl), r = this.lMl)) : 45 < t && t <= 50 ? (this
                .cZa = !0, this.SetMaxFrameRate(45), t = 45, a && a > this.hMl && (GameSettingsUtils_1
                    .GameSettingsUtils.ApplyNpcDensity(this.hMl), a = this.hMl)) : 40 < t && t <= 45 && (this
                .cZa = !0, this.SetMaxFrameRate(40), t = 40, s) && s > this._Ml && (GameSettingsUtils_1
                .GameSettingsUtils.ApplyShadowQuality(this._Ml), s = this._Ml), this.RKo && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Render", 68, "自动渲染调节触发后", ["CurrentFps", t], ["Resolution", e], [
                "Niagara", i
            ], ["ImageDetail", r], ["VolumeLight", o], ["NpcDensity", a], ["Shadow", s])
    }
    static RestoreImageQualityAndFrameRate(t) {
        var e, i = this.GetCurrentValue(GameSettingsDefine_1.EFunction.MOBILERESOLUTION),
            o = this.GetCurrentValue(GameSettingsDefine_1.EFunction.NIAGARAQUALITY),
            r = this.GetCurrentValue(GameSettingsDefine_1.EFunction.VOLUMELIGHT),
            s = this.GetCurrentValue(GameSettingsDefine_1.EFunction.IMAGEDETAIL),
            a = this.GetCurrentValue(GameSettingsDefine_1.EFunction.SHADOWQUALITY),
            n = this.GetCurrentValue(GameSettingsDefine_1.EFunction.NPCDENSITY);
        this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "自动渲染调节恢复前", ["CurrentFps", t]),
            Platform_1.Platform.IsMobilePlatform() && (this.cZa = !1);
        let l = t;
        55 <= t ? (this.cZa = !1, e = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(
                    GameSettingsDefine_1.EFunction.HIGHESTFPS) ?? 0, l = GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.GetFrameByList(e), o && o > this.nMl && this.ApplyNiagaraQuality(o),
                i && i > this.sMl && this.ApplyMobileResolution(i)) : 50 <= t && t < 55 ? (l = 55, r && r > this
                .aMl && GameSettingsUtils_1.GameSettingsUtils.ApplyVolumeLight(r), s && s > this.lMl &&
                GameSettingsUtils_1.GameSettingsUtils.ApplyImageDetail(s)) : 45 <= t && t < 50 ? (l = 50, n &&
                n > this.hMl && GameSettingsUtils_1.GameSettingsUtils.ApplyNpcDensity(n)) : 40 <= t && t < 45 &&
            (l = 45, a) && a > this._Ml && GameSettingsUtils_1.GameSettingsUtils.ApplyShadowQuality(a), this
            .SetMaxFrameRate(l), this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "自动渲染调节恢复后",
                ["MaxFps", l], ["Resolution", i], ["Niagara", o], ["ImageDetail", s], ["VolumeLight", r], [
                    "NpcDensity", n
                ], ["Shadow", a])
    }
    static ltl() {
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCpuTemperature(),
            e = (this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "当前CPU温度", ["CpuTemperature",
                t
            ]), this.$Xr = 0, UE.KuroRenderingRuntimeBPPluginBPLibrary.GetMaxFps());
        this.cZa && t < this.a_l ? this.RestoreImageQualityAndFrameRate(e) : t >= this.a_l && this
            .ReduceImageQualityAndFrameRate(e)
    }
    static uim(e) {
        if (!(e <= 0)) {
            var i = 1e3 / e,
                o = (this.cim.push(i), this.mim.push(e), 3 < this.mim.length && this.mim.shift(), 3 === this.mim
                    .length && (r = (this.mim[0] + this.mim[1] + this.mim[2]) / 3, this.fim.push((o = 2 * r <
                        e && 84 < e) ? 1 : 0), o) && this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Render", 92, "检测到Jank帧", ["CurrentFrameTime", e], ["AvgLast3FrameTime", r]), Date.now()
                    );
            if (o - this.gim >= this.Cim) {
                var r = this.fim.reduce((t, e) => t + e, 0),
                    s = 0 < this.cim.length ? this.cim.reduce((t, e) => t + e, 0) / this.cim.length : 0;
                this.gim = o, this.fim = [], this.cim = [], 2 <= r ? (this.pim++, this.vim = 0) : 1 <= r ? this
                    .vim = 0 : (this.vim++, this.pim = 0);
                let t = this.yim;
                var o = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv(),
                    o = (void 0 !== o && void 0 !== (o = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                        .GetDeviceRenderFeature(o)) && void 0 !== (o = GameSettingsDeviceRender_1
                        .GameSettingsDeviceRender.GetOtherChangedValue(o)
                        .get(GameSettingsDefine_1.EFunction.HIGHESTFPS)) && (t = GameSettingsDeviceRender_1
                        .GameSettingsDeviceRender.GetFrameByList(o)), .9 * Math.min(t, this
                    .GetMaxFrameRate()));
                this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 92, "5秒窗口统计", ["JankCount", r], [
                        "CurrentFrameTime", e
                    ], ["FpsThreshold", o], ["AvgFPS", s]), !this.cZa && (2 <= this.pim || s < o) ? (this.RKo &&
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 92, "触发降画质"), this
                        .ReduceImageQualityAndFrameRate(i)) : this.cZa && (1 <= r || s < o) ? this.RKo && Log_1
                    .Log.CheckInfo() && Log_1.Log.Info("Render", 92, "维持降画质状态") : this.cZa && 3 <= this.vim &&
                    o <= s && (this.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 92, "恢复升画质"), this
                        .RestoreImageQualityAndFrameRate(i)), this.$Xr = 0
            }
        }
    }
    static OnInit() {
        return this.TemperatureDelegate = (0, puerts_1.toManualReleaseDelegate)(this.htl), !(this.cZa = !1)
    }
    static OnClear() {
        return (0, puerts_1.releaseManualReleaseDelegate)(this.htl), !0
    }
    static OnTick(t) {
        0 < UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCVarFloat("r.Kuro.AutoCoolEnable") && 0 < UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetCVarFloat("r.Kuro.AutoCoolUIEnable") && (this.$Xr += t,
                this.$Xr < this.uZa || (Platform_1.Platform.IsMobilePlatform() ? KuroPerformanceController_1
                    .KuroPerformanceController.IsEnable ? UE.KuroPerformanceBPLibrary.GetCurrentTemperatureData(
                        this.TemperatureDelegate) : this.ltl() : Platform_1.Platform.IsPcPlatform() && this.uim(
                        t), this.$Xr = 0))
    }
}
exports.KuroAutoCoolController = KuroAutoCoolController, (_a = KuroAutoCoolController)
    .uZa = 1e4, KuroAutoCoolController.RKo = !0, KuroAutoCoolController.a_l = 65, KuroAutoCoolController.yim = 50,
    KuroAutoCoolController.$Xr = 0, KuroAutoCoolController.cZa = !1, KuroAutoCoolController.sMl = 1,
    KuroAutoCoolController.nMl = 1, KuroAutoCoolController.lMl = 1, KuroAutoCoolController.aMl = 0,
    KuroAutoCoolController.hMl = 1, KuroAutoCoolController._Ml = 1, KuroAutoCoolController.TemperatureDelegate = void 0,
    KuroAutoCoolController.htl = (t, e, i) => {
        _a.RKo && Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 68, "KuroAutoCoolController.temperature", [
            "bResult", t
        ], ["currentTemperature", e], ["tempBudget", i]);
        e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetMaxFps();
        !t || i <= 5 ? _a.ReduceImageQualityAndFrameRate(e) : _a.cZa && _a.RestoreImageQualityAndFrameRate(e)
    }, KuroAutoCoolController.mim = [], KuroAutoCoolController.fim = [], KuroAutoCoolController.cim = [],
    KuroAutoCoolController.gim = 0, KuroAutoCoolController.pim = 0, KuroAutoCoolController.vim = 0,
    KuroAutoCoolController.Cim = 5e3;
//# sourceMappingURL=KuroAutoCoolController.js.map
