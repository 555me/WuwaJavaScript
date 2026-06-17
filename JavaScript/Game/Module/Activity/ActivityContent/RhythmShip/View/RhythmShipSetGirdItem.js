"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RhythmShipSetItemSlider = exports.RhythmShipSetItemSliderData = exports.RhythmShipSetItemBtn = exports
    .RhythmShipSetItemBtnData = exports.RhythmShipSetTitle = exports.RhythmShipSetTitleData = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipSetTitleData {
    constructor(t) {
        this.Data = t, this.GetTemplateIndex = () => 0, this.CreateProxy = () => {
            return new RhythmShipSetTitle
        }
    }
}
exports.RhythmShipSetTitleData = RhythmShipSetTitleData;
class RhythmShipSetTitle extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.YP = () => {
            UiManager_1.UiManager.OpenView("RhythmShipSetTipsView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.YP]
        ]
    }
    Refresh(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Text), this.GetButton(2)
            .RootUIComp.SetUIActive(1 === t.Type)
    }
}
exports.RhythmShipSetTitle = RhythmShipSetTitle;
class RhythmShipSetItemBtnData {
    constructor(t) {
        this.Data = t, this.GetTemplateIndex = () => 1, this.CreateProxy = () => {
            return new RhythmShipSetItemBtn
        }
    }
}
exports.RhythmShipSetItemBtnData = RhythmShipSetItemBtnData;
class RhythmShipSetItemBtn extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.TSC = void 0, this.YP = () => {
            this.TSC?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIText]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([7, UE.UIItem]), this.BtnBindInfo = [
            [1, this.YP]
        ]
    }
    Refresh(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Text), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(2), "RhythmShipSetItem_Btn"), this.TSC = t.BtnCallBack
    }
    GetBtnItem() {
        return this.GetButton(1)
            .RootUIComp
    }
    GetNavigationItem() {
        if (!Info_1.Info.IsInTouch()) return this.GetItem(7)
    }
}
exports.RhythmShipSetItemBtn = RhythmShipSetItemBtn;
class RhythmShipSetItemSliderData {
    constructor(t) {
        this.Data = t, this.GetTemplateIndex = () => 2, this.CreateProxy = () => {
            var t = new RhythmShipSetItemSlider;
            return t.OnSliderValueChangeCallBack = this.OnSliderValueChangeCallBack, t
        }, this.OnSliderValueChangeCallBack = void 0
    }
}
exports.RhythmShipSetItemSliderData = RhythmShipSetItemSliderData;
class RhythmShipSetItemSlider extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.OnSliderValueChangeCallBack = void 0, this.CHs = t => {
            t = Math.floor(t);
            this.OnSliderValueChangeCallBack?.(t), this.GetText(2)
                .SetText(t.toString())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISliderComponent],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        var t = this.GetSlider(1);
        t.SetMinValue(-RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE, !0), t.SetMaxValue(
                RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE, !0), t.OnValueChangeCb.Bind(this.CHs), t
            .SetValue(ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue, !0), this.GetText(2)
            .SetText(ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue.toString())
    }
    Refresh(t) {
        this.GetSlider(1)
            .SetValue(ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue, !0), this.GetText(2)
            .SetText(ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue.toString()), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(0), t.Text)
    }
}
exports.RhythmShipSetItemSlider = RhythmShipSetItemSlider;
//# sourceMappingURL=RhythmShipSetGirdItem.js.map
