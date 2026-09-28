"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FilterSettingViewModel = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
FilterSettingAll_1 = require("../../../../../Core/Define/ConfigQuery/FilterSettingAll");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
MenuDefine_1 = require("../../MenuDefine");
class FilterSettingViewModel
{
    constructor()
    {
        this.Qtu = 0;
        this.Ycu = void 0;
        this.Ktu = void 0;
        this.Xtu = void 0;
        this.Ytu = void 0;
        this.zgu = void 0;
        this.Jgu = void 0;
        this.Nsu = void 0;
        this.Vsu = void 0;
        this.zcu = !1;
        this.Jcu = !1;
        this.Zgu = !0;
        this.GNd = !1;
        this.IsApplyClicked = !1;
        this.LBu = !1;
        this.IsLeftStickHorizontalMoved = !1;
        this.IsLeftStickVerticalMoved = !1;
        this.LastMoveVector = void 0;
        this.UpLeftPos = void 0;
        this.UpRightPos = void 0;
        this.DownLeftPos = void 0;
        this.UiCameraPhotographerStructure = void 0;
        this.PhotographOptionMap = new Map;
        this.EntityDisableId = 0;
        this.SetDisableEntity = void 0;
        this.CameraRotationLock = !1;
        this.PadLock = !1;
        this.InitFilterIndex = 0;
        this.FNd = void 0;
        this.OnHideClick = void 0;
        this.OnResetClick = void 0;
        this.OnResetPointClick = void 0;
        this.OnResetAllSeniorParamClick = void 0;
        this.OnResetSingleParamClick = void 0;
        this.OnConfirmClick = void 0;
        this.OnCloseClick = void 0;
        this.OnPadChanged = void 0;
        this.OnPadChangeStop = void 0;
        this.OnSliderChanged = void 0;
        this.OnSeniorSliderChanged = void 0;
        this.OnViewBeforeCreate = void 0;
        this.OnViewBeforeStart = void 0;
        this.OnViewBeforeShow = void 0;
        this.OnViewAfterHide = void 0;
        this.OnViewDestroy = void 0;
        this.OnDragMoved = void 0;
        this.OnDragBegin = void 0;
        this.OnDragEnded = void 0;
        this.OnInputUiLookUp = void 0;
        this.OnInputUiTurn = void 0;
        this.OnInputUiMoveForward = void 0;
        this.OnInputUiMoveRight = void 0;
        this.OnIndexChanged = void 0;
        this.OnLeftArrowClick = void 0;
        this.OnRightArrowClick = void 0
    }
    get ControlCameraRate()
    {
        return void 0 === this.Ycu && (this.Ycu = CommonParamById_1.configCommonParamById.GetIntConfig("ControlCameraRate") / CommonDefine_1.PERCENTAGE_FACTOR);
        this.Ycu
    }
    get CoordinateTextId()
    {
        return MenuDefine_1.FILTER_SETTING_COORDINATE_TEXT_ID
    }
    get IntensityNormalized()
    {
        return this.Ktu ?? MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE
    }
    set IntensityNormalized(i)
    {
        this.Ktu !== i && (this.Ktu = i; this.Qtu |= FilterSettingViewModel.Flags.IntensityNormalized)
    }
    get IntensityString()
    {
        return Math.round(100 * this.IntensityNormalized).toString()
    }
    get HorizontalNormalized()
    {
        return this.Xtu ?? MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE
    }
    set HorizontalNormalized(i)
    {
        var t, e;
        i = MathUtils_1.MathUtils.Clamp(i, 0, 1);
        this.eCu(i), void 0 !== this.UpLeftPos && void 0 !== this.UpRightPos && (t = this.UpLeftPos.X; e = this.UpRightPos.X; this.zgu = MathUtils_1.MathUtils.Lerp(t, e, i))
    }
    eCu(i)
    {
        this.Xtu !== i && (this.Xtu = MathUtils_1.MathUtils.Clamp(i, 0, 1); this.Qtu |= FilterSettingViewModel.Flags.HorizontalNormalized)
    }
    get HorizontalString()
    {
        return Math.round(MathUtils_1.MathUtils.Lerp(-5, 5; this.HorizontalNormalized)).toString()
    }
    get VerticalNormalized()
    {
        return this.Ytu ?? MenuDefine_1.DEFAULT_FILTER_SETTING_VALUE
    }
    set VerticalNormalized(i)
    {
        var t, e;
        i = MathUtils_1.MathUtils.Clamp(i, 0, 1);
        this.tCu(i), void 0 !== this.DownLeftPos && void 0 !== this.UpLeftPos && (t = this.DownLeftPos.Z; e = this.UpLeftPos.Z; this.Jgu = MathUtils_1.MathUtils.Lerp(t, e, i))
    }
    tCu(i)
    {
        this.Ytu !== i && (this.Ytu = MathUtils_1.MathUtils.Clamp(i, 0, 1); this.Qtu |= FilterSettingViewModel.Flags.VerticalNormalized)
    }
    get VerticalString()
    {
        return Math.round(MathUtils_1.MathUtils.Lerp(-5, 5; this.VerticalNormalized)).toString()
    }
    get HorizontalReal()
    {
        var i, t;
        return void 0 === this.zgu && void 0 !== this.UpLeftPos && void 0 !== this.UpRightPos && (i = this.UpLeftPos.X; t = this.UpRightPos.X; this.zgu = MathUtils_1.MathUtils.Lerp(i, t; this.HorizontalNormalized));
        this.zgu
    }
    set HorizontalReal(i)
    {
        var t, e;
        void 0 !== i && void 0 !== this.UpLeftPos && void 0 !== this.UpRightPos && (t = this.UpLeftPos.X; e = this.UpRightPos.X; this.zgu = MathUtils_1.MathUtils.Clamp(i, t, e); i = MathUtils_1.MathUtils.GetRoundToNDecimalPlaces(MathUtils_1.MathUtils.InverseLerp(this.zgu, t, e), 1); this.eCu(i))
    }
    get VerticalReal()
    {
        var i, t;
        return void 0 === this.Jgu && void 0 !== this.DownLeftPos && void 0 !== this.UpLeftPos && (i = this.DownLeftPos.Z; t = this.UpLeftPos.Z; this.Jgu = MathUtils_1.MathUtils.Lerp(i, t; this.VerticalNormalized));
        this.Jgu
    }
    set VerticalReal(i)
    {
        var t, e;
        void 0 !== i && void 0 !== this.DownLeftPos && void 0 !== this.UpLeftPos && (t = this.DownLeftPos.Z; e = this.UpLeftPos.Z; this.Jgu = MathUtils_1.MathUtils.Clamp(i, t, e); i = MathUtils_1.MathUtils.GetRoundToNDecimalPlaces(MathUtils_1.MathUtils.InverseLerp(this.Jgu, t, e), 1); this.tCu(i))
    }
    get FilterNameTextId()
    {
        return this.Nsu
    }
    set FilterNameTextId(i)
    {
        this.Nsu !== i && (this.Nsu = i; this.Qtu |= FilterSettingViewModel.Flags.FilterNameTextId)
    }
    get FilterPadTexturePath()
    {
        return this.Vsu
    }
    set FilterPadTexturePath(i)
    {
        this.Vsu !== i && (this.Vsu = i; this.Qtu |= FilterSettingViewModel.Flags.FilterPadTexturePath)
    }
    get IsHideByPad()
    {
        return this.zcu
    }
    set IsHideByPad(i)
    {
        this.zcu !== i && (this.zcu = i; this.Qtu |= FilterSettingViewModel.Flags.IsHideByPad; ModelManager_1.ModelManager.LoadingModel.IsShowUidView = !i)
    }
    get IsHideByClick()
    {
        return this.Jcu
    }
    set IsHideByClick(i)
    {
        this.Jcu !== i && (this.Jcu = i; this.Qtu |= FilterSettingViewModel.Flags.IsHideByClick; ModelManager_1.ModelManager.LoadingModel.IsShowUidView = !i)
    }
    get IsSliderActive()
    {
        return this.Zgu
    }
    set IsSliderActive(i)
    {
        this.Zgu !== i && (this.Zgu = i; this.Qtu |= FilterSettingViewModel.Flags.IsSliderActive)
    }
    get IsSeniorParamRefresh()
    {
        return this.GNd
    }
    set IsSeniorParamRefresh(i)
    {
        (this.GNd = i) && (this.Qtu |= FilterSettingViewModel.Flags.IsSeniorParamRefresh)
    }
    get IsFilterChanged()
    {
        return this.LBu
    }
    set IsFilterChanged(i)
    {
        (this.LBu = i) && (this.IsApplyClicked = !1, ModelManager_1.ModelManager.MenuModel.FilterChangedMap.set(ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache, !0))
    }
    get IsOtherViewOpen()
    {
        return UiManager_1.UiManager.IsViewOpen("HelpView")
    }
    get FilterList()
    {
        return void 0 === this.FNd && (this.FNd = [...FilterSettingAll_1.configFilterSettingAll.GetConfigList() ?? []]);
        this.FNd
    }
    get IsDirty()
    {
        return 0 !== this.Qtu
    }
    IsPropertyDirty(i)
    {
        return 0 != (this.Qtu & i)
    }
    CleanDirty()
    {
        this.Qtu = 0
    }
}(exports.FilterSettingViewModel = FilterSettingViewModel).Flags = {
    PointTexturePosition: 1,
    IntensityNormalized: 2,
    HorizontalNormalized: 4,
    VerticalNormalized: 8,
    FilterNameTextId: 16,
    FilterPadTexturePath: 32,
    IsHideByPad: 64,
    IsHideByClick: 128,
    IsSliderActive: 256,
    IsSeniorParamRefresh: 512
};
//# sourceMappingURL=FilterSettingViewModel.js.map
