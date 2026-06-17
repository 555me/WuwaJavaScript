"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemInspectViewBase = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
class ItemInspectViewBase extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Bzu = Vector2D_1.Vector2D.Create(), this.YCo = void 0, this.aot = !1, this
            .tQc = !1, this.iQc = !1, this.H_i = 0, this.rQc = 0, this.Pad = t => {
                t && (this.Bzu.X = 0, this.Bzu.Y = 0, this.oQc(this.Bzu, !1), t = t.GetLocalPointInPlane(), this
                    .Bzu.X = t.X, this.Bzu.Y = t.Y)
            }, this.B8i = t => {
                t && (t = t.GetLocalPointInPlane(), this.Bzu.X -= t.X, this.Bzu.Y = t.Y - this.Bzu.Y, this.oQc(
                    this.Bzu, !1), this.Bzu.X = t.X, this.Bzu.Y = t.Y)
            }, this.Aad = t => {
                this.nQc()
            }, this.lqt = () => {
                this.nQc(), this.sQc(Info_1.Info.IsInGamepad())
            }, this.q8i = (t, i) => {
                Info_1.Info.IsInGamepad() && i !== this.H_i && (this.H_i = -i, this.aQc())
            }, this.G8i = (t, i) => {
                Info_1.Info.IsInGamepad() && i !== this.rQc && (this.rQc = -i, this.aQc())
            }
    }
    ExecuteModifyTipText(t, i) {
        i()
    }
    ExecuteTriggerDialogues(t, i) {
        i()
    }
    OnTick(t) {
        ControllerHolder_1.ControllerHolder.ItemInspectController.UpdateItemInspect(t)
    }
    InitDrag(t) {
        this.YCo = t, this.kzu(), this.aot = !0
    }
    ClearDrag() {
        this.Ozu(), this.YCo = void 0, this.aot = !1, this.tQc = !1, this.H_i = 0, this.rQc = 0
    }
    SetInputEnable(t) {
        (this.aot = t) || this.nQc()
    }
    IsInteractingItem() {
        return this.tQc
    }
    kzu() {
        var t = this.YCo;
        t?.IsValid() && (t.OnPointerBeginDragCallBack.Bind(this.Pad), t.OnPointerDragCallBack.Bind(this.B8i), t
            .OnPointerEndDragCallBack.Bind(this.Aad), t.OnPointerDownCallBack.Bind(this.Pad), t
            .OnPointerCancelCallBack.Bind(this.Aad), t.OnPointerUpCallBack.Bind(this.Aad)), this.sQc(Info_1
            .Info.IsInGamepad()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .InputControllerChange, this.lqt)
    }
    Ozu() {
        var t = this.YCo;
        t?.IsValid() && (t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t
            .OnPointerEndDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerCancelCallBack
            .Unbind(), t.OnPointerUpCallBack.Unbind()), this.sQc(!1), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    sQc(t) {
        t ? this.iQc || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "ItemInspect 绑定手柄输入"),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.UiLookUp, this.q8i), InputDistributeController_1.InputDistributeController
            .BindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this.G8i), this.iQc = !0) : this.iQc && (
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "ItemInspect 解绑手柄输入"),
            InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1
                .axisMappings.UiLookUp, this.q8i), InputDistributeController_1.InputDistributeController
            .UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this.G8i), this.iQc = !1)
    }
    aQc() {
        this.Bzu.X = this.rQc, this.Bzu.Y = this.H_i, this.Bzu.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) ?
            this.nQc() : this.oQc(this.Bzu, !0)
    }
    oQc(t, i) {
        this.aot && (this.tQc = !0, ControllerHolder_1.ControllerHolder.ItemInspectController
            .ReceiveRotateInput(t, i))
    }
    nQc() {
        this.tQc = !1, ControllerHolder_1.ControllerHolder.ItemInspectController.ResetRotateInput()
    }
}
exports.ItemInspectViewBase = ItemInspectViewBase;
//# sourceMappingURL=ItemInspectViewBase.js.map
