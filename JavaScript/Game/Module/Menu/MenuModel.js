"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuModel = void 0;
const Application_1 = require("../../../Core/Application/Application"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    FilterSettingAll_1 = require("../../../Core/Define/ConfigQuery/FilterSettingAll"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    Platform_1 = require("../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate"),
    MenuData_1 = require("./MenuData"),
    MenuDefine_1 = require("./MenuDefine"),
    MenuVersionCheckData_1 = require("./Views/MenuVersionCheckData");
class MenuModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.YNa = new Map, this.zNa = new Map, this.Yhm = new Map, this.ywi = void 0, this
            .zhm = new Map, this.IsEdited = !1, this.Cac = void 0, this.KeySettingInputControllerType = 0, this
            .IsWaitForKeyInput = !1, this.LowShake = 0, this.MiddleShake = 0, this.HighShake = 0, this
            .SimulatedPlatform = -1, this.AllowResolutionList = void 0, this.QualityInfoPercentage = 0, this
            .IsOpenedImageOverloadConfirmBox = !1, this.IsRayTracingOpenChecked = void 0, this
            .NeedRayTracingSubChange = void 0, this.IsVulkanOpenChecked = !1, this.IsAnisoLevelOpenChecked = !1,
            this.pNn = new Map([
                [GameSettingsDefine_1.EFunction.CdKey, FeatureRestrictionTemplate_1
                    .FeatureRestrictionTemplate.TemplateForPioneerClient
                ]
            ]), this.FilterSettingViewModel = void 0, this.ktu = void 0, this.Otu = void 0, this
            .HasApplyRecommendData = !1
    }
    get IsImageQualityCustom() {
        var e;
        return void 0 === this.Cac && (e = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
                .IMAGEQUALITY), this.Cac = !GameSettingsManager_1.GameSettingsManager
            .CheckIsMatchQualityRecommend(e, e => this.GetDataCacheOrCurValue(e))), this.Cac
    }
    set IsImageQualityCustom(e) {
        this.Cac = e
    }
    get FilterSettingValuesCache() {
        if (void 0 === this.ktu) {
            var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .FilterSettingValues);
            this.ktu = new Map;
            for (const i of FilterSettingAll_1.configFilterSettingAll.GetConfigList() ?? []) {
                var t = [];
                for (const n of MenuDefine_1.filterSettingParams) t[n] = e?.get(i.Id)
                    ?.[n] ?? ControllerHolder_1.ControllerHolder.FilterSettingController.GetFilterDefaultValue(i
                        .Id, n);
                this.ktu.set(i.Id, t)
            }
        }
        return this.ktu
    }
    get FilterSettingIdCache() {
        return void 0 === this.Otu && (this.Otu = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1
                .ELocalStorageGlobalKey.FilterSettingId) ?? MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID), this
            .Otu
    }
    set FilterSettingIdCache(e) {
        this.Otu = e
    }
    OnInit() {
        return this.Initialize(), !0
    }
    OnClear() {
        return this.YNa.clear(), this.ywi?.clear(), !0
    }
    Initialize() {
        var e;
        this.Dwi(), GameSettingsManager_1.GameSettingsManager.IsValid(GameSettingsDefine_1.EFunction
            .RayTracing) && (e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(
                    GameSettingsDefine_1.EFunction.RayTracing), this.IsRayTracingOpenChecked = void 0 !== e &&
                0 < e)
    }
    ReInit() {
        this.YNa.clear(), this.ywi?.clear(), this.Initialize()
    }
    Dwi() {
        this.LowShake = CommonParamById_1.configCommonParamById.GetIntConfig("LowShake") / 100, this
            .MiddleShake = CommonParamById_1.configCommonParamById.GetIntConfig("MiddleShake") / 100, this
            .HighShake = CommonParamById_1.configCommonParamById.GetIntConfig("HighShake") / 100, this
            .AllowResolutionList = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                "AllowResolutionList")
    }
    CreateConfigByBaseConfig() {
        var e, t, i, n, a, r, s;
        for ([e, t] of GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap) this.pac(t) && (i = t
            .MainType, n = this.YKd(t), this.zNa.set(e, n), (a = this.YNa.get(i)) && 0 < a.length ? a.push(
                n) : this.YNa.set(i, [n]));
        for ([r, s] of this.zNa)
            for (const _ of s.DisableFunction) {
                var o = this.zNa.get(_);
                void 0 === o ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Menu", 64, "目标设置项并未在UI中开启", [
                    "target functionId", _
                ]) : o.CacheDisableState(r, s.DisableValue)
            }
        for (const f of this.YNa.keys()) this.Rwi(f)
    }
    YKd(e) {
        return new(e.FunctionId === GameSettingsDefine_1.EFunction.VersionCheck ? MenuVersionCheckData_1
            .MenuVersionCheckData : MenuData_1.MenuData)(e)
    }
    pac(e) {
        var t;
        return !(Info_1.Info.IsPs5Platform() && 1 === e.Ps5Hide || Info_1.Info.IsXboxPlatform() && !Info_1.Info
            .IsWinGDKPlatform() && 1 === e.XboxHide || Info_1.Info.IsIosPlatform() && this.vac(e.Id) || (t =
                this.pNn.get(e.FunctionId)) && t.Check() || Application_1.Application.IsPublicationApp() &&
            4 === e.MainType || e.FunctionId === GameSettingsDefine_1.EFunction.KeyboardLockEnemyMode || e
            .FunctionId === GameSettingsDefine_1.EFunction.GamepadLockEnemyMode) && (Platform_1.Platform
            .IsCloudGame() ? this.yac(e) : this.Ij1(e))
    }
    Ij1(e) {
        return 0 === e.ConditionGroup || ControllerHolder_1.ControllerHolder.LevelGeneralController
            .CheckCondition(e.ConditionGroup.toString(), void 0)
    }
    vac(e) {
        return !(!ConfigManager_1.ConfigManager.CommonConfig.GetIosReviewShieldMenuArray()
            ?.includes(e) || !BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip())
    }
    yac(e) {
        return 2 !== e.MainType ? this.Ij1(e) : MenuDefine_1.cloudGameImageShowSettingsSet.has(e.FunctionId)
    }
    ClearMenuDataMap() {
        this.YNa.clear()
    }
    Rwi(e) {
        var t = this.YNa.get(e);
        t && 0 !== t.length && (t.sort((e, t) => e.SubSort === t.SubSort ? e.FunctionSort - t.FunctionSort : e
            .SubSort - t.SubSort), this.YNa.set(e, t))
    }
    GetMainTypeList(e) {
        this.ywi = ConfigManager_1.ConfigManager.MenuBaseConfig.GetMainConfig();
        var t, i, n = new Array;
        for ([t, i] of this.YNa)(e ? i.filter(e) : i)
            .length <= 0 || (void 0 === this.ywi?.get(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("Menu", 64,
                "未能获得主类型配置（MainType）", ["main type id", t], ["MainConfigs", this.ywi]) : n.push(t));
        return n.sort((e, t) => {
            e = this.ywi.get(e), t = this.ywi.get(t);
            return e.MainSort - t.MainSort
        }), n
    }
    GetTargetConfigData(e, t) {
        e = this.YNa.get(e);
        if (void 0 !== e) return t ? e.filter(t) : e
    }
    GetTargetMainInfo(e) {
        return this.ywi.get(e)
    }
    GetMenuDataByFunctionId(e) {
        return this.zNa.get(e)
    }
    IsInMenuDataByFunctionId(e) {
        return this.zNa.has(e)
    }
    GId(e, t, i) {
        e = MathUtils_1.MathUtils.Clamp(e, 0, i.length - 1), t = MathUtils_1.MathUtils.Clamp(t, 0, i.length -
        1);
        return i[e] - i[t]
    }
    DJd(e) {
        var t = [{
                FunctionId: GameSettingsDefine_1.EFunction.SHADOWQUALITY,
                Key: "ShadowQuality",
                ScoreTable: MenuDefine_1.shadowQualityScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.NIAGARAQUALITY,
                Key: "NiagaraQuality",
                ScoreTable: MenuDefine_1.niagaraQualityScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.IMAGEDETAIL,
                Key: "ImageDetail",
                ScoreTable: MenuDefine_1.imageDetailScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.SCENEAO,
                Key: "SceneAo",
                ScoreTable: MenuDefine_1.sceneAoScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.ANTIALISING,
                Key: "AntiAliasing",
                ScoreTable: MenuDefine_1.antiAliasingScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.VOLUMEFOG,
                Key: "VolumeFog",
                ScoreTable: MenuDefine_1.volumeFogScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.VOLUMELIGHT,
                Key: "VolumeLight",
                ScoreTable: MenuDefine_1.volumeLightScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.MOTIONBLUR,
                Key: "MotionBlur",
                ScoreTable: MenuDefine_1.motionBlurScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.METALFX,
                Key: "MetalFxEnable",
                ScoreTable: MenuDefine_1.metalFxScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.BLOOM,
                Key: "BloomEnable",
                ScoreTable: MenuDefine_1.bloomScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.NPCDENSITY,
                Key: "NpcDensity",
                ScoreTable: MenuDefine_1.npcDensityScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.VegetationDensity,
                Key: "VegetationDensity",
                ScoreTable: MenuDefine_1.vegetationDensityScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.SUPERRESOLUTION,
                Key: "SuperResolution",
                ScoreTable: MenuDefine_1.superResolutionScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.RayTracedGI,
                Key: "RayTracingGI",
                ScoreTable: MenuDefine_1.rayTracingGIScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.RayTracedReflection,
                Key: "RayTracingReflection",
                ScoreTable: MenuDefine_1.rayTracingReflectionScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.RayTracedShadow,
                Key: "RayTracedShadow",
                ScoreTable: MenuDefine_1.rayTracedShadowScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL,
                Key: "LoadingRangeScaleLevel",
                ScoreTable: MenuDefine_1.pcLoadingRangeScores
            }, {
                FunctionId: GameSettingsDefine_1.EFunction.AnisoLevel,
                Key: "AnisoLevel",
                ScoreTable: MenuDefine_1.anisotropyScores
            }],
            i = {
                ShadowQuality: 0,
                NiagaraQuality: 0,
                ImageDetail: 0,
                SceneAo: 0,
                AntiAliasing: 0,
                VolumeFog: 0,
                VolumeLight: 0,
                MotionBlur: 0,
                MetalFxEnable: 0,
                BloomEnable: 0,
                NpcDensity: 0,
                SuperResolution: 0,
                RayTracingGI: 0,
                RayTracingReflection: 0,
                RayTracedShadow: 0,
                LoadingRangeScaleLevel: 0,
                AnisoLevel: 0
            };
        for (const [a, r] of e) {
            var n = t.find(e => e.FunctionId === a);
            n && (i[n.Key] = r)
        }
        return {
            recommended: i,
            fieldMappings: t
        }
    }
    FId() {
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv();
        if (void 0 === e) return 0;
        e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetDeviceRenderFeature(e);
        if (void 0 === e) return 0;
        var e = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetOtherChangedValue(e),
            {
                recommended: i,
                fieldMappings: e
            } = this.DJd(e);
        let n = 0;
        for (const g of e) {
            var a, r, s, o, _ = g.FunctionId;
            let e = i[g.Key],
                t = this.GetDataCacheOrCurValue(g.FunctionId) ?? 0;
            _ === GameSettingsDefine_1.EFunction.SUPERRESOLUTION && (s = a = _, [a, s, e] =
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.MapSuperResolutionRecommendValue(a, s,
                    e), r = this.GetDataCacheOrCurValue(a) ?? 0, s = this.GetDataCacheOrCurValue(s) ?? 0,
                a === GameSettingsDefine_1.EFunction.FSR ? (e = MenuDefine_1.superResolutionScores.length -
                    2, 1 === r && (t = MenuDefine_1.superResolutionScores.length - 2)) : (99 === e ? e = 2 :
                    e += 2, t = 99 === s ? 2 : s + 2), s = a === GameSettingsDefine_1.EFunction.NVIDIADLSS ?
                MenuDefine_1.nvidiaSuperResolutionScores : MenuDefine_1.superResolutionScores, g
                .ScoreTable = s, 0 === r) && (t = s.length - 1), (_ === GameSettingsDefine_1.EFunction
                .RayTracedGI || _ === GameSettingsDefine_1.EFunction.RayTracedReflection || _ ===
                GameSettingsDefine_1.EFunction.RayTracedShadow) && 0 < t ? (t = this.GetDataCacheOrCurValue(
                    GameSettingsDefine_1.EFunction.RayTracing) ?? 0, a = 4e3 / GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.DeviceScore, r = MathUtils_1.MathUtils.Clamp(a, .6, 3), s = this
                .GId(t, e, g.ScoreTable) * r, n += s, this.zhm?.set(_, s)) : (o = this.GId(t, e, g
                .ScoreTable), n += o, this.zhm?.set(_, o))
        }
        var e = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.IMAGEQUALITY) ?? 0,
            t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv() ?? 0,
            e = this.GId(e, t, MenuDefine_1.pcQualityLevelScores),
            t = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.RESOLUTION) ?? GameSettingsDefine_1
            .WINDOWS_RESOLUTION_INDEX,
            t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetResolutionByList(t),
            t = 40 * (t.X * t.Y / 3686400 - 1),
            f = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
                .HIGHESTFPS) ?? 0,
            f = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetFrameByList(f);
        return n += e + t + (f - 60) / 60 * 40
    }
    GetQualitySettingScoreMobilePlatform() {
        var e = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.MOBILERESOLUTION) ?? 0,
            e = MenuDefine_1.mobileResolutionScores[e],
            t = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction
                .HIGHESTFPS) ?? 0,
            t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetFrameByList(t) / 30,
            i = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.SHADOWQUALITY) ?? 0,
            n = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.NIAGARAQUALITY) ?? 0,
            a = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.IMAGEDETAIL) ?? 0,
            r = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.SCENEAO) ?? 0,
            s = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.ANTIALISING) ?? 0,
            o = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.VOLUMEFOG) ?? 0,
            _ = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.VOLUMELIGHT) ?? 0,
            f = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.MOTIONBLUR) ?? 0,
            g = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.FSR) ?? 0,
            u = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.METALFX) ?? 0,
            m = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.BLOOM) ?? 0,
            h = this.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.NPCDENSITY) ?? 0,
            D = MenuDefine_1.qualityLevelScores[GameSettingsDeviceRender_1.GameSettingsDeviceRender
                .GameQualitySettingLevel],
            i = MenuDefine_1.shadowQualityScores[MathUtils_1.MathUtils.Clamp(i, 0, MenuDefine_1
                .shadowQualityScores.length - 1)],
            n = (this.zhm.set(GameSettingsDefine_1.EFunction.SHADOWQUALITY, i), MenuDefine_1
                .niagaraQualityScores[MathUtils_1.MathUtils.Clamp(n, 0, MenuDefine_1.niagaraQualityScores
                    .length - 1)]),
            a = (this.zhm.set(GameSettingsDefine_1.EFunction.NIAGARAQUALITY, n), MenuDefine_1.imageDetailScores[
                MathUtils_1.MathUtils.Clamp(a, 0, MenuDefine_1.imageDetailScores.length - 1)]),
            r = (this.zhm.set(GameSettingsDefine_1.EFunction.IMAGEDETAIL, a), MenuDefine_1.sceneAoScores[
                MathUtils_1.MathUtils.Clamp(r, 0, MenuDefine_1.sceneAoScores.length - 1)]),
            s = (this.zhm.set(GameSettingsDefine_1.EFunction.SCENEAO, r), MenuDefine_1.antiAliasingScores[
                MathUtils_1.MathUtils.Clamp(s, 0, MenuDefine_1.antiAliasingScores.length - 1)]),
            o = (this.zhm.set(GameSettingsDefine_1.EFunction.ANTIALISING, s), MenuDefine_1.volumeFogScores[
                MathUtils_1.MathUtils.Clamp(o, 0, MenuDefine_1.volumeFogScores.length - 1)]),
            _ = (this.zhm.set(GameSettingsDefine_1.EFunction.VOLUMEFOG, o), MenuDefine_1.volumeLightScores[
                MathUtils_1.MathUtils.Clamp(_, 0, MenuDefine_1.volumeLightScores.length - 1)]),
            f = (this.zhm.set(GameSettingsDefine_1.EFunction.VOLUMELIGHT, _), MenuDefine_1.motionBlurScores[
                MathUtils_1.MathUtils.Clamp(f, 0, MenuDefine_1.motionBlurScores.length - 1)]),
            g = (this.zhm.set(GameSettingsDefine_1.EFunction.MOTIONBLUR, f), MenuDefine_1.amdFsrScores[
                MathUtils_1.MathUtils.Clamp(g, 0, MenuDefine_1.amdFsrScores.length - 1)]),
            u = (this.zhm.set(GameSettingsDefine_1.EFunction.FSR, g), MenuDefine_1.metalFxScores[MathUtils_1
                .MathUtils.Clamp(u, 0, MenuDefine_1.metalFxScores.length - 1)]),
            m = (this.zhm.set(GameSettingsDefine_1.EFunction.METALFX, u), MenuDefine_1.bloomScores[MathUtils_1
                .MathUtils.Clamp(m, 0, MenuDefine_1.bloomScores.length - 1)]),
            l = (this.zhm.set(GameSettingsDefine_1.EFunction.BLOOM, m), MenuDefine_1.npcDensityScores[
                MathUtils_1.MathUtils.Clamp(h, 0, MenuDefine_1.npcDensityScores.length - 1)]),
            h = (this.zhm.set(GameSettingsDefine_1.EFunction.NPCDENSITY, l), MenuDefine_1
                .vegetationDensityScores[MathUtils_1.MathUtils.Clamp(h, 0, MenuDefine_1.vegetationDensityScores
                    .length - 1)]),
            h = (this.zhm.set(GameSettingsDefine_1.EFunction.VegetationDensity, h), this.GetDataCacheOrCurValue(
                GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL) ?? 0),
            h = MenuDefine_1.mobileLoadingRangeScores[MathUtils_1.MathUtils.Clamp(h, 0, MenuDefine_1
                .mobileLoadingRangeScores.length - 1)],
            S = (this.zhm.set(GameSettingsDefine_1.EFunction.LOADINGRANGESCALELEVEL, h), this
                .GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.AnisoLevel) ?? 0),
            S = MenuDefine_1.anisotropyScores[MathUtils_1.MathUtils.Clamp(S, 0, MenuDefine_1.anisotropyScores
                .length - 1)],
            D = (this.zhm.set(GameSettingsDefine_1.EFunction.AnisoLevel, S), D + i + n + a + r + s + o + _ + f +
                g + u + m + l + h + S);
        return D * e * t
    }
    GetLoadPercentage() {
        if (Info_1.Info.IsMobilePlatform()) return 100 * this.GetQualitySettingScoreMobilePlatform() /
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceScore;
        if (Info_1.Info.IsPcPlatform()) {
            var t = this.FId();
            let e = 0;
            var i = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv(),
                i = (void 0 !== i && (e = i), MenuDefine_1.pcQualityLevelWeights[MathUtils_1.MathUtils.Clamp(e,
                    0, MenuDefine_1.pcQualityLevelWeights.length - 1)]),
                n = .25 * i,
                a = 60 + t * n;
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 92, "负载条评估", ["deviceWeight", i], [
                "deltaScore", t
            ], ["scaleFactor", n], ["finalLoad", a]), a
        }
        return 0
    }
    GetGameQualityLoadInfo() {
        var e = this.GetLoadPercentage();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Render", 40, "图像配置负载信息", ["DeviceScore",
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.DeviceScore
        ], ["LoadPercentage", e]), 80 < (e = MathUtils_1.MathUtils.Clamp(e, 0, 100)) ? {
            Desc: MenuDefine_1.SEETING_LOAD_OVER,
            Percentage: e,
            BarColor: MenuDefine_1.SEETING_LOAD_OVER_COLOR
        } : 60 < e ? {
            Desc: MenuDefine_1.SEETING_LOAD_LAGGY,
            Percentage: e,
            BarColor: MenuDefine_1.SEETING_LOAD_LAGGY_COLOR
        } : {
            Desc: MenuDefine_1.SEETING_LOAD_FLUID,
            Percentage: e,
            BarColor: MenuDefine_1.SEETING_LOAD_FLUID_COLOR
        }
    }
    GetGamepadOperationPreferences() {
        return LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .GamepadOperationPreferences, !1) ?? !1
    }
    CleanFilterCache() {
        this.ktu = void 0, this.Otu = void 0
    }
    GetFilterIndexByConfigId(t) {
        var i = FilterSettingAll_1.configFilterSettingAll.GetConfigList();
        if (void 0 !== i)
            for (let e = 0; e < i.length; e++)
                if (t === i[e].Id) return e;
        return 0
    }
    GetDataCacheOrCurValue(e) {
        return this.Yhm.has(e) ? this.Yhm.get(e) : GameSettingsManager_1.GameSettingsManager
            .IsGameSettingsAppliedOnOpenLoading ? GameSettingsManager_1.GameSettingsManager.GetCurrentValue(e) :
            GameSettingsManager_1.GameSettingsManager.GetInitValue(e, !1) ?? GameSettingsManager_1
            .GameSettingsManager.GetCurrentValue(e)
    }
    IsDataCacheContains(e) {
        return this.Yhm.has(e)
    }
    HasDataCache() {
        return 0 < this.Yhm.size
    }
    AddDataToTempCache(e, t) {
        this.Yhm.set(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshMenuSetting, e)
    }
    AddDataToTempOrSetValue(e, t) {
        this.GetMenuDataByFunctionId(e)
            ?.IsDataCache ? this.AddDataToTempCache(e, t) : GameSettingsManager_1.GameSettingsManager
            .HandleValueChange(e, t, 1)
    }
    InitDataCache() {
        this.Yhm.clear()
    }
    async ApplyDataCache() {
        let n = 0,
            a = 0;
        const r = new CustomPromise_1.CustomPromise,
            s = Array.from(this.Yhm.entries()),
            o = (this.Yhm.clear(), TimerSystem_1.GameplayTimerSystem.Forever(() => {
                a++;
                let e = 0;
                for (; n < s.length && e < 3;) {
                    var [t, i] = s[n];
                    GameSettingsManager_1.GameSettingsManager.HandleValueChange(t, i, 1), n++, e++
                }
                n >= s.length && TimerSystem_1.GameplayTimerSystem.Has(o) && (r.SetResult(!0),
                    TimerSystem_1.GameplayTimerSystem.Remove(o))
            }, 30));
        return await r.Promise, 30 * a
    }
    GetFilterConfigIdByIndex(e) {
        var t = FilterSettingAll_1.configFilterSettingAll.GetConfigList();
        return void 0 === t ? 1 : t[e]?.Id ?? 1
    }
    GetTopLoadImpactSettings(e = 4) {
        return this.zhm && 0 !== this.zhm.size ? Array.from(this.zhm.entries())
            .sort((e, t) => t[1] - e[1])
            .slice(0, e)
            .map(([e]) => this.zNa.get(e)
                ?.FunctionName ?? "") : []
    }
}
exports.MenuModel = MenuModel;
//# sourceMappingURL=MenuModel.js.map
