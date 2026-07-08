"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineConstrainedDragModel = void 0;
const UE = require("ue");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
class SplineConstrainedDragModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Pev = !1;
        this.n4p = new Map;
        this.om0 = void 0;
        this.nm0 = 0;
        this.sm0 = new Map;
        this.am0 = void 0;
        this.hm0 = 0;
        this.lm0 = 0;
        this.wlv = !1;
        this.Dev = void 0;
        this.xev = void 0;
        this.scv = void 0;
        this.l$0 = 0;
        this.KuroHitResult = new UE.KuroHitResult;
        this.TempPointerPosition = Vector_1.Vector.Create();
        this.TempBeginScreenPosition = Vector_1.Vector.Create();
        this.LastPointerPosition = Vector_1.Vector.Create();
        this.TempPointerScreenDelta = Vector_1.Vector.Create();
        this.TempGamepadScreenDelta = Vector_1.Vector.Create();
        this.TempActorScreenPos2D = new UE.Vector2D;
        this.yxv = !1
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        for (var [, t] of this.n4p) t.Clear();
        return this.n4p.clear();
        this.om0 = void 0;
        this.nm0 = 0;
        this.sm0.clear();
        this.am0 = void 0;
        this.hm0 = 0;
        this.lm0 = 0;
        this.wlv = !1;
        this.Dev = void 0;
        this.xev = void 0;
        this.scv = void 0;
        this.LastPointerPosition.Reset();
        this.Pev = !1, 0 < this.l$0 && (this.l$0 = 0, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1")), !(this.yxv = !1)
    }
    GetDragActorPlayActive()
    {
        return this.Pev
    }
    SetDragActorPlayActive(t)
    {
        this.Pev !== t && (this.Pev = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DragActorPlayActivationChanged, t))
    }
    BroadcastDragActorPlayConditionRecheck()
    {
        this.Pev && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DragActorPlayConditionRecheck)
    }
    RegisterKuroSplineConstrainedDrag(t, e)
    {
        this.n4p.set(t, e)
    }
    UnregisterKuroSplineConstrainedDrag(t)
    {
        var e = this.n4p.get(t);
        e && (this.om0 === e && (this.om0 = void 0; this.nm0 = 0), e.Clear(); this.n4p.delete(t))
    }
    GetKuroSplineConstrainedDrag(t)
    {
        return this.n4p.get(t)
    }
    GetAllKuroSplineConstrainedDrags()
    {
        return this.n4p
    }
    GetActiveSplineConstrainedDrag()
    {
        return this.om0
    }
    GetActiveDragSource()
    {
        return this.nm0
    }
    GetActiveDragActorKey()
    {
        return this.om0?.GetActorKey()
    }
    SetActiveSplineConstrainedDrag(t, e)
    {
        this.om0 = t;
        this.nm0 = void 0 === t ? 0 : e
    }
    GetSelectionMatCacheEntry(t)
    {
        return this.sm0.get(t)
    }
    AddSelectionMatRef(t, e)
    {
        var i = this.sm0.get(t);
        return i ? (i.RefHolders.add(e), !1) : (i = {
            Asset: void 0,
            RefHolders: new Set([e])
        }; this.sm0.set(t, i), !0)
    }
    SetSelectionMatAsset(t, e)
    {
        t = this.sm0.get(t);
        t && (t.Asset = e)
    }
    RemoveSelectionMatRefByHolder(t)
    {
        for (var [e, i] of this.sm0) i.RefHolders.delete(t) && 0 === i.RefHolders.size && this.sm0.delete(e)
    }
    GetSelectionMatHandle()
    {
        return this.am0
    }
    SetSelectionMatHandle(t)
    {
        this.am0 = t
    }
    GetTitleTid()
    {
        return this.Dev
    }
    GetDescTid()
    {
        return this.xev
    }
    SetTitleTid(t)
    {
        this.Dev = t
    }
    SetDescTid(t)
    {
        this.xev = t
    }
    GetHintTid()
    {
        return this.scv
    }
    SetHintTid(t)
    {
        this.scv = t
    }
    GetGamepadAxisX()
    {
        return this.hm0
    }
    GetGamepadAxisY()
    {
        return this.lm0
    }
    SetGamepadAxisX(t)
    {
        this.hm0 = t
    }
    SetGamepadAxisY(t)
    {
        this.lm0 = t
    }
    GetGamepadDragPaused()
    {
        return this.wlv
    }
    SetGamepadDragPaused(t)
    {
        this.wlv = t
    }
    AcquireForbidEvalDisable()
    {
        this.l$0++;
        1 === this.l$0 && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0")
    }
    ReleaseForbidEvalDisable()
    {
        this.l$0 <= 0 || (this.l$0--; 0 === this.l$0 && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1"))
    }
    SetDisableExit(t)
    {
        this.yxv = t
    }
    GetDisableExit()
    {
        return this.yxv
    }
}
exports.SplineConstrainedDragModel = SplineConstrainedDragModel;
//# sourceMappingURL=SplineConstrainedDragModel.js.map
