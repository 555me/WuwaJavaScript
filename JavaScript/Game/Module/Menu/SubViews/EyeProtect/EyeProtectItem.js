"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EyeProtectSliderItem = exports.EyeProtectItem = void 0;
const UE = require("ue"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    MenuTool_1 = require("../../MenuTool");
class EyeProtectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.SelectCallback = void 0, this.CanExecuteChange = void 0,
            this.ScrollView = void 0, this.uWt = () => {
                this.SelectCallback?.(this.GridIndex)
            }, this.$6d = () => new EyeProtectSliderItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.uWt]
        ]
    }
    SetSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(t ? 1 : 0), this.GetItem(3)
            .SetUIActive(t)
    }
    Refresh(t, e, i) {
        this.Data = t, this.InitData(), e ? this.OnSelected(!1) : this.OnDeselected(!1)
    }
    InitData() {
        var t;
        this.Data && (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), this.Data.GetModeName()), this
            .Data.IsCustom() ? (this.GetItem(6)
                .SetUIActive(!1), this.GetItem(8)
                .SetUIActive(!0)) : (this.GetItem(6)
                .SetUIActive(!0), this.GetItem(8)
                .SetUIActive(!1)), this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(4), this.$6d), (t = this.Data.GetViewModel()
                .GetSliderDataList(this.Data.GetModeValue())) && this.ScrollView.RefreshByData(t), this
            .OnApply(GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1
                .EFunction.EyeProtectionMode)))
    }
    OnSelected(t) {
        this.SetSelected(!0)
    }
    OnDeselected(t) {
        this.SetSelected(!1)
    }
    OnApply(t) {
        this.GetItem(7)
            .SetUIActive(t === this.Data?.GetModeValue())
    }
}
exports.EyeProtectItem = EyeProtectItem;
class EyeProtectSliderItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.IsTemp = !1, this.CHs = t => {
            var e;
            this.Data && (this.Data.OnChangeValue(t), t = MenuTool_1.FunctionItemViewTool
                .GetSliderDisplayValue(this.Data.MenuData, t), e = this.IsTemp ? "k" : "", this.GetText(
                    0)
                .SetText(t.toString() + e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISliderComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSlider(1)
            .OnValueChangeCb.Bind(this.CHs)
    }
    Refresh(t, e, i) {
        var s = this.GetSlider(1),
            s = (s.SetMaxValue(t.MaxValue, !0, !1), s.SetMinValue(t.MinValue, !0, !1), s.SetValue(t.CurValue),
                this.IsTemp = t.FunctionId === GameSettingsDefine_1.EFunction.EyeProtectionTemp, this.AU(t),
                this.Data = t, MenuTool_1.FunctionItemViewTool.GetSliderDisplayValue(t.MenuData, t.CurValue)),
            t = this.IsTemp ? "k" : "";
        this.GetText(0)
            .SetText(s.toString() + t)
    }
    AU(t) {
        this.Data || (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), t.Title), this.IsTemp && (this
            .GetItem(3)
            .SetUIActive(!0), this.GetItem(4)
            .SetUIActive(!1)))
    }
}
exports.EyeProtectSliderItem = EyeProtectSliderItem;
//# sourceMappingURL=EyeProtectItem.js.map
