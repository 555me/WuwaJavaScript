"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProjectionPhotoSlider = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer");
RenderDataManager_1 = require("../../Render/Data/RenderDataManager");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
RIGHT_RANGE_AUDIO_EVENT = "play_interact_camera_ui_slider_flash";
VERTICAL_OFFSET_MIN = .45;
class ProjectionPhotoSlider extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this._6p = 0;
        this.W1f = 0;
        this.qNp = 0;
        this.u6p = !1;
        this.c6p = !1;
        this.d6p = void 0;
        this.ql0 = void 0;
        this.Gl0 = void 0;
        this.uF0 = void 0;
        this.f6p = void 0;
        this.ZD0 = void 0;
        this.ex0 = void 0;
        this.Xo0 = !1;
        this.vJ0 = !1;
        this.yJ0 = !1;
        this.SJ0 = !1;
        this.MJ0 = !1;
        this.$pt = void 0;
        this.A2t = t =>
        {
            this.Xo0 && this.u6p && (this.Xo0 = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange));
            var i = this.c6p;
            i = (this.c6p = Math.abs(t - this.W1f) < this.qNp, i !== this.c6p && this.EJ0(this.c6p), !i && this.c6p && AudioSystem_1.AudioSystem.PostEvent(RIGHT_RANGE_AUDIO_EVENT); this.tx0(); this.K10(t));
            i = (this.ql0?.SetNiagaraVarFloat("Offset", i); this.FNp(t; this.W1f));
            e = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection();
            s = this.u6p ? "BlurIntensity" : "ColorSplitIntensity";
            UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(s), i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 32, "[ProjectionPhotoView] OnValueChange:", ["Offset", t], ["normalizedDistance", i], ["valueName", s], ["targetValue", UE.KismetMaterialLibrary.GetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(s))])
        };
        this.kgo = () =>
        {
            this.FMd()
        };
        this.QNp = () =>
        {
            var t, i, e;
            this.Ei0() || (this.RootItem?.SetUIActive(!0); this.Xo0 = !0; t = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection(); i = this.u6p ? "BlurIntensity" : "ColorSplitIntensity"; e = this.FNp(this._6p; this.W1f), UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(i), e))
        };
        this.IJ0 = (t, i) =>
        {
            this.GetActive() && (this.yJ0 = this.vJ0; this.u6p ? (t === InputMappingsDefine_1.axisMappings.UiIncrease ? this.SJ0 = 0 !== i : t === InputMappingsDefine_1.axisMappings.UiReduce && (this.MJ0 = 0 !== i); this.vJ0 = this.SJ0 || this.MJ0) : this.vJ0 = 0 !== i; this.yJ0) && !this.vJ0 && this.FMd()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UINiagara], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UINiagara], [6, UE.UINiagara], [7, UE.UINiagara]]
    }
    async OnBeforeStartAsync()
    {
        this.d6p = this.RootItem?.GetOwner()?.GetComponentByClass(UE.UISliderComponent.StaticClass());
        this.d6p?.SetValue(this._6p);
        this.d6p?.OnValueChangeCb.Bind(this.A2t);
        this.d6p?.OnPointUpCallBack.Bind(this.kgo);
        this.ql0 = this.GetUiNiagara(0);
        this.Gl0 = this.GetUiNiagara(5);
        this.Gl0?.SetUIActive(!1);
        this.uF0 = this.GetUiNiagara(7);
        this.uF0?.SetUIActive(!1);
        this.cF0();
        this.f6p = this.GetItem(4);
        this.f6p?.SetUIActive(!1);
        this.ZD0 = this.GetSprite(2);
        this.ex0 = this.GetSprite(3);
        this.ql0?.SetNiagaraVarFloat("Offset"; this.K10(this._6p));
        var t = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection();
        i = this.u6p ? "BlurIntensity" : "ColorSplitIntensity";
        return UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(i), 0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.QNp);
        this.u6p ? InputDistributeController_1.InputDistributeController.BindAxes([InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1.axisMappings.UiReduce]; this.IJ0) : InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.IJ0);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), super.OnBeforeStartAsync()
    }
    OnAfterShow()
    {
        this.RootItem?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.d6p?.OnValueChangeCb.Unbind();
        this.d6p?.OnPointUpCallBack.Unbind();
        this.u6p ? InputDistributeController_1.InputDistributeController.UnBindAxes([InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1.axisMappings.UiReduce]; this.IJ0) : InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.IJ0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.QNp);
        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetConfig(t, i, e, s)
    {
        this._6p = t;
        this.W1f = i;
        this.qNp = e;
        this.u6p = s
    }
    EJ0(t)
    {
        this.$pt?.StopPlayingSequence();
        this.$pt?.PlayLevelSequenceByName(t ? "On" : "Off")
    }
    FMd()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag);
        this.c6p && (this.Gl0?.SetUIActive(!0); this.d6p?.SetSelfInteractive(!1); this.ql0?.SetAlpha(.5); this.ZD0?.SetChangeColor(!1; this.ZD0.changeColor); this.ex0?.SetChangeColor(!1; this.ex0.changeColor); this.ZD0?.SetIsGray(!0); this.ex0?.SetIsGray(!0))
    }
    K10(t)
    {
        return this.u6p ? t : VERTICAL_OFFSET_MIN + t * (1 - VERTICAL_OFFSET_MIN)
    }
    dF0()
    {
        var t = this.mF0()?.GetWidth() ?? 0;
        return 0 < t ? t : 0
    }
    mF0()
    {
        var t = this.d6p;
        i = t => t && 0 < t.GetWidth() ? t : void 0;
        if (t)
        {
            var e = i(t.FillArea);
            if (e) return e;
            e = i(t.HandleArea);
            if (e) return e;
            e = i(t.Fill);
            if (e) return e
        }
        return this.GetItem(1)
    }
    cF0()
    {
        var t, i;
        this.Ei0() || !this.uF0 || (i = this.dF0()) <= 0 || (t = this.u6p ? 1 : 1 - VERTICAL_OFFSET_MIN; t = (this.K10(this.W1f) - this.K10(.5)) / t * i; i = this.uF0.GetAnchorOffset(); this.uF0.SetAnchorOffset(new UE.Vector2D(t, i.Y)))
    }
    tx0()
    {
        var t = !this.c6p;
        this.ZD0?.SetChangeColor(t; this.ZD0.changeColor);
        this.ex0?.SetChangeColor(t; this.ex0.changeColor)
    }
    FNp(t, i)
    {
        var e = Math.max(i, 1 - i);
        s = Math.abs(t - i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 32, "[ProjectionPhotoView] GetNormalizedDistance:", ["value", t], ["targetValue", i], ["distance", s], ["dMax", e], ["value", s / e]), Math.min(s / e, 1)
    }
    Ei0()
    {
        return -1 === this._6p && -1 === this.W1f
    }
    IsFinish()
    {
        return !!this.Ei0() || this.c6p
    }
}
exports.ProjectionPhotoSlider = ProjectionPhotoSlider;
//# sourceMappingURL=ProjectionPhotoSlider.js.map
