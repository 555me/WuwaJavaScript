"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FilterSeniorParamSliderItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FilterSettingViewModel_1 = require("./FilterSettingViewModel");
class FilterSeniorParamSliderItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ParentViewModel = void 0, this.DNd = void 0, this.$tu = (t, i = 0) => {
            var e;
            this.ParentViewModel?.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags
                .IsSeniorParamRefresh) || (e = (t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, this.DNd
                    .RangeMin, this.DNd.RangeMax)) / this.DNd.Ratio, this.ParentViewModel
                ?.OnSeniorSliderChanged?.(this.DNd.ParamIndex, e), this.GetText(0)
                .SetText("" + Math.round(t) + this.DNd.Unit))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISliderComponent],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    OnStart() {
        this.GetSlider(1)
            .OnValueChangeCb.Bind(this.$tu)
    }
    Refresh(t, i, e) {
        this.DNd = t, this.GetSprite(4)
            ?.SetUIActive(t.IsNeedSpecialBg), this.GetSprite(3)
            ?.SetUIActive(!t.IsNeedSpecialBg), this.GetItem(5)
            ?.SetUIActive(!t.IsNeedSpecialBg), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.Name);
        var t = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache,
            t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        t ? (t = t[this.DNd.ParamIndex], t = Math.round(t * this.DNd.Ratio), this.GetText(0)
            .SetText("" + t + this.DNd.Unit), t = MathUtils_1.MathUtils.RangeClamp(t, this.DNd.RangeMin,
                this.DNd.RangeMax, 0, 1), this.GetSlider(1)
            ?.SetValue(t, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 71,
            "全局滤镜高级参数未找到默认值", ["param", this.DNd.ParamIndex])
    }
}
exports.FilterSeniorParamSliderItem = FilterSeniorParamSliderItem;
//# sourceMappingURL=FilterSeniorParamSliderItem.js.map
