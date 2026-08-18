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
        this.$b0 = .1;
        this.Wb0 = 1;
        this.Pe = void 0;
        this.Ab0 = void 0;
        this.x8i = void 0;
        this.Qb0 = !1;
        this.ajv = !1;
        this.hjv = 0;
        this.ljv = 0;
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
            !this.CanModelInput || 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? (this.x8i = void 0; this.Xb0()) : (i = this.x8i; this.x8i = t?.GetLocalPointInPlane(), i && this.x8i && (t = this.x8i.X - i.X; i = this.x8i.Y - i.Y; t = this.Yb0(t); i = this.Yb0(i); this.Ab0?.UpdateAxisInput(1, t); this.Ab0?.UpdateAxisInput(0, i)))
        };
        this.b8i = () =>
        {
            this.CanModelInput && (this.x8i = void 0; this.Xb0(); this.OnDragEnd?.())
        };
        this.q8i = t =>
        {
            this.CanModelInput && Info_1.Info.IsInGamepad() && (this.ljv = this.zb0(t); this.Ab0?.UpdateAxisInput(0; this.ljv); this._jv())
        };
        this.G8i = t =>
        {
            this.CanModelInput && Info_1.Info.IsInGamepad() && (this.hjv = this.zb0(t); this.Ab0?.UpdateAxisInput(1; this.hjv); this._jv())
        }
    }
    InitData(t)
    {
        this.Pe = t;
        this.Jb0()
    }
    OnAfterUiShow()
    {
        this.AddInputEventListener()
    }
    OnBeforeUiHide()
    {
        this.Zb0();
        this.RemoveInputEventListener()
    }
    OnBeforeDestroy()
    {
        this.Zb0();
        this.RemoveInputEventListener();
        this.Pe = void 0;
        this.Ab0 = void 0
    }
    Jb0()
    {
        var t = this.Pe?.ModelBase;
        this.Ab0 = t?.CheckGetComponent(44)
    }
    Zb0()
    {
        this.x8i = void 0;
        this.ajv && (this.ajv = !1; this.OnGamepadInputEnd?.());
        this.hjv = 0;
        this.ljv = 0;
        this.Ab0?.UpdateAxisInput(0, 0);
        this.Ab0?.UpdateAxisInput(1, 0);
        this.Ab0?.UpdateAxisInput(2, 0)
    }
    AddInputEventListener()
    {
        var t;
        !this.Qb0 && this.Pe && ((t = this.Pe.DragComponent).OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleLookUp; this.q8i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i); this.Qb0 = !0)
    }
    RemoveInputEventListener()
    {
        var t;
        this.Qb0 && this.Pe && ((t = this.Pe.DragComponent).OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerRoleLookUp; this.q8i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NavigationTriggerRoleTurn; this.G8i); this.Qb0 = !1)
    }
    zb0(t)
    {
        return Math.abs(t) < this.$b0 ? 0 : t
    }
    Yb0(t)
    {
        return Math.abs(t) < this.Wb0 ? 0 : t
    }
    _jv()
    {
        var t = 0 !== this.hjv || 0 !== this.ljv;
        t && !this.ajv ? (this.ajv = !0; this.OnGamepadInputBegin?.()) : !t && this.ajv && (this.ajv = !1; this.OnGamepadInputEnd?.())
    }
    Xb0()
    {
        this.Ab0?.UpdateAxisInput(1, 0);
        this.Ab0?.UpdateAxisInput(0, 0)
    }
}
exports.UiBehaviorModelInput = UiBehaviorModelInput;
//# sourceMappingURL=UiBehaviorModelInput.js.map
