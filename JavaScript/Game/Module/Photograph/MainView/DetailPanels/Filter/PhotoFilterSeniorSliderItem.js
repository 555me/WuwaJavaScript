"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFilterSeniorSliderItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
FilterSettingController_1 = require("../../../../Menu/FilterSettingController");
FilterSettingViewModel_1 = require("../../../../Menu/SubViews/FilterSetting/FilterSettingViewModel");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoFilterSeniorSliderItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ParentViewModel = void 0;
        this.OnParamValueChanged = void 0;
        this.DNd = void 0;
        this.$tu = t =>
        {
            var i;
            this.ParentViewModel?.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.IsSeniorParamRefresh) || (i = (t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1; this.DNd.RangeMin; this.DNd.RangeMax)) / this.DNd.Ratio; this.ParentViewModel?.OnSeniorSliderChanged?.(this.DNd.ParamIndex, i); this.GetText(0).SetText("" + Math.round(t) + this.DNd.Unit); this.oZS(); this.OnParamValueChanged?.())
        };
        this.jtu = () =>
        {
            this.ParentViewModel?.OnResetSingleParamClick?.(this.DNd.ParamIndex);
            this.OBe();
            this.OnParamValueChanged?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISliderComponent], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIItem], [7, UE.UIText], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.jtu]]
    }
    OnStart()
    {
        this.GetSlider(1).OnValueChangeCb.Bind(this.$tu)
    }
    Refresh(t, i, e)
    {
        this.DNd = t;
        this.GetSprite(4)?.SetUIActive(t.IsNeedSpecialBg);
        this.GetSprite(3)?.SetUIActive(!t.IsNeedSpecialBg);
        this.GetItem(5)?.SetUIActive(!t.IsNeedSpecialBg), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.Name);
        this.OBe()
    }
    GetKey(t, i)
    {
        return t.ParamIndex
    }
    OBe()
    {
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache;
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        t ? (t = t[this.DNd.ParamIndex]; t = Math.round(t * this.DNd.Ratio); this.GetText(0).SetText("" + t + this.DNd.Unit); t = MathUtils_1.MathUtils.RangeClamp(t; this.DNd.RangeMin; this.DNd.RangeMax, 0, 1); this.GetSlider(1)?.SetValue(t, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 72, "全局滤镜高级参数未找到默认值", ["param";
this.DNd.ParamIndex]);
        this.oZS()
    }
    oZS()
    {
        this.GetButton(8)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsFilterParamChanged(this.DNd.ParamIndex))
    }
}
exports.PhotoFilterSeniorSliderItem = PhotoFilterSeniorSliderItem;
//# sourceMappingURL=PhotoFilterSeniorSliderItem.js.map
