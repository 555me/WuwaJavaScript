"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonMapItemsView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LongPressButton_1 = require("../../../Util/LongPressButton"),
    WorldMapDefine_1 = require("../../WorldMapDefine");
class CommonMapItemsView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.b3o = void 0, this.q3o = void 0, this.NI0 = void 0, this.VI0 = void 0, this
            .P4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.WorldMapZoomBtnInput, -WorldMapDefine_1.SCALE_STEP, 1)
            }, this.w4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.WorldMapZoomBtnInput, WorldMapDefine_1.SCALE_STEP, 1)
            }, this.HI0 = () => {
                this.NI0?.()
            }, this.jI0 = () => {
                this.VI0?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UISliderComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.HI0],
            [4, this.jI0]
        ]
    }
    OnStart() {
        this.zsf(), this.SetMapChangeButtonActive(!1), this.SetSwitchButtonActive(!1), this
            .SetScaleSliderActive(!1)
    }
    zsf() {
        var t = this.GetButton(0),
            t = (t && (this.b3o = new LongPressButton_1.LongPressButton(t, this.w4o)), this.GetButton(1));
        t && (this.q3o = new LongPressButton_1.LongPressButton(t, this.P4o))
    }
    GetScaleSlider() {
        return this.GetSlider(2)
    }
    SetMapChangeButtonActive(t) {
        this.GetButton(3)
            ?.RootUIComp.SetUIActive(t)
    }
    SetSwitchButtonActive(t) {
        this.GetButton(4)
            ?.RootUIComp.SetUIActive(t)
    }
    SetScaleSliderActive(t) {
        this.GetSlider(2)
            ?.RootUIComp.SetUIActive(t), this.GetButton(0)
            ?.RootUIComp.SetUIActive(t), this.GetButton(1)
            ?.RootUIComp.SetUIActive(t)
    }
    SetBtnMapChangeFunction(t) {
        this.NI0 = t
    }
    SetBtnSwitchFunction(t) {
        this.VI0 = t
    }
    async CreateThenShow(t) {
        await this.CreateThenShowByResourceIdAsync("UiItem_DynMapBtn", t)
    }
    OnBeforeDestroy() {
        this.b3o?.OnDestroy(), this.q3o?.OnDestroy()
    }
}
exports.CommonMapItemsView = CommonMapItemsView;
//# sourceMappingURL=CommonMapItemsView.js.map
