"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiBehaviorModelInput = void 0;
const Info_1 = require("../../../Core/Common/Info");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TouchFingerManager_1 = require("../TouchFinger/TouchFingerManager");
class UiBehaviorModelInput
{
    constructor()
    {
        this.db0 = .1;
        this.mb0 = 1;
        this.Pe = void 0;
        this.Zw0 = void 0;
        this.x8i = void 0;
        this.fb0 = !1;
        this.vAv = !1;
        this.yAv = 0;
        this.SAv = 0;
        this.CanModelInput = !0;
        this.OnDragBegin = void 0;
        this.OnDragEnd = void 0;
        this.OnGamepadInputBegin = void 0;
        this.OnGamepadInputEnd = void 0;
        this.w8i = t =>
        {
            this.CanModelInput && (this.x8i = t?.GetLocalPointInPlane(); this.OnDragBegin?.())
        };
        this.B8i = t =>
        {
            var i;
            !this.CanModelInput || 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? (this.x8i = void 0; this.Cb0()) : (i = this.x8i; this.x8i = t?.GetLocalPointInPlane(), i && this.x8i && (t = this.x8i.X - i.X; i = this.x8i.Y - i.Y; t = this.pb0(t); i = this.pb0(i); this.Zw0?.UpdateAxisInput(1, t); this.Zw0?.UpdateAxisInput(0, i)))
        };
        this.b8i = () =>
        {
            this.CanModelInput && (this.x8i = void 0; this.Cb0(); this.OnDragEnd?.())
        };
        this.q8i = t =>
        {
            this.CanModelInput && Info_1.Info.IsInGamepad() && (this.SAv = this.vb0(t); this.Zw0?.UpdateAxisInput(0; this.SAv); this.MAv())
        };
        this.G8i = t =>
        {
            this.CanModelInput && Info_1.Info.IsInGamepad() && (this.yAv = this.vb0(t); this.Zw0?.UpdateAxisInput(1; this.yAv); this.MAv())
        }
    }
    InitData(t)
    {
        this.Pe = t;
        this.yb0()
    }
    OnAfterUiShow()
    {
        this.AddInputEventListener()
    }
    OnBeforeUiHide()
    {
        this.Sb0();
        this.RemoveInputEventListener()
    }
    OnBeforeDestroy()
    {
        this.Sb0();
        this.RemoveInputEventListener();
        this.Pe = void 0;
        this.Zw0 = void 0
    }
    yb0()
    {
        var t = this.Pe?.ModelBase;
        this.Zw0 = t?.CheckGetComponent(44)
    }
    Sb0()
    {
        this.x8i = void 0;
        this.vAv && (this.vAv = !1; this.OnGamepadInputEnd?.());
        this.yAv = 0;
        this.SAv = 0;
        this.Zw0?.UpdateAxisInput(0, 0);
        this.Zw0?.UpdateAxisInput(1, 0);
        this.Zw0?.UpdateAxisInput(2, 0)
    }
    AddInputEventListener()
    {
        var t;
        !this.fb0 && this.Pe && ((t = this.Pe.DragComponent).OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleLookUp; this.q8i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i); this.fb0 = !0)
    }
    RemoveInputEventListener()
    {
        var t;
        this.fb0 && this.Pe && ((t = this.Pe.DragComponent).OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerRoleLookUp; this.q8i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i); this.fb0 = !1)
    }
    vb0(t)
    {
        return Math.abs(t) < this.db0 ? 0 : t
    }
    pb0(t)
    {
        return Math.abs(t) < this.mb0 ? 0 : t
    }
    MAv()
    {
        var t = 0 !== this.yAv || 0 !== this.SAv;
        t && !this.vAv ? (this.vAv = !0; this.OnGamepadInputBegin?.()) : !t && this.vAv && (this.vAv = !1; this.OnGamepadInputEnd?.())
    }
    Cb0()
    {
        this.Zw0?.UpdateAxisInput(1, 0);
        this.Zw0?.UpdateAxisInput(0, 0)
    }
}
exports.UiBehaviorModelInput = UiBehaviorModelInput;
//# sourceMappingURL=UiBehaviorModelInput.js.map
