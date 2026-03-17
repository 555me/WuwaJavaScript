"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonTouchUiEditItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TouchUiEditViewModel_1 = require("../TouchUiEditViewModel"),
    disableChildCompClasses = [UE.UIDraggableComponent.StaticClass(), UE.UISelectableComponent.StaticClass()];
class CommonTouchUiEditItem {
    constructor(t, i) {
        this.RootItem = t, this.Data = void 0, this.U$u = new UE.Vector(1, 1, 1), this.pgt = void 0, this.vgt = void 0, this.SQu = 0, this.MQu = 0, this.OnDrag = t => {
            var i, h;
            !this.Data || !this.pgt || 2 <= TouchUiEditViewModel_1.TouchUiEditViewModel.GetTouchFingerDataCount() || (i = t.GetLocalPointInPlane(), t = t.dragComponent.GetOwner().D_GetActorScale3D(), h = (i.X - this.pgt.X) * t.X, t = (i.Y - this.pgt.Y) * t.Z, 0 != h && 0 != t && (this.vgt.X += h, this.vgt.Y += t, this.vgt.Z = 0, this.tCd(this.vgt), this.pgt = i))
        }, this.OnDragBegin = t => {
            this.pgt = t.GetLocalPointInPlane();
            t = this.RootItem.GetLGUISpaceAbsolutePosition();
            this.vgt = new UE.Vector(t.X, t.Y, t.Z)
        }, this.OnDragEnd = t => {
            this.pgt = void 0
        }, this.OnButtonPress = () => {
            var t;
            this.Data ? (this.pgt = void 0, t = this.RootItem.GetLGUISpaceAbsolutePosition(), this.vgt = new UE.Vector(t.X, t.Y, t.Z), TouchUiEditViewModel_1.TouchUiEditViewModel.SetCurrentSelectedItem(this)) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NotEdit")
        }, this.OnButtonRelease = () => {
            this.pgt = void 0
        }, this.OnExtendToggleStateChanged = t => {
            this.Data && 1 === t && TouchUiEditViewModel_1.TouchUiEditViewModel.SetCurrentSelectedItem(this)
        }, this.OnCheckCanExecuteChange = () => {
            var t;
            return this.Data ? !(t = TouchUiEditViewModel_1.TouchUiEditViewModel.GetCurrentSelectedItem()) || t !== this : (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NotEdit"), !1)
        };
        var h = this.RootItem.GetOwner();
        let s = h.GetComponentByClass(UE.UIDraggableComponent.StaticClass()),
            e = h.GetComponentByClass(UE.UIButtonComponent.StaticClass());
        t = h.GetComponentByClass(UE.UIExtendToggle.StaticClass());
        if (i?.Editable) {
            this.RootItem.SetRaycastTarget(!0);
            for (const r of disableChildCompClasses) {
                var o = UE.LGUIBPLibrary.GetComponentsInChildren(h, r, !1);
                for (let t = 0; t < o.Num(); t++)(o.Get(t)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()))?.SetRaycastTarget(!1)
            }
        }(s = !s && i?.Editable ? h.AddComponentByClass(UE.UIDraggableComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1) : s)?.OnPointerDragCallBack.Bind(this.OnDrag), s?.OnPointerBeginDragCallBack.Bind(this.OnDragBegin), s?.OnPointerEndDragCallBack.Bind(this.OnDragEnd), (e = !e && i?.Editable ? h.AddComponentByClass(UE.UIButtonComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1) : e)?.OnPointDownCallBack.Bind(this.OnButtonPress), e?.OnPointUpCallBack.Bind(this.OnButtonRelease), t && (t.OnStateChange.Add(this.OnExtendToggleStateChanged), t.CanExecuteChange.Bind(this.OnCheckCanExecuteChange)), this.SQu = this.RootItem.GetAnchorOffsetX(), this.MQu = this.RootItem.GetAnchorOffsetY()
    }
    SetData(t) {
        this.Data = t;
        var i = this.RootItem.GetLGUISpaceAbsolutePosition();
        this.vgt = new UE.Vector(i.X + (t?.OffsetX ?? 0), i.Y + (t?.OffsetY ?? 0), i.Z), this.k$u()
    }
    SetOffset(t, i) {
        var h = t - this.Data.OffsetX,
            s = i - this.Data.OffsetY;
        0 == h && 0 == s || (this.vgt.X += h, this.vgt.Y += s, this.vgt.Z = 0, this.tCd(this.vgt), this.Data.IsEdited = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "SetOffset", ["OffsetX", t], ["OffsetY", i]))
    }
    SetScale(t) {
        this.U$u.X = t, this.U$u.Y = t, this.U$u.Z = t, this.O$u("Scale", t), this.Data.IsEdited = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "SetScale", ["Scale", t])
    }
    SetAlpha(t) {
        MathUtils_1.MathUtils.IsNearlyEqual(t, this.Data.Alpha) || (this.O$u("Alpha", t), this.Data.IsEdited = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "SetAlpha", ["Alpha", t]))
    }
    SetHierarchyIndex(t) {
        this.O$u("HierarchyIndex", t), this.Data.IsEdited = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "SetHierarchyIndex", ["HierarchyIndex", t])
    }
    OnViewDestroy() {
        var t, i = this.RootItem.GetOwner();
        i && ((t = i.GetComponentByClass(UE.UIDraggableComponent.StaticClass())) && (t.OnPointerDragCallBack.Unbind(), t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind()), (t = i.GetComponentByClass(UE.UIButtonComponent.StaticClass())) && (t.OnPointDownCallBack.Unbind(), t.OnPointUpCallBack.Unbind()), t = i.GetComponentByClass(UE.UIExtendToggle.StaticClass())) && (t.OnStateChange.Remove(this.OnExtendToggleStateChanged), t.CanExecuteChange.Unbind())
    }
    O$u(t, i) {
        this.Data && (this.Data[t] = i), this.k$u()
    }
    k$u() {
        this.RootItem && this.Data && (this.RootItem.SetAnchorOffsetX(this.SQu + this.Data.OffsetX), this.RootItem.SetAnchorOffsetY(this.MQu + this.Data.OffsetY), this.U$u.X = this.Data.Scale, this.U$u.Y = this.Data.Scale, this.RootItem.SetUIItemScale(this.U$u), this.RootItem.SetUIItemAlpha(this.Data.Alpha), this.RootItem.SetHierarchyIndex(this.Data.HierarchyIndex), TouchUiEditViewModel_1.TouchUiEditViewModel.NotifySelectedItemChange(this))
    }
    t0t(t) {
        var i = this.RootItem.GetOwner().D_GetActorScale3D().X,
            h = this.RootItem.GetPivot(),
            s = h.Y,
            h = h.X,
            e = TouchUiEditViewModel_1.TouchUiEditViewModel.GetRootItem(),
            o = e.Width,
            e = e.Height,
            r = this.RootItem.Width * i,
            i = this.RootItem.Height * i,
            a = 0 + r * h,
            o = o - r * (1 - h),
            r = 0 + i * s,
            h = e - i * (1 - s);
        return t.X = MathUtils_1.MathUtils.Clamp(t.X, a, o), t.Y = MathUtils_1.MathUtils.Clamp(t.Y, r, h), t
    }
    tCd(t) {
        var t = this.t0t(t),
            i = this.RootItem.GetAnchorOffsetX(),
            h = this.RootItem.GetAnchorOffsetY(),
            t = (this.RootItem.SetLGUISpaceAbsolutePosition(t), this.RootItem.GetAnchorOffsetX()),
            s = this.RootItem.GetAnchorOffsetY();
        this.Data.OffsetX += t - i, this.Data.OffsetY += s - h
    }
}
exports.CommonTouchUiEditItem = CommonTouchUiEditItem;
//# sourceMappingURL=CommonTouchUiEditItem.js.map