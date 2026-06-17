"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    PackageUpdateController_1 = require("../../../Launcher/PackageUpdate/PackageUpdateController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils"),
    GlobalData_1 = require("../../GlobalData"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    MobileSwitchInputController_1 = require("../../Ui/Input/Moblie/MobileSwitchInputController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    CommonInputViewController_1 = require("../Common/InputView/Controller/CommonInputViewController"),
    ConfirmBoxController_1 = require("../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LogReportController_1 = require("../LogReport/LogReportController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    MenuDefine_1 = require("./MenuDefine"),
    REPORT_IMAGE_QUALITY_VALUE_FOR_CUSTOM = 99;
class MenuController extends UiControllerBase_1.UiControllerBase {
    static get aOc() {
        return MenuDefine_1.makeImageQualityCustomSet
    }
    static OnInit() {
        return MenuController.MFe(), MenuController.cXa(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 64,
            "设置系统Controller初始化"), !0
    }
    static OnClear() {
        return !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ControllerConnectChange, MenuController.lWa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, MenuController.cbc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSdkFocusStateChange, this.hTu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.EUe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ControllerConnectChange, MenuController.lWa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, MenuController
            .cbc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSdkFocusStateChange, this.hTu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.EUe)
    }
    static CloseAllFilter() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Kuro.KuroEnableScreenFilter 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.Tonemapper.BrightnessAndTextureDisable 1"), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.BlueLightFilter.Disable 1")
    }
    static OpenAllFilter() {
        var e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .ImageDisplayMode);
        GameSettingsUtils_1.GameSettingsUtils.ApplyImageDisplayMode(e)
    }
    static HandleFireSaveMenuChange(e, t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 95, "[HandleFireSaveMenuChange] 处理保存菜单变化", [
            "menuData", e.FunctionId
        ], ["value", t]);
        var n = e.FunctionId,
            i = this.NeedRedMagicFpsConfirmBox(t);
        n === GameSettingsDefine_1.EFunction.IMAGEQUALITY ? ModelManager_1.ModelManager.MenuModel
            .IsImageQualityCustom = !1 : !this.aOc.has(n) || Info_1.Info.IsMobilePlatform() && MenuDefine_1
            .mobileQualityUnRelativeSet.has(n) || (ModelManager_1.ModelManager.MenuModel
                .IsImageQualityCustom = !0), e.IsDataCache ? ModelManager_1.ModelManager.MenuModel
            .AddDataToTempCache(n, t) : GameSettingsManager_1.GameSettingsManager.HandleValueChange(n, t, 1),
            this.fac(e), this.KNa(e), this.pMa(e, t), MenuDefine_1.noticeConfigSet.has(n) && (n ===
                GameSettingsDefine_1.EFunction.HIGHESTFPS ? EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.ConfigLoadChange, !i) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .ConfigLoadChange, !0)), ModelManager_1.ModelManager.MenuModel.IsEdited = !0
    }
    static Y1m(e) {
        GameSettingsManager_1.GameSettingsManager.IsValid(GameSettingsDefine_1.EFunction.RayTracedGI) ?
            ModelManager_1.ModelManager.MenuModel.AddDataToTempOrSetValue(GameSettingsDefine_1.EFunction
                .RayTracedGI, 0 < e ? 1 : 0) : GameSettingsManager_1.GameSettingsManager.ForceSaveValue(
                GameSettingsDefine_1.EFunction.RayTracedGI, 0 < e ? 1 : 0), GameSettingsManager_1
            .GameSettingsManager.IsValid(GameSettingsDefine_1.EFunction.RayTracedReflection) ? ModelManager_1
            .ModelManager.MenuModel.AddDataToTempOrSetValue(GameSettingsDefine_1.EFunction.RayTracedReflection,
                0 < e ? 1 : 0) : GameSettingsManager_1.GameSettingsManager.ForceSaveValue(GameSettingsDefine_1
                .EFunction.RayTracedReflection, 0 < e ? 1 : 0), GameSettingsManager_1.GameSettingsManager
            .IsValid(GameSettingsDefine_1.EFunction.RayTracedShadow) ? ModelManager_1.ModelManager.MenuModel
            .AddDataToTempOrSetValue(GameSettingsDefine_1.EFunction.RayTracedShadow, 0 < e ? 1 : 0) :
            GameSettingsManager_1.GameSettingsManager.ForceSaveValue(GameSettingsDefine_1.EFunction
                .RayTracedShadow, 0 < e ? 1 : 0)
    }
    static fac(n) {
        var e, t = ModelManager_1.ModelManager.MenuModel;
        const i = n.FunctionId;
        if (i === GameSettingsDefine_1.EFunction.IMAGEQUALITY) {
            var a = t.GetDataCacheOrCurValue(i);
            if (void 0 === a) return;
            var a = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(a);
            if (void 0 !== a)
                for (const [i, o] of GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetOtherChangedValue(
                    a))
                    if ((i !== GameSettingsDefine_1.EFunction.MOBILERESOLUTION || Info_1.Info
                        .IsMobilePlatform()) && (i !== GameSettingsDefine_1.EFunction.PCVSYNC || Info_1.Info
                            .IsPcOrGamepadPlatform()) && (i !== GameSettingsDefine_1.EFunction.NPCDENSITY || !UE
                            .KuroStaticLibrary.IsLowMemoryDevice()) && i !== GameSettingsDefine_1.EFunction
                        .RayTracing) {
                        let e = i,
                            t = o;
                        if (i === GameSettingsDefine_1.EFunction.SUPERRESOLUTION && Info_1.Info
                        .IsPcPlatform()) {
                            var r = i;
                            [r, e, t] = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                                .MapSuperResolutionRecommendValue(r, e, o), ModelManager_1.ModelManager
                                .MenuModel.AddDataToTempCache(r, 1);
                            const n = ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(r);
                            void 0 !== n && this.KNa(n)
                        }
                        ModelManager_1.ModelManager.MenuModel.AddDataToTempCache(e, t);
                        const n = ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(e);
                        void 0 !== n && this.KNa(n)
                    }
        }
        this.aOc.has(i) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshMenuSetting,
                GameSettingsDefine_1.EFunction.IMAGEQUALITY), i === GameSettingsDefine_1.EFunction.RayTracing &&
            void 0 !== (a = t.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.RayTracing)) &&
            ModelManager_1.ModelManager.MenuModel.NeedRayTracingSubChange && this.Y1m(a), i ===
            GameSettingsDefine_1.EFunction.NVIDIADLSS && void 0 !== (a = t.GetDataCacheOrCurValue(i)) && 0 ===
            a && ModelManager_1.ModelManager.MenuModel.AddDataToTempCache(GameSettingsDefine_1.EFunction
                .NVIDIADLSSFG, 0), i !== GameSettingsDefine_1.EFunction.JoystickMode && i !==
            GameSettingsDefine_1.EFunction.MotorMobileButtonLayout || (a = t.GetDataCacheOrCurValue(
                GameSettingsDefine_1.EFunction.MotorMobileButtonLayout), e = t.GetDataCacheOrCurValue(
                GameSettingsDefine_1.EFunction.JoystickMode), void 0 !== a && 0 === a && void 0 !== e && (
                GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1.EFunction
                    .MotorIsDynamicJoystick, e, 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Menu", 95,
                "[MobileButtonLayout]摩托车移动端布局为摇杆布局时，动态/静态摇杆跟随常规摇杆模式设置", ["normalJoystickValue", e]));
        const o = t.GetDataCacheOrCurValue(i);
        if (void 0 !== o && n.CanAffectedFunction(o))
            for (var [s, _] of n.AffectedFunction) GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap
                .has(s) && ModelManager_1.ModelManager.MenuModel.AddDataToTempCache(s, _)
    }
    static KNa(e) {
        var t = e.FunctionId;
        if (t === GameSettingsDefine_1.EFunction.ImageDisplayMode && (EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.RefreshMenuSetting, GameSettingsDefine_1.EFunction.Filter),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshMenuSetting, GameSettingsDefine_1
                    .EFunction.EyeProtection)), e.HasDisableFunction) {
            t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(t);
            if (void 0 !== t)
                for (const n of e.DisableFunction) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshMenuSetting, n)
        }
    }
    static pMa(e, t) {
        var n, i, a, r = e.FunctionId;
        if (r === GameSettingsDefine_1.EFunction.NVIDIADLSSFG || r === GameSettingsDefine_1.EFunction
            .RESOLUTION || r === GameSettingsDefine_1.EFunction.DISPLAYMODE) return a = GameSettingsManager_1
            .GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.DISPLAYMODE), i =
            GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .RESOLUTION), n = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                GameSettingsDefine_1.EFunction.NVIDIADLSSFG), void 0 === a || void 0 === i || void 0 === n ?
            void 0 : (a = 0 === a ? 0 : i, i = GameSettingsDeviceRender_1.GameSettingsDeviceRender
                .GetResolutionByList(a), void(0 < n && GameSettingsDeviceRender_1.GameSettingsDeviceRender
                    .IsNvidia4060() && 3840 <= i.X && 2160 <= i.Y && ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("Change4KWarning_Text")));
        r === GameSettingsDefine_1.EFunction.RayTracing ? 0 < t && GameSettingsDeviceRender_1
            .GameSettingsDeviceRender.IsDriverNeedUpdateForRayTracing() && ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("UpdateGraphicsCardDriver_Text") : void 0 !== (a = e
                .ValueTipsMap.get(t)) && ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode(a)
    }
    static cXa() {
        var e, t;
        Info_1.Info.IsMobileInputModel() && (e = ModelManager_1.ModelManager.PlatformModel.IsGamepadAttached(),
            GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1.EFunction
                .MobileGamepadMode, e ? 1 : 0, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "MobileInputSwitch", 10, "初始化手柄连接状态", ["isGamepadAttach", e], ["MobileGamepadMode",
                    GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                        .MobileGamepadMode)
                ]), e && (t = ModelManager_1.ModelManager.PlatformModel.GetCurrentDeviceInputController(),
                Info_1.Info.SwitchInputControllerType(t, "InitGamepadConnect"), LocalStorage_1.LocalStorage
                .SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.LastGamepadEnum, Info_1.Info
                    .InputControllerType)), ModelManager_1.ModelManager.PlatformModel
            .LastGamepadAttachedState = e)
    }
    static RefreshGamepadConnect() {
        var e, t;
        Info_1.Info.IsMobileInputModel() && (e = ModelManager_1.ModelManager.PlatformModel.IsGamepadAttached(),
            t = ModelManager_1.ModelManager.PlatformModel.LastGamepadAttachedState, GameSettingsManager_1
            .GameSettingsManager.HandleValueChange(GameSettingsDefine_1.EFunction.MobileGamepadMode, e ? 1 :
                0, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("MobileInputSwitch", 10, "刷新手柄连接状态", [
                "isGamepadAttach", e
            ], ["lastState", t], ["MobileGamepadMode", GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.MobileGamepadMode)
            ]), !e && t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MobileInputSwitch", 10,
                    "手柄重置回触屏模式,手柄断联"), !MobileSwitchInputController_1.MobileSwitchInputController
                .SwitchToTouchByDisconnectGamepad()) || (ModelManager_1.ModelManager.PlatformModel
                .LastGamepadAttachedState = e))
    }
    static GetMainTypeList(e) {
        return ModelManager_1.ModelManager.MenuModel.GetMainTypeList(e)
    }
    static GetTargetMainInfo(e) {
        return ModelManager_1.ModelManager.MenuModel.GetTargetMainInfo(e)
    }
    static GetTargetBaseConfigData(e, t) {
        return ModelManager_1.ModelManager.MenuModel.GetTargetConfigData(e, t) ?? []
    }
    static GetTargetConfig(e) {
        var t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(e);
        return void 0 === t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Menu", 64, "Menu中获取选项值失败，返回缺省值0", [
            "functionId", e
        ]), 0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 64, "Menu中获取选项值", ["functionId", e], [
            "result", t
        ]), t)
    }
    static zxi() {
        var e;
        return Info_1.Info.IsMobilePlatform() ? this.GetTargetConfig(GameSettingsDefine_1.EFunction
                .MOBILERESOLUTION)
            .toString() : (e = this.GetTargetConfig(GameSettingsDefine_1.EFunction.RESOLUTION),
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetResolutionByList(e)
                .ToString())
    }
    static ReportSettingMenuLogEvent() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 64, "上报设置系统埋点数据[Start]");
        var e = new LogReportDefine_1.SettingMenuLogEvent,
            t = (e.i_image_quality = ModelManager_1.ModelManager.MenuModel?.IsImageQualityCustom ?
                REPORT_IMAGE_QUALITY_VALUE_FOR_CUSTOM : this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .IMAGEQUALITY), e.i_display_mode = this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .DISPLAYMODE), e.s_resolution = this.zxi(), e.i_brightness = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.BRIGHTNESS), e.i_highest_fps = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.HIGHESTFPS), e.i_shadow_quality = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.SHADOWQUALITY), e.i_niagara_quality = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.NIAGARAQUALITY), e.i_fsr = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.FSR), e.i_image_detail = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.IMAGEDETAIL), e.i_scene_ao = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.SCENEAO), e.i_volume_Fog = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.VOLUMEFOG), e.i_volume_light = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.VOLUMELIGHT), e.i_motion_blur = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.MOTIONBLUR), e.i_anti_aliasing = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.ANTIALISING), e.i_pcv_sync = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.PCVSYNC), e.i_horizontal_view_sensitivity = this
                .GetTargetConfig(GameSettingsDefine_1.EFunction.HorizontalViewSensitivity), e
                .i_vertical_view_sensitivity = this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .VerticalViewSensitivity), e.i_aim_horizontal_view_sensitivity = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.AimHorizontalViewSensitivity), e
                .i_aim_vertical_view_sensitivity = this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .AimVerticalViewSensitivity), e.f_camera_shake_strength = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.CameraShakeStrength), e.i_common_spring_arm_length = this
                .GetTargetConfig(GameSettingsDefine_1.EFunction.CommonSpringArmLength), e
                .i_fight_spring_arm_length = this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .FightSpringArmLength), e.i_reset_focus_enable = this.GetTargetConfig(GameSettingsDefine_1
                    .EFunction.ResetFocusEnable), e.i_side_step_camera_enable = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.IsSidestepCameraEnable), e.i_soft_lock_camera_enable = this
                .GetTargetConfig(GameSettingsDefine_1.EFunction.IsSoftLockCameraEnable), e
                .i_joystick_shake_strength = this.GetTargetConfig(GameSettingsDefine_1.EFunction
                    .JoystickShakeStrength), e.i_joystick_shake_type = this.GetTargetConfig(GameSettingsDefine_1
                    .EFunction.JoystickShakeType), e.f_walk_or_run_rate = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.WalkOrRunRate), e.i_advice_setting = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.ADVICESETTING), e.i_enemy_id = this.GetTargetConfig(
                    GameSettingsDefine_1.EFunction.SkillLockEnemyMode), e.i_crowd_density =
                GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .NPCDENSITY) ?? 0, e.i_hit_material_effects = GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.EnemyHitDisplayMode) ?? 0, e.i_auto_adjust =
                GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .AutoAdjustImageQuality) ?? 0, e.i_damage_numbers = GameSettingsManager_1
                .GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.ShowDamage) ?? 0, e
                .i_fluttering_animation = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                    GameSettingsDefine_1.EFunction.DynamicBones) ?? 0, e.i_cinematic_quality =
                GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .FlowAdaptation) ?? 0, e.i_teammate_effects = GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.TeammateFx) ?? 0, e.i_injury_effects =
                GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .SkinDamageMode) ?? 0, e.i_environment_interaction = GameSettingsManager_1
                .GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.WaterInteract) ?? 0, e
                .i_foliage_blur = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1
                    .EFunction.VegetationDither) ?? 0, e.i_auto_exposure = GameSettingsManager_1
                .GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.AutoExposure) ?? 0, e
                .i_hdr = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1
                    .EFunction.HDR) ?? 0, e.i_ui_Brightness = GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.UiBrightness) ?? 0, e.i_peak_Brightness =
                GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .PeakBrightness) ?? 0, LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1
                    .ELocalStorageGlobalKey.FilterSettingId) ?? -1),
            n = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .FilterSettingValues)
            ?.get(t);
        e.i_filter_list =
            `id:${t}-intense:${n?n[2]:-1}-x:${n?n[0]:-1}-y:${n?n[1]:-1}-SharpenIntensity:${n?n[3]:-1}-Brightness:${n?n[4]:-1}-Contrast:${n?n[5]:-1}-ColorTemperature:${n?n[6]:-1}-Saturation:${n?n[7]:-1}-Bloom:${n?n[8]:-1}-Gamma:${n?n[9]:-1}-ShadowIntensity:${n?n[10]:-1}-NoiseIntensity:${n?n[11]:-1}-Halation:` +
            (n ? n[12] : -1), e.i_image_mode = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(
                GameSettingsDefine_1.EFunction.ImageDisplayMode), e.eyeprotect_mode = GameSettingsManager_1
            .GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionMode), 2 ===
            e.eyeprotect_mode && (e.eyeprotect_list =
                `temp:${GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionTemp)}-strength:${GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionStrength)}-brightness:${GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionBrightness)}-texture:` +
                GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
                    .EyeProtectionTexture)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Menu", 64,
                "上报设置系统埋点数据[Data Collect Done]"), LogReportController_1.LogReportController.LogReport(e)
    }
    static BeforeViewClose() {
        GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.NVIDIADLSSQUALITY, 1);
        var e = ModelManager_1.ModelManager.MenuModel.IsImageQualityCustom;
        GameSettingsManager_1.GameSettingsManager.SetIsUsingQualityPreset(!e)
    }
    static MFe() {
        this.OpenViewFuncMap.set("LogUploadView", this.ewi), this.OpenViewFuncMap.set("CdKeyInputView", this
                .twi), this.OpenViewFuncMap.set("MobileSwitchInputView", this._Wa), this.OpenViewFuncMap.set(
                "SubPackageDownLoadView", this.UF1), this.OpenViewFuncMap.set("SubPackageDownLoadClearTipsView",
                this.AFm), this.OpenViewFuncMap.set("FilterSettingView", this.OpenFilterSettingView), this
            .OpenViewFuncMap.set("EyeProtectView", this.OpenEyeProtectView), this.OpenViewFuncMap.set(
                "VersionCheckView", this.XKd)
    }
    static IsInputControllerTypeIncludeKey(e, t) {
        switch (e) {
            case 1:
                return InputSettings_1.InputSettings.IsKeyboardKey(t) || InputSettings_1.InputSettings
                    .IsMouseButton(t);
            case 2:
                return InputSettings_1.InputSettings.IsGamepadKey(t);
            default:
                return !1
        }
    }
    static OpenChangeLockView() {
        var e, t, n, i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(InputMappingsDefine_1
            .actionMappings.锁定目标);
        i && (t = [], i.GetPcKeyNameList(e = []), i.GetGamepadKeyNameList(t), i = e[0], e = t[0], i = {
            RowSpriteResourceId: "SP_SwitchType1",
            DescriptionA: "LockEnemyModeText_1",
            DescriptionParametersA: [`<texture=${t=InputSettings_1.InputSettings.GetKeyIconPath(i)}/>`],
            DescriptionB: "LockEnemyModeText_3",
            DescriptionParametersB: [`<texture=${t}/>`]
        }, t = {
            RowSpriteResourceId: "SP_SwitchType2",
            DescriptionA: "LockEnemyModeText_2",
            DescriptionParametersA: [`<texture=${t}/>`],
            DescriptionB: "LockEnemyModeText_4"
        }, n = {
            RowSpriteResourceId: "SP_SwitchType1",
            DescriptionA: "LockEnemyModeText_1",
            DescriptionParametersA: [`<texture=${e=InputSettings_1.InputSettings.GetKeyIconPath(e)}/>`],
            DescriptionB: "LockEnemyModeText_3",
            DescriptionParametersB: [`<texture=${e}/>`]
        }, e = {
            RowSpriteResourceId: "SP_SwitchType2",
            DescriptionA: "LockEnemyModeText_2",
            DescriptionParametersA: [`<texture=${e}/>`],
            DescriptionB: "LockEnemyModeText_6"
        }, i = {
            GroupName: "LockEnemyModeType_1",
            DefaultKeyModeRowIndex: GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                GameSettingsDefine_1.EFunction.KeyboardLockEnemyMode) ?? 0,
            ChangeKeyModeRowList: [i, t]
        }, t = {
            GroupName: "LockEnemyModeType_2",
            DefaultKeyModeRowIndex: GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                GameSettingsDefine_1.EFunction.GamepadLockEnemyMode) ?? 0,
            ChangeKeyModeRowList: [n, e]
        }, n = {
            TitleName: "LockEnemyModeTitle",
            DefaultGroupIndex: 2 === ModelManager_1.ModelManager.MenuModel
                .KeySettingInputControllerType ? 1 : 0,
            ChangeKeyModeGroupList: [i, t],
            OnConfirmCallback: this.ita
        }, UiManager_1.UiManager.OpenView("ChangeModeTipsView", n))
    }
    static OpenImageOverloadConfirmBox() {
        var e = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
            .AutoAdjustImageQuality);
        void 0 !== e && (1 === e ? this.OpenImageQualityOverloadConfirmBox() : this.wKa())
    }
    static wKa() {
        let t = !1;
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(221);
        e.HasToggle = !0, e.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "MenuConfig_145_Set_Tips"), e.IsEscViewTriggerCallBack = !1, e.SetToggleFunction(e => {
            t = e
        }), e.FunctionMap.set(2, () => {
            t ? GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1
                    .EFunction.AutoAdjustImageQuality, 1, 1) : GameSettingsManager_1.GameSettingsManager
                .HandleValueChange(GameSettingsDefine_1.EFunction.AutoAdjustImageQuality, 0, 1)
        }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    static OpenImageQualityOverloadConfirmBox() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(215);
        ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    static NeedRedMagicFpsConfirmBox(e) {
        return GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsRedMagic() && 2 === e && 0 ===
            GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.Vulkan)
    }
}
exports.MenuController = MenuController, (_a = MenuController)
    .lWa = (e, t, n) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("MobileInputSwitch", 10, "刷新手柄连接状态", ["bIsConnected", e], [
            "platformUserId", t
        ], ["controllerId", n]), _a.RefreshGamepadConnect()
    }, MenuController.cbc = () => {
        Info_1.Info.IsInGamepad() && LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .LastGamepadEnum, Info_1.Info.InputControllerType)
    }, MenuController.hTu = e => {
        e || _a.RefreshGamepadConnect()
    }, MenuController.EUe = () => {
        ControllerHolder_1.ControllerHolder.EyeProtectController.ApplyEyeProtectSetting(), ControllerHolder_1
            .ControllerHolder.FilterSettingController.ApplyFilterSetting();
        var e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction
            .ImageDisplayMode);
        GameSettingsUtils_1.GameSettingsUtils.ApplyImageDisplayMode(e)
    }, MenuController.OpenViewFuncMap = new Map, MenuController.ewi = () => {
        UiManager_1.UiManager.OpenView("LogUploadView", 2)
    }, MenuController.twi = () => {
        CommonInputViewController_1.CommonInputViewController.OpenCdKeyInputView()
    }, MenuController.XKd = () => {
        PackageUpdateController_1.PackageUpdateController.TryOpenParallelPackageUpdateUrl()
    }, MenuController._Wa = () => {
        MobileSwitchInputController_1.MobileSwitchInputController.SwitchToGamepadByMenuSetting()
    }, MenuController.UF1 = () => {
        UiManager_1.UiManager.OpenView("SubPackageDownLoadView")
    }, MenuController.AFm = () => {
        Info_1.Info.IsMobilePlatform() ? ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1
            .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConnectBanCleanResource") : UiManager_1
            .UiManager.OpenView("SubPackageDownLoadMobileClearPopView") : UiManager_1.UiManager.OpenView(
                "SubPackageDownLoadClearTipsView")
    }, MenuController.ita = e => {
        for (var [t, n] of e) 0 === t ? GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1
                .EFunction.KeyboardLockEnemyMode, n, 1) : 1 === t && GameSettingsManager_1.GameSettingsManager
            .HandleValueChange(GameSettingsDefine_1.EFunction.GamepadLockEnemyMode, n, 1)
    }, MenuController.OpenFilterSettingView = () => {
        ControllerHolder_1.ControllerHolder.FilterSettingController.TryOpenExternalPreparedAsync()
    }, MenuController.OpenEyeProtectView = () => {
        ControllerHolder_1.ControllerHolder.EyeProtectController.OpenEyeProtectView()
    };
//# sourceMappingURL=MenuController.js.map
