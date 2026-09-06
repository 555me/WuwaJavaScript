"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FilterSettingController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FilterSettingAll_1 = require("../../../Core/Define/ConfigQuery/FilterSettingAll");
FilterSettingById_1 = require("../../../Core/Define/ConfigQuery/FilterSettingById");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
BattleUiControl_1 = require("../BattleUi/BattleUiControl");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
MenuDefine_1 = require("./MenuDefine");
FilterCameraComponent_1 = require("./SubViews/FilterSetting/FilterCameraComponent");
FilterSettingViewModel_1 = require("./SubViews/FilterSetting/FilterSettingViewModel");
class FilterSettingController extends UiControllerBase_1.UiControllerBase
{
    static get Wgu()
    {
        return CommonParamById_1.configCommonParamById.GetFloatConfig("FilterSettingLeftStickDeadZone") ?? 0
    }
    static get Qgu()
    {
        return CommonParamById_1.configCommonParamById.GetFloatConfig("FilterSettingLeftStickMoveFactor") ?? 1
    }
    static Clear()
    {
        return this.CameraComponent?.ClosePhotograph(), super.Clear()
    }
    static OnLeaveLevel()
    {
        return this.CameraComponent?.ClosePhotograph();
        this.SwitchFilter(!0), !0
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiSceneLastStepInLoadScene; this.EBu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiSceneLastStepInExitScene; this.IBu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LogOut; this.bBu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.THd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.bHd)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead; this.Jze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UiSceneLastStepInLoadScene; this.EBu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UiSceneLastStepInExitScene; this.IBu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LogOut; this.bBu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.THd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.bHd);
        this.CameraComponent && this.CameraComponent?.RemoveEntityEvents()
    }
    static async TryOpenExternalPreparedAsync()
    {
        return this.yil = this.$cu();
        this.yil && (this.CameraComponent = new FilterCameraComponent_1.FilterCameraComponent(async () => FilterSettingController.Ncu(), "FilterSettingView")), await this.CameraComponent.TryOpenPhotograph()
    }
    static async Ncu()
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("FilterSettingView"; this.yil)
    }
    static CreatePhotoFilterViewModel()
    {
        return this.yil = this.$cu();
        this.yil.OnIndexChanged = e =>
        {
            this.Btu(e; this.yil)
        };
        this.yil
    }
    static $cu()
    {
        var e = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        const n = new FilterSettingViewModel_1.FilterSettingViewModel;
        return n.InitFilterIndex = ModelManager_1.ModelManager.MenuModel.GetFilterIndexByConfigId(e);
        this.Btu(e, n);
        n.OnHideClick = () =>
        {
            n.IsHideByClick = !n.IsHideByClick
        };
        n.OnResetClick = () =>
        {
            var e = this.fYS(n);
            t = this.CYS(n);
            i = this.pYS(n);
            (e || t || i) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GlobalFilterFeatureResetTips")
        };
        n.OnResetAllSeniorParamClick = () =>
        {
            this.pYS(n)
        };
        n.OnResetPointClick = () =>
        {
            this.fYS(n)
        };
        n.OnResetSingleParamClick = e =>
        {
            var t;
            i = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
            r = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(i);
            r && (t = this.GetFilterDefaultValue(i, e), r[e] = t; 2 === e && (n.IntensityNormalized = t); this.pmu(n, i, r[0], r[1], r[2]); n.IsFilterChanged = !0)
        };
        n.OnConfirmClick = () =>
        {
            LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingId, ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingValues, ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GlobalFilterFeatureUseTips");
            n.IsApplyClicked = !0;
            ModelManager_1.ModelManager.MenuModel.IsEdited = !0
        };
        n.OnCloseClick = () =>
        {
            var e;
            n.IsFilterChanged && !n.IsApplyClicked ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(324)).FunctionMap.set(2, () =>
            {
                this.CloseViewAndReturnWorld()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.CloseViewAndReturnWorld()
        };
        n.OnPadChanged = () =>
        {
            var e, t;
            !n.PadLock && (e = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(e)) && (t[0] = n.HorizontalNormalized, t[1] = n.VerticalNormalized; this.pmu(n, e, t[0], t[1], t[2]); n.IsHideByPad = !0; n.IsFilterChanged = !0)
        };
        n.OnPadChangeStop = () =>
        {
            Info_1.Info.IsInGamepad() || (n.IsHideByPad = !1)
        };
        n.OnSliderChanged = () =>
        {
            var e = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
            t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(e);
            t && (t[2] = n.IntensityNormalized; this.pmu(n, e, t[0], t[1], t[2]); n.IsFilterChanged = !0)
        };
        n.OnSeniorSliderChanged = (e, t) =>
        {
            var i = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
            r = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(i);
            r && (r[e] = t; this.ANd(n, i, r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11], r[12]); n.IsFilterChanged = !0)
        };
        n.OnViewBeforeCreate = () =>
        {};
        n.OnViewBeforeStart = () =>
        {};
        n.OnViewBeforeShow = e =>
        {};
        n.OnViewAfterHide = e =>
        {};
        n.OnViewDestroy = () =>
        {
            ModelManager_1.ModelManager.MenuModel.CleanFilterCache()
        };
        n.OnDragBegin = () =>
        {
            this.CameraComponent?.OnDragBegin()
        };
        n.OnDragEnded = () =>
        {
            this.CameraComponent?.OnDragEnded()
        };
        n.OnDragMoved = e =>
        {
            this.CameraComponent?.OnDragMoved(e)
        };
        n.OnInputUiMoveForward = (e, t) =>
        {
            var i;
            !Info_1.Info.IsInGamepad() || MathUtils_1.MathUtils.InRangeArray(t, [-this.Wgu;
this.Wgu]) || void 0 === n.VerticalReal || n.IsHideByClick || n.IsOtherViewOpen ? (n.IsLeftStickVerticalMoved = !1; n.IsHideByPad = n.IsLeftStickHorizontalMoved) : (n.VerticalReal += t * this.Qgu; t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache, (i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t)) && (i[1] = n.VerticalNormalized; this.pmu(n, t, i[0], i[1], i[2]); n.IsFilterChanged = !0); n.IsHideByPad = !0; n.IsLeftStickVerticalMoved = !0)
        };
        n.OnInputUiMoveRight = (e, t) =>
        {
            var i;
            !Info_1.Info.IsInGamepad() || MathUtils_1.MathUtils.InRangeArray(t, [-this.Wgu;
this.Wgu]) || void 0 === n.HorizontalReal || n.IsHideByClick || n.IsOtherViewOpen ? (n.IsLeftStickHorizontalMoved = !1; n.IsHideByPad = n.IsLeftStickVerticalMoved) : (n.HorizontalReal += t * this.Qgu; t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache, (i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t)) && (i[0] = n.HorizontalNormalized; this.pmu(n, t, i[0], i[1], i[2]); n.IsFilterChanged = !0); n.IsHideByPad = !0; n.IsLeftStickHorizontalMoved = !0)
        };
        n.OnInputUiLookUp = (e, t) =>
        {
            this.CameraComponent?.OnInputUiLookUp(e, t)
        };
        n.OnInputUiTurn = (e, t) =>
        {
            this.CameraComponent?.OnInputUiTurn(e, t)
        };
        n.OnIndexChanged = e =>
        {
            e = ModelManager_1.ModelManager.MenuModel.GetFilterConfigIdByIndex(e);
            this.Btu(e, n)
        };
        n.OnLeftArrowClick = () =>
        {
            n.IsFilterChanged = !0
        };
        n.OnRightArrowClick = () =>
        {
            n.IsFilterChanged = !0
        }, n
    }
    static fYS(e)
    {
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !!i && (i[0] = this.GetFilterDefaultValue(t, 0), i[1] = this.GetFilterDefaultValue(t, 1); e.HorizontalNormalized = i[0]; e.VerticalNormalized = i[1]; this.pmu(e, t, i[0], i[1], i[2]); e.IsFilterChanged = !0)
    }
    static CYS(e)
    {
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !!i && (i[2] = this.GetFilterDefaultValue(t, 2); e.IntensityNormalized = i[2]; this.pmu(e, t, i[0], i[1], i[2]); e.IsFilterChanged = !0)
    }
    static pYS(e)
    {
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        if (!i) return !1;
        for (let e = 0; e < i.length; e++)
        {
            var r = e;
            r <= 2 || (i[e] = this.GetFilterDefaultValue(t, r))
        }
        return e.IsSeniorParamRefresh = !0;
        this.ANd(e, t, i[0], i[1], i[2], i[3], i[4], i[5], i[6], i[7], i[8], i[9], i[10], i[11], i[12]);
        e.IsFilterChanged = !0
    }
    static IsFilterParamChanged(e)
    {
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        r = e;
        return !(!i || r >= i.length || MathUtils_1.MathUtils.IsNearlyEqual(i[r]; this.GetFilterDefaultValue(t, e)))
    }
    static IsFilterPointChanged()
    {
        return this.IsFilterParamChanged(0) || this.IsFilterParamChanged(1)
    }
    static IsAnySeniorParamChanged()
    {
        var e = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(e);
        if (t)
            for (let e = 0; e < t.length; e++)
            {
                var i = e;
                if (!(i <= 2) && this.IsFilterParamChanged(i)) return !0
            }
        return !1
    }
    static Btu(e, t)
    {
        ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache = e;
        var i = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache;
        void 0 !== FilterSettingAll_1.configFilterSettingAll.GetConfigList() && ((i = i.get(e)) && (t.IntensityNormalized = i[2]; t.HorizontalNormalized = i[0]; t.VerticalNormalized = i[1]; this.pmu(t, e, i[0], i[1], i[2])); i = FilterSettingById_1.configFilterSettingById.GetConfig(e); t.FilterPadTexturePath = i?.PadTexturePath; t.FilterNameTextId = i?.NameTextId; t.IsSliderActive = 1 !== e; t.IsSeniorParamRefresh = !0)
    }
    static ApplyFilterSetting()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingId) ?? MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID;
        t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingValues);
        t ? (t = t.get(e)) && UE.KuroGISystem.SetKuroAdvancedModeScreenFilter(GlobalData_1.GlobalData.World, FilterSettingById_1.configFilterSettingById.GetConfig(e).LogicIndex, t[0], t[1], t[2], t[3] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[4] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[5] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[6] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[7] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[8] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[9] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[10] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[11] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, t[12] ?? MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE) : this.SetDefaultFilterSetting()
    }
    static SetDefaultFilterSetting()
    {
        UE.KuroGISystem.SetKuroAdvancedModeScreenFilter(GlobalData_1.GlobalData.World, FilterSettingById_1.configFilterSettingById.GetConfig(MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID).LogicIndex, MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SETTING_INTENSITY_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE)
    }
    static pmu(e, t, i, r, n)
    {
        var a = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        a ? this.ANd(e, t, i, r, n, a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12]) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 72, "未找到当前滤镜id相关的参数值", ["filterId", t])
    }
    static ANd(e, t, i, r, n, a, l, o, s, _, g, M, u, h, S)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 72, "设置全局滤镜值", ["filterId", t], ["horizontalNormalized", i], ["verticalNormalized", r], ["intensityNormalized", n], ["sharpenIntensity", a], ["brightness", l], ["contrast", o], ["colorTemperature", s], ["saturation", _], ["bloom", g], ["gamma", M], ["shadowIntensity", u], ["noiseIntensity", h], ["halation", S]), UE.KuroGISystem.SetKuroAdvancedModeScreenFilter(GlobalData_1.GlobalData.World, FilterSettingById_1.configFilterSettingById.GetConfig(t).LogicIndex, i, r, n, a, l, o, s, _, g, M, u, h, S)
    }
    static async CloseViewAndReturnWorld()
    {
        await this.OpenBlackScreen();
        var e = BattleUiControl_1.BattleUiControl.GetMainViewName();
        await UiManager_1.UiManager.NormalResetToViewAsync(e), await this.CloseBlackScreen()
    }
    static async OpenBlackScreen()
    {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(11, 3, "GraphicFilter", .5)
    }
    static async CloseBlackScreen()
    {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(11, "GraphicFilter", .5), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "GraphicFilter")
    }
    static GetFilterDefaultValue(e, t)
    {
        return 1 === e && 2 === t ? 1 : t <= 2 ? MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE : MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE
    }
    static RBu(e)
    {
        e ? (UE.KuroSequencePerformanceManager.ExecuteCommandInPerformance("r.Kuro.KuroEnableScreenFilter 0"), UE.KuroSequencePerformanceManager.ExecuteCommandInPerformance("r.BlueLightFilter.Disable 1"), UE.KuroSequencePerformanceManager.ExecuteCommandInPerformance("r.Tonemapper.BrightnessAndTextureDisable 1")) : UE.KuroSequencePerformanceManager.CloseKuroPerformanceMode()
    }
    static IsFilterSettingChange()
    {
        var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingId);
        if (e)
        {
            if (e !== MenuDefine_1.FILTER_SETTING_DEFAULT_FILTER_ID) return !0;
            var t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.FilterSettingValues);
            if (t)
            {
                var i = t.get(e);
                if (i)
                    for (const r of MenuDefine_1.filterSettingParams)
                        if (i[r] && i[r] !== this.GetFilterDefaultValue(e, r)) return !0
            }
        }
        return !1
    }
    static SwitchFilter(e)
    {
        e ? (e = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.ImageDisplayMode), GameSettingsUtils_1.GameSettingsUtils.ApplyImageDisplayMode(e)) : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 0")
    }
}
exports.FilterSettingController = FilterSettingController, (_a = FilterSettingController).CameraComponent = void 0;
FilterSettingController.yil = void 0;
FilterSettingController.Jze = e =>
{
    UiManager_1.UiManager.IsViewOpen("FilterSettingView") && UiManager_1.UiManager.CloseView("FilterSettingView")
};
FilterSettingController.THd = () =>
{
    ModelManager_1.ModelManager.PlotModel.IsInOverLevel("LevelC") && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Tonemapper.BrightnessAndTextureDisable 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.BlueLightFilter.Disable 1"))
};
FilterSettingController.bHd = () =>
{
    ModelManager_1.ModelManager.PlotModel.IsInOverLevel("LevelC") && _a.SwitchFilter(!0)
};
FilterSettingController.EBu = () =>
{
    _a.RBu(!0)
};
FilterSettingController.IBu = () =>
{
    _a.RBu(!1)
};
FilterSettingController.bBu = () =>
{
    _a.SwitchFilter(!1)
};
//# sourceMappingURL=FilterSettingController.js.map
