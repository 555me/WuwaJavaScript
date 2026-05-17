"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoSlider = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    RenderDataManager_1 = require("../../Render/Data/RenderDataManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    ABSORPTION_SPEED = 20;
class ProjectionPhotoSlider extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.cFp = 0, this.W1f = 0, this.GDp = 0, this.dFp = !1, this.mFp = !1, this.gFp = void 0, this.fFp = void 0, this.CFp = void 0, this.pFp = void 0, this.vFp = !1, this.yFp = 0, this.z1f = 0, this.AQp = !1, this.A2t = t => {
            this.AQp && this.dFp && (this.AQp = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange)), this.mFp = Math.abs(t - this.W1f) < this.GDp, this.pFp?.SetUIActive(this.mFp);
            var t = this.FDp(t, this.W1f),
                e = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection(),
                i = this.dFp ? "BlurIntensity" : "ColorSplitIntensity";
            UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(i), t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] OnValueChange:", ["normalizedDistance", t], ["valueName", i], ["targetValue", UE.KismetMaterialLibrary.GetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(i))])
        }, this.kgo = () => {
            var t = this.CFp.GetAnchorOffsetX(),
                e = Math.round(t / this.yFp) * this.yFp;
            this.z1f = e - t, this.vFp = .001 < Math.abs(this.z1f), this.vFp || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag)
        }, this.fEp = () => {
            this.nKp() || (this.RootItem?.SetUIActive(!0), this.RootItem?.SetAlpha(1), this.AQp = !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t, e;
        return this.gFp = this.RootItem?.GetOwner()?.GetComponentByClass(UE.UISliderComponent.StaticClass()), this.nKp() ? (t = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection(), e = this.dFp ? "BlurIntensity" : "ColorSplitIntensity", UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(e), 0)) : this.gFp?.SetValue(this.cFp), this.gFp?.OnValueChangeCb.Bind(this.A2t), this.gFp?.OnPointUpCallBack.Bind(this.kgo), this.fFp = this.GetSprite(0), this.CFp = this.GetItem(1), this.pFp = this.GetItem(4), this.pFp?.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.fEp), this.yFp = this.fFp.GetWidth() / this.fFp.tileX, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] PointInterval:", ["PointInterval", this.yFp]), super.OnBeforeStartAsync()
    }
    OnAfterShow() {
        this.RootItem?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.gFp?.OnValueChangeCb.Unbind(), this.gFp?.OnPointUpCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.fEp)
    }
    SetConfig(t, e, i, s) {
        this.cFp = t, this.W1f = e, this.GDp = i, this.dFp = s
    }
    Tick(t) {
        var e, i;
        this.vFp && this.RootItem?.bIsUIActive && (i = this.CFp.GetAnchorOffsetX(), t = t / 1e3 * ABSORPTION_SPEED, e = this.z1f, t = i + (i = Math.min(Math.abs(e), t) * Math.sign(e)), this.z1f -= i, this.gFp?.SetValue(t / this.fFp.GetWidth()), this.CFp.SetAnchorOffsetX(t), Math.abs(this.z1f) <= .001 && (this.z1f = 0, this.vFp = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] OnPointUp:", ["offset", i], ["newOffset", t], ["remainOffset", this.z1f], ["NeedAbsorption", this.vFp])
    }
    FDp(t, e) {
        var i = Math.max(e, 1 - e),
            s = Math.abs(t - e);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] GetNormalizedDistance:", ["value", t], ["targetValue", e], ["distance", s], ["dMax", i], ["value", s / i]), Math.min(s / i, 1)
    }
    nKp() {
        return -1 === this.cFp && -1 === this.W1f
    }
    IsFinish() {
        return !!this.nKp() || this.mFp
    }
}
exports.ProjectionPhotoSlider = ProjectionPhotoSlider;
//# sourceMappingURL=ProjectionPhotoSlider.js.map