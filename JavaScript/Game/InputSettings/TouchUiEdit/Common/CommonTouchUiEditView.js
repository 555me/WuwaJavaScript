"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonTouchUiEditView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    TouchUiEditController_1 = require("../TouchUiEditController"),
    TouchUiEditProxy_1 = require("../TouchUiEditProxy"),
    TouchUiEditViewModel_1 = require("../TouchUiEditViewModel");
class CommonTouchUiEditView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.q$u = void 0, this.pgt = void 0, this.vgt = void 0, this.EQu = void 0, this
            .Ogt = () => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(105);
                i.FunctionMap.set(2, () => {
                    this.q$u.Reset()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }, this.Fgt = () => {
                this.q$u.Save()
            }, this.Vgt = () => {
                var i;
                this.q$u.IsEdited() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(104))
                    .FunctionMap.set(1, () => {
                        this.q$u.ResetEditData(), this.CloseMe()
                    }), i.FunctionMap.set(2, () => {
                        this.q$u.Save(!1), this.CloseMe()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : (
                    this.q$u.ResetEditData(), this.CloseMe())
            }, this.qgt = i => {
                this.q$u.SetScale(i)
            }, this.Ngt = i => {
                this.q$u.SetAlpha(i)
            }, this.Sgt = () => {
                this.q$u.SetOffsetDeltaY(-1)
            }, this.ygt = () => {
                this.q$u.SetOffsetDeltaY(0)
            }, this.Igt = () => {
                this.q$u.SetOffsetDeltaY(1)
            }, this.Tgt = () => {
                this.q$u.SetOffsetDeltaY(0)
            }, this.Lgt = () => {
                this.q$u.SetOffsetDeltaX(-1)
            }, this.Dgt = () => {
                this.q$u.SetOffsetDeltaX(0)
            }, this.Rgt = () => {
                this.q$u.SetOffsetDeltaX(1)
            }, this.Ugt = () => {
                this.q$u.SetOffsetDeltaX(0)
            }, this.Agt = i => {
                var t = i.GetLocalPointInPlane(),
                    s = i.dragComponent.GetOwner()
                    .GetUIItem()
                    .GetDisplayName(),
                    h = this.GetItem(11);
                if (s === h.GetDisplayName()) {
                    if (this.pgt) {
                        s = i.dragComponent.GetOwner()
                            .D_GetActorScale3D(), h = t.X - this.pgt.X, i = t.Y - this.pgt.Y;
                        if (0 == h || 0 == i) return;
                        this.vgt.X += h * s.X, this.vgt.Y += i * s.Y, this.IQu(this.vgt)
                    }
                    this.pgt = t
                }
            }, this.Pgt = () => {
                this.pgt = void 0
            }, this.xgt = () => {
                this.pgt = void 0
            }, this.TQu = i => {
                var t;
                this.GetSlider(2)
                    .SetValue(i.Data.Scale), this.GetSlider(1)
                    .SetValue(i.Data.Alpha), this.EQu !== i && (i = (this.EQu = i)
                        .RootItem, (t = this.GetItem(12))
                        .GetOwner()
                        .K2_AttachToActor(i.GetOwner(), void 0, 2, 0, 0, !1), t.SetAnchorAlign(4, 4), t
                        .SetStretchLeft(0), t.SetStretchRight(0), t.SetStretchTop(0), t.SetStretchBottom(0), t
                        .SetUIActive(!0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISliderComponent],
            [2, UE.UISliderComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIDraggableComponent],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.Ogt],
            [8, this.Fgt],
            [9, this.Vgt]
        ]
    }
    GetEditProxyFromOpenParam(i) {
        if (i) return i instanceof TouchUiEditProxy_1.TouchUiEditProxy ? i : ([i] = i, i ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "通过Menu打开CommonTouchUiEditView", [
                    "functionId", i.FunctionId
                ]), TouchUiEditController_1.TouchUiEditController.CreateProxyForFunction(i.FunctionId)
                ) : void 0);
        Log_1.Log.CheckError() && Log_1.Log.Error("TouchUiEdit", 74, "打开CommonTouchUiEditView时未指定OpenParam")
    }
    async OnBeforeStartAsync() {
        var i = this.GetEditProxyFromOpenParam(this.OpenParam);
        i && (this.q$u = i, this.q$u.SetView(this), await this.q$u.OnBeforeStartAsync())
    }
    OnStart() {
        this.vgt = this.GetItem(11)
            .RelativeLocation, this.q$u.OnStart(), this.GetItem(12)
            .SetUIActive(!1)
    }
    OnTick(i) {
        this.q$u.OnTick(i)
    }
    OnAddEventListener() {
        this.GetSlider(2)
            .OnValueChangeCb.Bind(this.qgt), this.GetSlider(1)
            .OnValueChangeCb.Bind(this.Ngt);
        var i = this.GetButton(3),
            i = (i.OnPointDownCallBack.Bind(this.Sgt), i.OnPointCancelCallBack.Bind(this.ygt), i
                .OnPointUpCallBack.Bind(this.ygt), this.GetButton(4)),
            i = (i.OnPointDownCallBack.Bind(this.Igt), i.OnPointCancelCallBack.Bind(this.Tgt), i
                .OnPointUpCallBack.Bind(this.Tgt), this.GetButton(6)),
            i = (i.OnPointDownCallBack.Bind(this.Lgt), i.OnPointCancelCallBack.Bind(this.Dgt), i
                .OnPointUpCallBack.Bind(this.Dgt), this.GetButton(5)),
            i = (i.OnPointDownCallBack.Bind(this.Rgt), i.OnPointCancelCallBack.Bind(this.Ugt), i
                .OnPointUpCallBack.Bind(this.Ugt), this.GetDraggable(10)),
            i = (i.OnPointerBeginDragCallBack.Bind(this.Pgt), i.OnPointerDragCallBack.Bind(this.Agt), i
                .OnPointerEndDragCallBack.Bind(this.xgt), TouchUiEditViewModel_1.TouchUiEditViewModel
                .AddDelegateOnSelectedItemChange(this.TQu), TouchUiEditViewModel_1.TouchUiEditViewModel
                .GetCurrentSelectedItem());
        i && TouchUiEditViewModel_1.TouchUiEditViewModel.NotifySelectedItemChange(i)
    }
    OnRemoveEventListener() {
        this.GetSlider(2)
            .OnValueChangeCb.Unbind(), this.GetSlider(1)
            .OnValueChangeCb.Unbind();
        var i = this.GetButton(3),
            i = (i.OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), this.GetButton(4)),
            i = (i.OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), this.GetButton(6)),
            i = (i.OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), this.GetButton(5)),
            i = (i.OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), this.GetDraggable(10));
        i.OnPointerBeginDragCallBack.Unbind(), i.OnPointerDragCallBack.Unbind(), i.OnPointerEndDragCallBack
            .Unbind(), TouchUiEditViewModel_1.TouchUiEditViewModel.RemoveDelegateOnSelectedItemChange(this.TQu)
    }
    OnBeforeDestroy() {
        this.q$u.OnBeforeDestroy()
    }
    GetAttachRoot() {
        return this.GetItem(0)
    }
    GetScaleSlider() {
        return this.GetSlider(2)
    }
    t0t(i) {
        var t = this.GetItem(11),
            s = t.GetOwner()
            .D_GetActorScale3D()
            .X,
            h = t.GetPivot(),
            e = h.Y,
            h = h.X,
            o = this.RootItem.GetRenderCanvas()
            .GetOwner()
            .GetUIItem(),
            r = o.Width / 2,
            o = o.Height / 2,
            n = t.Width * s,
            t = t.Height * s;
        i.X = MathUtils_1.MathUtils.Clamp(i.X, n * h - r, r - n * (1 - h)), i.Y = MathUtils_1.MathUtils.Clamp(i
            .Y, t * e - o, o - t * (1 - e))
    }
    IQu(i) {
        var t = this.GetItem(11);
        this.t0t(i), t.SetUIRelativeLocation(i)
    }
}
exports.CommonTouchUiEditView = CommonTouchUiEditView;
//# sourceMappingURL=CommonTouchUiEditView.js.map
