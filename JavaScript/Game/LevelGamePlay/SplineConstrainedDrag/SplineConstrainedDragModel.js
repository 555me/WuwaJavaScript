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
        this.Zrv = !1;
        this.l4p = new Map;
        this.um0 = void 0;
        this.cm0 = 0;
        this.dm0 = new Map;
        this.mm0 = void 0;
        this.gm0 = 0;
        this.fm0 = 0;
        this.WCv = !1;
        this.iov = void 0;
        this.rov = void 0;
        this.kSv = void 0;
        this.vW0 = 0;
        this.KuroHitResult = new UE.KuroHitResult;
        this.TempPointerPosition = Vector_1.Vector.Create();
        this.TempBeginScreenPosition = Vector_1.Vector.Create();
        this.LastPointerPosition = Vector_1.Vector.Create();
        this.TempPointerScreenDelta = Vector_1.Vector.Create();
        this.TempGamepadScreenDelta = Vector_1.Vector.Create();
        this.TempActorScreenPos2D = new UE.Vector2D;
        this.YSy = !1
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        for (var [, t] of this.l4p) t.Clear();
        return this.l4p.clear();
        this.um0 = void 0;
        this.cm0 = 0;
        this.dm0.clear();
        this.mm0 = void 0;
        this.gm0 = 0;
        this.fm0 = 0;
        this.WCv = !1;
        this.iov = void 0;
        this.rov = void 0;
        this.kSv = void 0;
        this.LastPointerPosition.Reset();
        this.Zrv = !1, 0 < this.vW0 && (this.vW0 = 0, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1")), !(this.YSy = !1)
    }
    GetDragActorPlayActive()
    {
        return this.Zrv
    }
    SetDragActorPlayActive(t)
    {
        this.Zrv !== t && (this.Zrv = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DragActorPlayActivationChanged, t))
    }
    BroadcastDragActorPlayConditionRecheck()
    {
        this.Zrv && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DragActorPlayConditionRecheck)
    }
    RegisterKuroSplineConstrainedDrag(t, e)
    {
        this.l4p.set(t, e)
    }
    UnregisterKuroSplineConstrainedDrag(t)
    {
        var e = this.l4p.get(t);
        e && (this.um0 === e && (this.um0 = void 0; this.cm0 = 0), e.Clear(); this.l4p.delete(t))
    }
    GetKuroSplineConstrainedDrag(t)
    {
        return this.l4p.get(t)
    }
    GetAllKuroSplineConstrainedDrags()
    {
        return this.l4p
    }
    GetActiveSplineConstrainedDrag()
    {
        return this.um0
    }
    GetActiveDragSource()
    {
        return this.cm0
    }
    GetActiveDragActorKey()
    {
        return this.um0?.GetActorKey()
    }
    SetActiveSplineConstrainedDrag(t, e)
    {
        this.um0 = t;
        this.cm0 = void 0 === t ? 0 : e
    }
    GetSelectionMatCacheEntry(t)
    {
        return this.dm0.get(t)
    }
    AddSelectionMatRef(t, e)
    {
        var i = this.dm0.get(t);
        return i ? (i.RefHolders.add(e), !1) : (i = {
            Asset: void 0,
            RefHolders: new Set([e])
        }; this.dm0.set(t, i), !0)
    }
    SetSelectionMatAsset(t, e)
    {
        t = this.dm0.get(t);
        t && (t.Asset = e)
    }
    RemoveSelectionMatRefByHolder(t)
    {
        for (var [e, i] of this.dm0) i.RefHolders.delete(t) && 0 === i.RefHolders.size && this.dm0.delete(e)
    }
    GetSelectionMatHandle()
    {
        return this.mm0
    }
    SetSelectionMatHandle(t)
    {
        this.mm0 = t
    }
    GetTitleTid()
    {
        return this.iov
    }
    GetDescTid()
    {
        return this.rov
    }
    SetTitleTid(t)
    {
        this.iov = t
    }
    SetDescTid(t)
    {
        this.rov = t
    }
    GetHintTid()
    {
        return this.kSv
    }
    SetHintTid(t)
    {
        this.kSv = t
    }
    GetGamepadAxisX()
    {
        return this.gm0
    }
    GetGamepadAxisY()
    {
        return this.fm0
    }
    SetGamepadAxisX(t)
    {
        this.gm0 = t
    }
    SetGamepadAxisY(t)
    {
        this.fm0 = t
    }
    GetGamepadDragPaused()
    {
        return this.WCv
    }
    SetGamepadDragPaused(t)
    {
        this.WCv = t
    }
    AcquireForbidEvalDisable()
    {
        this.vW0++;
        1 === this.vW0 && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0")
    }
    ReleaseForbidEvalDisable()
    {
        this.vW0 <= 0 || (this.vW0--; 0 === this.vW0 && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1"))
    }
    SetDisableExit(t)
    {
        this.YSy = t
    }
    GetDisableExit()
    {
        return this.YSy
    }
}
exports.SplineConstrainedDragModel = SplineConstrainedDragModel;
//# sourceMappingURL=SplineConstrainedDragModel.js.map
