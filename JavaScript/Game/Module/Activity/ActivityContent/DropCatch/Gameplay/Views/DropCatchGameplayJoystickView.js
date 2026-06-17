"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayJoystickView = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
MAX_OFFSET_X = 40;
class DropCatchGameplayJoystickView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.MSr = void 0;
        this.Y_t = Vector_1.Vector.Create();
        this.J_t = Vector_1.Vector.Create(0, 0, 0);
        this.H_t = void 0;
        this.EventDataList = [];
        this.uut = t =>
        {

            this.lut(t)
        };
        this.cut = t =>
        {

            this.EventDataList.push(t);
            t = t.GetLocalPointInPlane();
            this.Y_t.X = t.X;
            this.Y_t.Y = t.Y;
            this.Y_t.IsZero() || this._ut(this.Y_t)
        };
        this.mut = t =>
        {

            var t = this.EventDataList.indexOf(t);
            t < 0 || (this.EventDataList.splice(t, 1), 0 < this.EventDataList.length ? (t = this.EventDataList[this.EventDataList.length - 1].GetLocalPointInPlane(); this.Y_t.X = t.X; this.Y_t.Y = t.Y; this._ut(this.Y_t)) : this.dut())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent]]
    }
    OnStart()
    {

        this.MSr = this.OpenParam;
        this.H_t = this.GetDraggable(0);
        this.Ore()
    }
    Ore()
    {

        this.H_t?.OnPointerDownCallBack.Bind(t =>
        {

            this.cut(t)
        });
        this.H_t?.OnPointerDragCallBack.Bind(t =>
        {

            this.uut(t)
        });
        this.H_t?.OnPointerEndDragCallBack.Bind(t =>
        {

            this.mut(t)
        });
        this.H_t?.OnPointerUpCallBack.Bind(t =>
        {

            this.mut(t)
        });
        this.H_t?.OnPointerCancelCallBack.Bind(t =>
        {

            this.mut(t)
        })
    }
    lut(t)
    {

        t = t.GetLocalPointInPlane();
        this.Y_t.X = t.X;
        this.Y_t.Y = t.Y;
        this._ut(this.Y_t)
    }
    dut()
    {

        this._ut(this.J_t)
    }
    _ut(t)
    {

        t = t.X - this.J_t.X;
        this.SetHandleOffset(t);
        this.SetInputAxis(t)
    }
    SetHandleOffset(t)
    {

        this.H_t?.RootUIComp.SetAnchorOffsetX(MathUtils_1.MathUtils.Clamp(t, -MAX_OFFSET_X, MAX_OFFSET_X))
    }
    SetHandleByDirection(t)
    {

        this.H_t?.RootUIComp.SetAnchorOffsetX(0 === t ? 0 : 1 === t ? MAX_OFFSET_X : -MAX_OFFSET_X)
    }
    SetInputAxis(t)
    {

        MathUtils_1.MathUtils.IsNearlyZero(t) || t < MAX_OFFSET_X / 2 && t > -MAX_OFFSET_X / 2 ? this.MSr?.GetGameplayLogic()?.GetGameplayInputMgr()?.Delete(0, 0) : this.MSr?.GetGameplayLogic()?.GetGameplayInputMgr()?.Set(0, 0, 0 < t ? 1 : -1)
    }
    kre()
    {

        this.H_t?.OnPointerDownCallBack.Unbind();
        this.H_t?.OnPointerDragCallBack.Unbind();
        this.H_t?.OnPointerEndDragCallBack.Unbind();
        this.H_t?.OnPointerUpCallBack.Unbind();
        this.H_t?.OnPointerCancelCallBack.Unbind()
    }
    SetInputEnabled(t)
    {

        this.H_t?.RootUIComp.SetRaycastTarget(t)
    }
    Reset()
    {

        this.SetInputEnabled(!0)
    }
    OnBeforeDestroy()
    {

        this.kre()
    }
}
exports.DropCatchGameplayJoystickView = DropCatchGameplayJoystickView;
//# sourceMappingURL=DropCatchGameplayJoystickView.js.map
