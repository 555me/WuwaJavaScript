"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFilterStrengthSliderItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
FilterSettingController_1 = require("../../../../Menu/FilterSettingController");
FilterSettingViewModel_1 = require("../../../../Menu/SubViews/FilterSetting/FilterSettingViewModel");
class PhotoFilterStrengthSliderItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$tu = e =>
        {
            var t = this.Wtu;
            t && !t.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.IntensityNormalized) && (t.IntensityNormalized = e, t.OnSliderChanged?.(); this.GetText(0)?.SetText(t.IntensityString); this.PfM())
        };
        this.jtu = () =>
        {
            this.Wtu?.OnResetSingleParamClick?.(2);
            this.RefreshByViewModel()
        }
    }
    get Wtu()
    {
        return this.OpenParam
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISliderComponent], [7, UE.UIText], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.jtu]]
    }
    OnStart()
    {
        this.GetSlider(1)?.OnValueChangeCb.Bind(this.$tu)
    }
    OnBeforeDestroy()
    {
        this.GetSlider(1)?.OnValueChangeCb.Unbind()
    }
    RefreshByViewModel()
    {
        var e = this.Wtu;
        e && (this.GetSlider(1)?.SetValue(e.IntensityNormalized, !1); this.GetText(0)?.SetText(e.IntensityString); this.PfM())
    }
    PfM()
    {
        this.GetButton(8)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsFilterParamChanged(2))
    }
}
exports.PhotoFilterStrengthSliderItem = PhotoFilterStrengthSliderItem;
//# sourceMappingURL=PhotoFilterStrengthSliderItem.js.map
