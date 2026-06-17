"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMachineSelectSlider = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    INTERVAL = .0225;
class TrapDefenseMachineSelectSlider extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.Index = 0, this.LCa = Vector2D_1.Vector2D.Create(),
            this.xi1 = Vector2D_1.Vector2D.Create(), this.Q_t = Vector2D_1.Vector2D.Create(), this.LKu = !1,
            this.Hwt = void 0, this.SliderPointerDownNotify = void 0, this.SliderValueChangeNotify = void 0,
            this.SliderEndDragNotify = void 0, this.VQu = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10, "触屏选择机关", ["Index", i]),
                    this.SliderValueChangeNotify?.(i)
            }, this.AKu = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10, "触屏选择机关按下"), this.Sequence
                    ?.StopSequenceByKey("ClickOut", !1, !0), this.Sequence?.PlaySequence("Click"), this.Index =
                    Math.floor(this.Hwt.Value), this.LKu = !0;
                i = i.pointerPosition;
                LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(i, this.LCa), this
                    .SliderPointerDownNotify?.()
            }, this.PKu = i => {
                var i = i.pointerPosition;
                LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(i, this.xi1), this.xi1.Subtraction(this
                    .LCa, this.Q_t), 0 !== this.Q_t.X && (i = this.Q_t.X * INTERVAL + this.Index, this.LCa
                    .DeepCopy(this.xi1), Math.floor(i) === this.Index ? this.Index = i : (this.Index = i,
                        i = Math.floor(this.Index), this.SetSliderValue(i, !0)))
            }, this.xKu = i => {
                this.LKu && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10, "触屏选择机关抬起"),
                    this.LKu = !1, this.Sequence?.StopSequenceByKey("Click", !1, !0), this.Sequence
                    ?.PlaySequence("ClickOut"), this.SliderEndDragNotify?.())
            }, this.DKu = i => {
                this.LKu && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10, "触屏选择机关结束拖拽"),
                    this.LKu = !1, this.Sequence?.PlaySequence("ClickOut"), this.SliderEndDragNotify?.())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISliderComponent],
            [1, UE.UIDraggableComponent]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Hwt = this.GetSlider(0),
            this.Hwt.OnValueChangeCb.Bind(this.VQu);
        var i = this.GetDraggable(1);
        i.OnPointerDownCallBack.Bind(this.AKu), i.OnPointerDragCallBack.Bind(this.PKu), i.OnPointerUpCallBack
            .Bind(this.xKu), i.OnPointerEndDragCallBack.Bind(this.DKu)
    }
    OnBeforeDestroy() {
        this.Sequence && (this.Sequence.Clear(), this.Sequence = void 0)
    }
    SetSliderValue(i, t) {
        this.Hwt.SetValue(i, t)
    }
    RefreshSliderMaxValue(i) {
        this.Hwt.SetMaxValue(i, !0, !1)
    }
}
exports.TrapDefenseMachineSelectSlider = TrapDefenseMachineSelectSlider;
//# sourceMappingURL=TrapDefenseMachineSelectSlider.js.map
