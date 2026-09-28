"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemInspectViewBase = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
class ItemInspectViewBase extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Bzu = Vector2D_1.Vector2D.Create();
        this.YCo = void 0;
        this.aot = !1;
        this.tQc = !1;
        this.iQc = !1;
        this.H_i = 0;
        this.rQc = 0;
        this.qUy = Vector2D_1.Vector2D.Create();
        this.OUy = t =>
        {
            this.HandleDragInteractSuccess(t)
        };
        this.JCo = t =>
        {
            var e;
            t && (ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction() ? this.aot && (e = t.pointerPosition; this.tQc = ControllerHolder_1.ControllerHolder.ItemInspectController.BeginDragInteraction(e.X, e.Y)) : this.Pad(t))
        };
        this.Pad = t =>
        {
            t && !ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction() && (t = t.GetLocalPointInPlane(); this.Bzu.X = 0; this.Bzu.Y = 0; this.oQc(this.Bzu, !1); this.Bzu.X = t.X; this.Bzu.Y = t.Y)
        };
        this.B8i = t =>
        {
            if (t)
                if (ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction())
                {
                    if (this.aot && this.tQc)
                    {
                        const e = t.pointerPosition;
                        ControllerHolder_1.ControllerHolder.ItemInspectController.UpdateDragInteractionByPointer(e.X, e.Y)
                    }
                }
            else
            {
                const e = t.GetLocalPointInPlane();
                this.Bzu.X -= e.X;
                this.Bzu.Y = e.Y - this.Bzu.Y;
                this.oQc(this.Bzu, !1);
                this.Bzu.X = e.X;
                this.Bzu.Y = e.Y
            }
        };
        this.Aad = t =>
        {
            ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction() && !this.tQc || this.nQc()
        };
        this.lqt = () =>
        {
            this.nQc();
            this.sQc(Info_1.Info.IsInGamepad())
        };
        this.q8i = (t, e) =>
        {
            Info_1.Info.IsInGamepad() && e !== this.H_i && (this.H_i = -e; this.aQc())
        };
        this.G8i = (t, e) =>
        {
            Info_1.Info.IsInGamepad() && e !== this.rQc && (this.rQc = -e; this.aQc())
        };
        this.MWi = (t, e) =>
        {
            Info_1.Info.IsInGamepad() && (this.qUy.X = e; this.NUy())
        };
        this.vWi = (t, e) =>
        {
            Info_1.Info.IsInGamepad() && (this.qUy.Y = e; this.NUy())
        }
    }
    ExecuteModifyTipText(t, e)
    {
        e()
    }
    ExecuteTriggerDialogues(t, e)
    {
        e()
    }
    ExecuteTriggerVoiceDialogues(t, e)
    {
        e()
    }
    OnTick(t)
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.UpdateItemInspect(t)
    }
    InitDrag(t)
    {
        this.YCo = t;
        this.kzu();
        this.aot = !0;
        ModelManager_1.ModelManager.ItemInspectModel.OnDragInteractSuccess = this.OUy
    }
    ClearDrag()
    {
        this.Ozu();
        this.nQc();
        this.YCo = void 0;
        this.aot = !1;
        this.tQc = !1;
        this.H_i = 0;
        this.rQc = 0;
        this.qUy.Reset();
        ModelManager_1.ModelManager.ItemInspectModel.OnDragInteractSuccess = void 0
    }
    SetInputEnable(t)
    {
        (this.aot = t) || this.nQc()
    }
    IsInteractingItem()
    {
        return this.tQc
    }
    HandleDragInteractSuccess(t)
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.InteractPoint(t, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽交互点效果执行完成")
        })
    }
    kzu()
    {
        var t = this.YCo;
        t?.IsValid() && (t.OnPointerBeginDragCallBack.Bind(this.Pad), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.Aad), t.OnPointerDownCallBack.Bind(this.JCo), t.OnPointerCancelCallBack.Bind(this.Aad), t.OnPointerUpCallBack.Bind(this.Aad));
        this.sQc(Info_1.Info.IsInGamepad()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    Ozu()
    {
        var t = this.YCo;
        t?.IsValid() && (t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind(), t.OnPointerUpCallBack.Unbind());
        this.sQc(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    sQc(t)
    {
        t ? this.iQc || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "ItemInspect 绑定手柄输入"), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi); this.iQc = !0) : this.iQc && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "ItemInspect 解绑手柄输入"), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi); this.iQc = !1)
    }
    NUy()
    {
        this.aot && ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction() ? ControllerHolder_1.ControllerHolder.ItemInspectController.ReceiveDragGamepadInput(this.qUy.X; this.qUy.Y) : ControllerHolder_1.ControllerHolder.ItemInspectController.ReceiveDragGamepadInput(0, 0)
    }
    aQc()
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction() || (this.Bzu.X = this.rQc; this.Bzu.Y = this.H_i; this.Bzu.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) ? this.nQc() : this.oQc(this.Bzu, !0))
    }
    oQc(t, e)
    {
        this.aot && (this.tQc = !0, ControllerHolder_1.ControllerHolder.ItemInspectController.ReceiveRotateInput(t, e))
    }
    nQc()
    {
        this.tQc = !1, ControllerHolder_1.ControllerHolder.ItemInspectController.ResetRotateInput(), ControllerHolder_1.ControllerHolder.ItemInspectController.ReceiveDragGamepadInput(0, 0), ControllerHolder_1.ControllerHolder.ItemInspectController.EndDragInteraction()
    }
}
exports.ItemInspectViewBase = ItemInspectViewBase;
//# sourceMappingURL=ItemInspectViewBase.js.map
