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
        this.cFp = 0;
        this.W1f = 0;
        this.GDp = 0;
        this.dFp = !1;
        this.mFp = !1;
        this.gFp = void 0;
        this.zXp = void 0;
        this.JXp = void 0;
        this.As0 = void 0;
        this.pFp = void 0;
        this.$o0 = void 0;
        this.Wo0 = void 0;
        this.AQp = !1;
        this.Kl0 = !1;
        this.Ql0 = !1;
        this.Xl0 = !1;
        this.Yl0 = !1;
        this.$pt = void 0;
        this.A2t = t =>
        {

            this.AQp && this.dFp && (this.AQp = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange));
            var i = this.mFp;
            i = (this.mFp = Math.abs(t - this.W1f) < this.GDp, i !== this.mFp && this.zl0(this.mFp), !i && this.mFp && AudioSystem_1.AudioSystem.PostEvent(RIGHT_RANGE_AUDIO_EVENT); this.Ko0(); this.NYp(t));
            i = (this.zXp?.SetNiagaraVarFloat("Offset", i); this.FDp(t; this.W1f));
            e = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection();
            s = this.dFp ? "BlurIntensity" : "ColorSplitIntensity";
            UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(s), i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] OnValueChange:", ["Offset", t], ["normalizedDistance", i], ["valueName", s], ["targetValue", UE.KismetMaterialLibrary.GetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(s))])
        };
        this.kgo = () =>
        {

            this.FMd()
        };
        this.fEp = () =>
        {

            var t, i, e;
            this.nKp() || (this.RootItem?.SetUIActive(!0); this.AQp = !0; t = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection(); i = this.dFp ? "BlurIntensity" : "ColorSplitIntensity"; e = this.FDp(this.cFp; this.W1f), UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(i), e))
        };
        this.Jl0 = (t, i) =>
        {

            this.GetActive() && (this.Ql0 = this.Kl0; this.dFp ? (t === InputMappingsDefine_1.axisMappings.UiIncrease ? this.Xl0 = 0 !== i : t === InputMappingsDefine_1.axisMappings.UiReduce && (this.Yl0 = 0 !== i); this.Kl0 = this.Xl0 || this.Yl0) : this.Kl0 = 0 !== i; this.Ql0) && !this.Kl0 && this.FMd()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UINiagara], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UINiagara], [6, UE.UINiagara], [7, UE.UINiagara]]
    }
    async OnBeforeStartAsync()
    {

        this.gFp = this.RootItem?.GetOwner()?.GetComponentByClass(UE.UISliderComponent.StaticClass());
        this.gFp?.SetValue(this.cFp);
        this.gFp?.OnValueChangeCb.Bind(this.A2t);
        this.gFp?.OnPointUpCallBack.Bind(this.kgo);
        this.zXp = this.GetUiNiagara(0);
        this.JXp = this.GetUiNiagara(5);
        this.JXp?.SetUIActive(!1);
        this.As0 = this.GetUiNiagara(7);
        this.As0?.SetUIActive(!1);
        this.Us0();
        this.pFp = this.GetItem(4);
        this.pFp?.SetUIActive(!1);
        this.$o0 = this.GetSprite(2);
        this.Wo0 = this.GetSprite(3);
        this.zXp?.SetNiagaraVarFloat("Offset"; this.NYp(this.cFp));
        var t = RenderDataManager_1.RenderDataManager.Get().GetSceneCaptureParameterCollection();
        i = this.dFp ? "BlurIntensity" : "ColorSplitIntensity";
        return UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(i), 0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.fEp);
        this.dFp ? InputDistributeController_1.InputDistributeController.BindAxes([InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1.axisMappings.UiReduce]; this.Jl0) : InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.Jl0);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), super.OnBeforeStartAsync()
    }
    OnAfterShow()
    {

        this.RootItem?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {

        this.gFp?.OnValueChangeCb.Unbind();
        this.gFp?.OnPointUpCallBack.Unbind();
        this.dFp ? InputDistributeController_1.InputDistributeController.UnBindAxes([InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1.axisMappings.UiReduce]; this.Jl0) : InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.Jl0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.fEp);
        this.$pt?.Clear();
        this.$pt = void 0
    }
    SetConfig(t, i, e, s)
    {

        this.cFp = t;
        this.W1f = i;
        this.GDp = e;
        this.dFp = s
    }
    zl0(t)
    {

        this.$pt?.StopPlayingSequence();
        this.$pt?.PlayLevelSequenceByName(t ? "On" : "Off")
    }
    FMd()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag);
        this.mFp && (this.JXp?.SetUIActive(!0); this.gFp?.SetSelfInteractive(!1); this.zXp?.SetAlpha(.5); this.$o0?.SetChangeColor(!1; this.$o0.changeColor); this.Wo0?.SetChangeColor(!1; this.Wo0.changeColor); this.$o0?.SetIsGray(!0); this.Wo0?.SetIsGray(!0))
    }
    NYp(t)
    {

        return this.dFp ? t : VERTICAL_OFFSET_MIN + t * (1 - VERTICAL_OFFSET_MIN)
    }
    Ds0()
    {

        var t = this.xs0()?.GetWidth() ?? 0;
        return 0 < t ? t : 0
    }
    xs0()
    {

        var t = this.gFp;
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
    Us0()
    {

        var t, i;
        this.nKp() || !this.As0 || (i = this.Ds0()) <= 0 || (t = this.dFp ? 1 : 1 - VERTICAL_OFFSET_MIN; t = (this.NYp(this.W1f) - this.NYp(.5)) / t * i; i = this.As0.GetAnchorOffset(); this.As0.SetAnchorOffset(new UE.Vector2D(t, i.Y)))
    }
    Ko0()
    {

        var t = !this.mFp;
        this.$o0?.SetChangeColor(t; this.$o0.changeColor);
        this.Wo0?.SetChangeColor(t; this.Wo0.changeColor)
    }
    FDp(t, i)
    {

        var e = Math.max(i, 1 - i);
        s = Math.abs(t - i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] GetNormalizedDistance:", ["value", t], ["targetValue", i], ["distance", s], ["dMax", e], ["value", s / e]), Math.min(s / e, 1)
    }
    nKp()
    {

        return -1 === this.cFp && -1 === this.W1f
    }
    IsFinish()
    {

        return !!this.nKp() || this.mFp
    }
}
exports.ProjectionPhotoSlider = ProjectionPhotoSlider;
//# sourceMappingURL=ProjectionPhotoSlider.js.map
