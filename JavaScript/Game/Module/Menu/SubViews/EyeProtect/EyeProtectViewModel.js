"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EyeProtectViewModel = void 0;
const UE = require("ue"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
    GameSettingsUtils_1 = require("../../../../GameSettings/GameSettingsUtils"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise"),
    MenuData_1 = require("../../MenuData"),
    FilterCameraComponent_1 = require("../FilterSetting/FilterCameraComponent"),
    EyeProtectController_1 = require("./EyeProtectController"),
    EyeProtectData_1 = require("./EyeProtectData");
class EyeProtectViewModel {
    constructor() {
        this.MenuMetaData = void 0, this.ModeMetaData = void 0, this.ModeCurValue = void 0, this
            .FilterCameraComponent = void 0, this.IsModeDirty = !1, this.IsSliderDirty = !1, this
            .SliderDataListMap = new Map, this.ParamStrong = void 0, this.ParamWeak = void 0, this.Z6d = [
                GameSettingsDefine_1.EFunction.EyeProtectionTemp, GameSettingsDefine_1.EFunction
                .EyeProtectionStrength, GameSettingsDefine_1.EFunction.EyeProtectionBrightness, GameSettingsDefine_1
                .EFunction.EyeProtectionTexture
            ], this.OnSliderValueChange = void 0, this.OnDragMoved = e => {
                this.FilterCameraComponent?.OnDragMoved(e)
            }, this.OnDragBegin = () => {
                this.FilterCameraComponent?.OnDragBegin()
            }, this.OnDragEnded = () => {
                this.FilterCameraComponent?.OnDragEnded()
            }, this.OnInputUiLookUp = (e, t) => {
                this.FilterCameraComponent?.OnInputUiLookUp(e, t)
            }, this.OnInputUiTurn = (e, t) => {
                this.FilterCameraComponent?.OnInputUiTurn(e, t)
            }, this.MenuMetaData = ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(
                GameSettingsDefine_1.EFunction.EyeProtection);
        var e = GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap.get(GameSettingsDefine_1.EFunction
            .EyeProtectionMode);
        e && (this.ModeMetaData = new MenuData_1.MenuData(e), this.ModeCurValue = GameSettingsManager_1
            .GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.EyeProtectionMode))
    }
    get IsDirty() {
        return 2 !== this.ModeCurValue ? this.IsModeDirty : this.IsModeDirty || this.IsSliderDirty
    }
    async BuildComponentAndOpen() {
        return void 0 === this.FilterCameraComponent && (this.FilterCameraComponent = new FilterCameraComponent_1
                .FilterCameraComponent(async () => ControllerHolder_1.ControllerHolder.EyeProtectController
                    .BuildViewModelAndOpen(this), "EyeProtectView")), await this.FilterCameraComponent
            .TryOpenPhotograph()
    }
    OnModeValueChange(e) {
        if (this.ModeCurValue = e, GameSettingsUtils_1.GameSettingsUtils.ApplyEyeProtectionMode(e), 2 === e)
            for (const t of this.GetSliderDataList(e)) t.OnSetValue();
        this.IsModeDirty = GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1
            .EFunction.EyeProtectionMode) !== e
    }
    OnModeValueApply() {
        this.IsModeDirty && (GameSettingsManager_1.GameSettingsManager.HandleValueChange(GameSettingsDefine_1
            .EFunction.EyeProtectionMode, this.ModeCurValue, 1), this.IsModeDirty = !1)
    }
    GetTitle() {
        return this.MenuMetaData.FunctionName
    }
    GetModeMetaData() {
        return this.ModeMetaData
    }
    GetModeDataList() {
        var t = [];
        for (let e = 0; e < this.ModeMetaData.OptionsValueList.length; e++) t.push(new EyeProtectData_1
            .EyeProtectItemData(this.ModeMetaData.OptionsValueList[e], this.ModeMetaData.OptionsNameList[e],
                this));
        return t
    }
    async InitParam() {
        this.SliderDataListMap.clear();
        var e = new LoadAsyncPromise_1.LoadAsyncPromise(EyeProtectController_1.EYEPROTECT_STRONG_DA_PATH, UE
                .KuroScreenBlueLightFilterParameter),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(EyeProtectController_1.EYEPROTECT_WEAK_DA_PATH, UE
                .KuroScreenBlueLightFilterParameter);
        await Promise.all([e.Promise.then(e => {
            e && (this.ParamStrong = e)
        }), t.Promise.then(e => {
            e && (this.ParamWeak = e)
        })])
    }
    InitSliderDataList(e) {
        var t = [];
        for (const s of this.Z6d) {
            var i = GameSettingsManager_1.GameSettingsManager.ValidApplyConfigMap.get(s);
            i && (i = new MenuData_1.MenuData(i), i = new EyeProtectData_1.EyeProtectSliderData(i, this, e), t.push(
                i))
        }
        this.SliderDataListMap.set(e, t)
    }
    GetSliderDataList(e) {
        return this.SliderDataListMap.get(e)
    }
}
exports.EyeProtectViewModel = EyeProtectViewModel;
//# sourceMappingURL=EyeProtectViewModel.js.map
