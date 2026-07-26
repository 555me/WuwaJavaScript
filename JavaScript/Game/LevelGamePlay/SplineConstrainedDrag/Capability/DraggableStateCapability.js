"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DraggableStateCapability = void 0;
const UE = require("ue");
Time_1 = require("../../../../Core/Common/Time");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
Capability_1 = require("../../../Capability/Capability");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelGeneralController_1 = require("../../LevelGeneralController");
SplineConstrainedCommonDefine_1 = require("../Define/SplineConstrainedCommonDefine");
DraggableHoverStateData_1 = require("./DraggableHoverStateData");
DraggableStateData_1 = require("./DraggableStateData");
class DraggableStateCapability extends Capability_1.Capability
{
    Setup()
    {}
    PreTick(e)
    {
        this.zKv()
    }
    ShouldActivate()
    {
        return !0
    }
    ShouldDeactivate()
    {
        return !1
    }
    OnActivated()
    {
        this.JKv()
    }
    OnDeactivated()
    {
        this.ZKv(), (this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData))?.ResetSpeedSample()
    }
    TickActive(e)
    {
        var a = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        if (a)
        {
            var t = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            if (t)
            {
                var r, i, o;
                n = t.GetActiveSplineConstrainedDrag();
                l = (this.JBv(a, n), void 0 !== n && a.ActiveDragMoving);
                s = this.OwnerGameObject?.GetCapabilityData(DraggableHoverStateData_1.DraggableHoverStateData);
                _ = s?.HasResult ?? !1;
                v = s?.HoveredActorKey;
                for ([r, i] of t.GetAllKuroSplineConstrainedDrags()) i === n ? this.dtv(a, i, 3) : l ? this.dtv(a, i, 0) : _ && r === v && this.X$0(i) ? this.dtv(a, i, 2) : (o = this.X$0(i) ? 1 : 0; this.dtv(a, i, o));
                this.ZBv(a);
                this.eQv(a)
            }
        }
    }
    zKv()
    {
        var e = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        if (e)
        {
            if (0 < e.PendingUnregister.size)
            {
                var a = [...e.PendingUnregister.values()];
                e.PendingUnregister.clear();
                for (const t of a) this.tQv(t)
            }
            if (0 < e.PendingRegister.size)
            {
                a = [...e.PendingRegister.values()];
                e.PendingRegister.clear();
                for (const r of a) this.iQv(r)
            }
        }
    }
    iQv(e)
    {
        var a;
        t = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        t && (a = e.GetActor())?.IsValid() && (this.ftv(t, e).Initialize(a); this.IsActive()) && (a = this.X$0(e) ? 1 : 0; this.dtv(t, e, a))
    }
    tQv(e)
    {
        var a, t, r;
        i = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        i && (a = e.GetActorKey(), (t = i.Appliers.get(a)) && ((r = e.GetActor())?.IsValid() && (t.ApplyState(r, 0), t.Dispose(r)), i.Appliers.delete(a)), i.States.delete(a); i.SpeedSampleDrag === e) && i.ResetSpeedSample()
    }
    JKv()
    {
        var e = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        if (e)
        {
            var a = ModelManager_1.ModelManager.SplineConstrainedDragModel?.GetAllKuroSplineConstrainedDrags();
            if (a)
                for (var [, t] of a)
                {
                    var r = this.X$0(t) ? 1 : 0;
                    this.dtv(e, t, r)
                }
        }
    }
    ZKv()
    {
        var e = this.OwnerGameObject?.GetCapabilityData(DraggableStateData_1.DraggableStateData);
        if (e)
        {
            var a = ModelManager_1.ModelManager.SplineConstrainedDragModel?.GetAllKuroSplineConstrainedDrags();
            if (a)
                for (var [, t] of a) this.dtv(e, t, 0)
        }
    }
    JBv(e, a)
    {
        var t;
        void 0 === a ? e.ResetSpeedSample() : (t = a.GetCurrentDistanceAlongSpline(), e.SpeedSampleDrag !== a ? (e.SpeedSampleDrag = a; e.SpeedSampleDistance = t; e.SelectedMovingSpeed = 0) : (0 < (a = Time_1.Time.DeltaTimeSeconds) && (e.SelectedMovingSpeed = Math.abs(t - e.SpeedSampleDistance) / a); e.SpeedSampleDistance = t, e.SelectedMovingSpeed >= SplineConstrainedCommonDefine_1.DRAGGABLE_SELECTED_MOVING_SPEED_THRESHOLD ? (e.ActiveDragMoving = !0; e.LowSpeedDurationSeconds = 0) : e.ActiveDragMoving && (e.LowSpeedDurationSeconds += a, e.LowSpeedDurationSeconds >= SplineConstrainedCommonDefine_1.DRAGGABLE_MOVING_LATCH_RELEASE_DELAY_SECONDS) && (e.ActiveDragMoving = !1; e.LowSpeedDurationSeconds = 0)))
    }
    dtv(e, a, t)
    {
        var r;
        i = a.GetActor();
        i?.IsValid() && (r = a.GetActorKey(), (e.States.get(r) ?? 0) !== t) && (this.ftv(e, a).ApplyState(i, t), e.States.set(r, t))
    }
    ftv(e, a)
    {
        var t = a.GetActorKey();
        r = e.Appliers.get(t);
        return r || (r = a.GetCustomStateApplier(), e.Appliers.set(t, r), e.States.has(t) || e.States.set(t, 0), r)
    }
    X$0(e)
    {
        var a = e.GetCondition();
        return !a || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(a, void 0; e.GetEntityContext())
    }
    ZBv(e)
    {
        if (!((ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) ?? 0) < 5))
        {
            var a = GlobalData_1.GlobalData.World;
            if (a)
            {
                var t = ModelManager_1.ModelManager.SplineConstrainedDragModel;
                r = t?.GetAllKuroSplineConstrainedDrags();
                if (r)
                {
                    var i;
                    o = t?.GetActiveDragActorKey();
                    for ([, i] of r)
                    {
                        var n, l, s, _, v;
                        g = i.GetActor();
                        g?.IsValid() && (v = i.GetActorKey(); n = e.States.get(v) ?? 0; l = this.X$0(i); s = v === o; _ = i.GetDragHintType(); g = g.D_K2_GetActorLocation(); v = v + `
` + `State: ${this.ekv(n)}
` + `ConditionOk: ${l}
` + `Active: ${s}
` + "HintType: " + this.rQv(_), UE.KismetSystemLibrary.D_DrawDebugString(a, g, v, void 0; this.tkv(n)))
                    }
                }
            }
        }
    }
    rQv(e)
    {
        switch (e)
        {
            case IComponent_1.EDragHintType.Horizontal:
                return "Horizontal";
            case IComponent_1.EDragHintType.Vertical:
                return "Vertical";
            case IComponent_1.EDragHintType.FourWay:
                return "FourWay";
            default:
                return "None"
        }
    }
    ekv(e)
    {
        switch (e)
        {
            case 1:
                return "Selectable";
            case 2:
                return "Hover";
            case 3:
                return "Selected";
            default:
                return "None"
        }
    }
    tkv(e)
    {
        switch (e)
        {
            case 1:
                return new UE.LinearColor(0, 1, 0, 1);
            case 2:
                return new UE.LinearColor(1, 1, 0, 1);
            case 3:
                return new UE.LinearColor(1, 0, 0, 1);
            default:
                return new UE.LinearColor(.5, .5, .5, 1)
        }
    }
    eQv(a)
    {
        if (!((ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) ?? 0) < 4))
        {
            var e = GlobalData_1.GlobalData.World;
            if (e)
            {
                var t = ModelManager_1.ModelManager.SplineConstrainedDragModel;
                r = t?.GetAllKuroSplineConstrainedDrags();
                if (r)
                {
                    var i;
                    o = t?.GetActiveDragActorKey();
                    n = new Map;
                    for ([, i] of r)
                        if (i.GetActor()?.IsValid())
                        {
                            var l = i.GetEntityContext()?.EntityId;
                            l = l ? ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(l) ?? -1 : -1;
                            let e = n.get(l);
                            e || (e = {
                                Total: 0,
                                StateCounts: [0, 0, 0, 0],
                                ConditionOkCount: 0,
                                HasActive: !1
                            }, n.set(l, e)), e.Total++;
                            l = a.States.get(i.GetActorKey()) ?? 0;
                            e.StateCounts[l]++;
                            this.X$0(i) && e.ConditionOkCount++;
                            i.GetActorKey() === o && (e.HasActive = !0)
                        } var s, _;
                    v = new UE.LinearColor(0, 1, 1, 1);
                    for ([s, _] of n)
                    {
                        var g = `[DragGroup ${-1===s?"NoGroup":"Entity#"+s}] ` + `Total: ${_.Total} | ` + `None: ${_.StateCounts[0]} / ` + `Selectable: ${_.StateCounts[1]} / ` + `Hover: ${_.StateCounts[2]} / ` + `Selected: ${_.StateCounts[3]} | ` + `ConditionOk: ${_.ConditionOkCount}/${_.Total} | ` + "HasActive: " + _.HasActive;
                        UE.KismetSystemLibrary.PrintString(e, g, !0, !1, v, 0)
                    }
                }
            }
        }
    }
}
exports.DraggableStateCapability = DraggableStateCapability;
//# sourceMappingURL=DraggableStateCapability.js.map
