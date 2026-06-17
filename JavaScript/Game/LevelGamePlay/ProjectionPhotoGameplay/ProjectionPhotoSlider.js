"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoSlider = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    RenderDataManager_1 = require("../../Render/Data/RenderDataManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    RIGHT_RANGE_AUDIO_EVENT = "play_interact_camera_ui_slider_flash",
    VERTICAL_OFFSET_MIN = .45;
class ProjectionPhotoSlider extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.n6p = 0, this.W1f = 0, this.DNp = 0, this.s6p = !1, this.a6p = !1, this.h6p =
            void 0, this.Pl0 = void 0, this.Al0 = void 0, this.PO0 = void 0, this.u6p = void 0, this.vD0 =
            void 0, this.yD0 = void 0, this.Vo0 = !1, this.RX0 = !1, this.LX0 = !1, this.wX0 = !1, this.bX0 = !
            1, this.$pt = void 0, this.A2t = t => {
                this.Vo0 && this.s6p && (this.Vo0 = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnHorizontalSliderValueFirstChange));
                var i = this.a6p,
                    i = (this.a6p = Math.abs(t - this.W1f) < this.DNp, i !== this.a6p && this.PX0(this.a6p), !
                        i && this.a6p && AudioSystem_1.AudioSystem.PostEvent(RIGHT_RANGE_AUDIO_EVENT), this
                        .SD0(), this.F10(t)),
                    i = (this.Pl0?.SetNiagaraVarFloat("Offset", i), this.kNp(t, this.W1f)),
                    e = RenderDataManager_1.RenderDataManager.Get()
                    .GetSceneCaptureParameterCollection(),
                    s = this.s6p ? "BlurIntensity" : "ColorSplitIntensity";
                UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance
                    .GetWorld(), e, FNameUtil_1.FNameUtil.GetDynamicFName(s), i), Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("LevelPlay", 31, "[ProjectionPhotoView] OnValueChange:", ["Offset", t], [
                        "normalizedDistance", i
                    ], ["valueName", s], ["targetValue", UE.KismetMaterialLibrary.GetScalarParameterValue(
                        GlobalData_1.GlobalData.GameInstance.GetWorld(), e, FNameUtil_1.FNameUtil
                        .GetDynamicFName(s))])
            }, this.kgo = () => {
                this.FMd()
            }, this.jNp = () => {
                this.Ji0() || (this.RootItem?.SetUIActive(!0), this.Vo0 = !0)
            }, this.AX0 = (t, i) => {
                this.LX0 = this.RX0, this.s6p ? (t === InputMappingsDefine_1.axisMappings.UiIncrease ? this
                        .wX0 = 0 !== i : t === InputMappingsDefine_1.axisMappings.UiReduce && (this.bX0 = 0 !==
                            i), this.RX0 = this.wX0 || this.bX0) : this.RX0 = 0 !== i, this.LX0 && !this.RX0 &&
                    this.FMd()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UINiagara],
            [6, UE.UINiagara],
            [7, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        var t, i;
        return this.h6p = this.RootItem?.GetOwner()
            ?.GetComponentByClass(UE.UISliderComponent.StaticClass()), this.Ji0() ? (t = RenderDataManager_1
                .RenderDataManager.Get()
                .GetSceneCaptureParameterCollection(), i = this.s6p ? "BlurIntensity" : "ColorSplitIntensity",
                UE.KismetMaterialLibrary.SetScalarParameterValue(GlobalData_1.GlobalData.GameInstance
                .GetWorld(), t, FNameUtil_1.FNameUtil.GetDynamicFName(i), 0)) : this.h6p?.SetValue(this.n6p),
            this.h6p?.OnValueChangeCb.Bind(this.A2t), this.h6p?.OnPointUpCallBack.Bind(this.kgo), this.Pl0 =
            this.GetUiNiagara(0), this.Al0 = this.GetUiNiagara(5), this.Al0?.SetUIActive(!1), this.PO0 = this
            .GetUiNiagara(7), this.PO0?.SetUIActive(!1), this.AO0(), this.u6p = this.GetItem(4), this.u6p
            ?.SetUIActive(!1), this.vD0 = this.GetSprite(2), this.yD0 = this.GetSprite(3), this.Pl0
            ?.SetNiagaraVarFloat("Offset", this.F10(this.n6p)), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnProjectionPhotoFinishDrag, this.jNp), this.s6p ? InputDistributeController_1
            .InputDistributeController.BindAxes([InputMappingsDefine_1.axisMappings.UiIncrease,
                InputMappingsDefine_1.axisMappings.UiReduce
            ], this.AX0) : InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.UiScroll1, this.AX0), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(
                this.RootItem), super.OnBeforeStartAsync()
    }
    OnAfterShow() {
        this.RootItem?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.h6p?.OnValueChangeCb.Unbind(), this.h6p?.OnPointUpCallBack.Unbind(), this.s6p ?
            InputDistributeController_1.InputDistributeController.UnBindAxes([InputMappingsDefine_1.axisMappings
                .UiIncrease, InputMappingsDefine_1.axisMappings.UiReduce
            ], this.AX0) : InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.UiScroll1, this.AX0), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.jNp), this.$pt?.Clear(), this.$pt =
            void 0
    }
    SetConfig(t, i, e, s) {
        this.n6p = t, this.W1f = i, this.DNp = e, this.s6p = s
    }
    PX0(t) {
        this.$pt?.StopPlayingSequence(), this.$pt?.PlayLevelSequenceByName(t ? "On" : "Off")
    }
    FMd() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag), this.a6p && (
            this.Al0?.SetUIActive(!0), this.h6p?.SetSelfInteractive(!1), this.Pl0?.SetAlpha(.5), this.vD0
            ?.SetChangeColor(!1, this.vD0.changeColor), this.yD0?.SetChangeColor(!1, this.yD0.changeColor),
            this.vD0?.SetIsGray(!0), this.yD0?.SetIsGray(!0))
    }
    F10(t) {
        return this.s6p ? t : VERTICAL_OFFSET_MIN + t * (1 - VERTICAL_OFFSET_MIN)
    }
    UO0() {
        var t = this.DO0()
            ?.GetWidth() ?? 0;
        return 0 < t ? t : 0
    }
    DO0() {
        var t = this.h6p,
            i = t => t && 0 < t.GetWidth() ? t : void 0;
        if (t) {
            var e = i(t.FillArea);
            if (e) return e;
            e = i(t.HandleArea);
            if (e) return e;
            e = i(t.Fill);
            if (e) return e
        }
        return this.GetItem(1)
    }
    AO0() {
        var t, i;
        this.Ji0() || !this.PO0 || (i = this.UO0()) <= 0 || (t = this.s6p ? 1 : 1 - VERTICAL_OFFSET_MIN, t = (
                this.F10(this.W1f) - this.F10(.5)) / t * i, i = this.PO0.GetAnchorOffset(), this.PO0
            .SetAnchorOffset(new UE.Vector2D(t, i.Y)))
    }
    SD0() {
        var t = !this.a6p;
        this.vD0?.SetChangeColor(t, this.vD0.changeColor), this.yD0?.SetChangeColor(t, this.yD0.changeColor)
    }
    kNp(t, i) {
        var e = Math.max(i, 1 - i),
            s = Math.abs(t - i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 31,
            "[ProjectionPhotoView] GetNormalizedDistance:", ["value", t], ["targetValue", i], ["distance",
                s], ["dMax", e], ["value", s / e]), Math.min(s / e, 1)
    }
    Ji0() {
        return -1 === this.n6p && -1 === this.W1f
    }
    IsFinish() {
        return !!this.Ji0() || this.a6p
    }
}
exports.ProjectionPhotoSlider = ProjectionPhotoSlider;
//# sourceMappingURL=ProjectionPhotoSlider.js.map
