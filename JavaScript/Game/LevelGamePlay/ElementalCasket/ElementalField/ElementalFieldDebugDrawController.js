"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldDebugDrawController = void 0;
const UE = require("ue");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
ElementalCasketHelper_1 = require("../ElementalCasketHelper");
class ElementalFieldDebugDrawController extends ControllerBase_1.ControllerBase
{
    static get Enabled()
    {
        return GlobalData_1.GlobalData.IsPlayInEditor && 4 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) ?? 0)
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y), !0
    }
    static OnClear()
    {
        return this.ClearShapes(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y), !0
    }
    static OnTick(e)
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (4 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_FIELD_VOLUME_KEY) ?? 0))
                for (const l of ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.ActiveVolumes) l.Volume.DebugDraw();
            if (0 !== this.p4y.size && this.Enabled)
                for (var [t, a] of this.p4y)
                    for (const n of a.values()) this.v4y(t, n)
        }
    }
    static RegisterShape(t, a)
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            ElementalFieldDebugDrawController.y4y("[ElementalField] Register Entity=" + t, a.Role);
            let e = this.p4y.get(t);
            e || (e = new Map; this.p4y.set(t, e)), e.set(a.Shape, a);
            this.S4y(a; this.Enabled)
        }
    }
    static UnregisterShape(e, t)
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            var a;
            l = this.p4y.get(e);
            if (l)
            {
                if (t) return (a = l.get(t)) ? (ElementalFieldDebugDrawController.y4y("[ElementalField] Unregister Entity=" + e, a.Role), l.delete(t); 0 === l.size && this.p4y.delete(e), void this.M4y(a)) : void 0;
                for (const n of l.values()) ElementalFieldDebugDrawController.y4y("[ElementalField] Unregister Entity=" + e, n.Role);
                this.M4y(n);
                this.p4y.delete(e)
            }
        }
    }
    static ClearShapes()
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            for (const e of this.p4y.values())
                for (const t of e.values()) this.M4y(t);
            this.p4y.clear()
        }
    }
    static y4y(e, t)
    {
        this.Enabled && (t = 0 === t ? ElementalCasketDefine_1.elementalFieldDetectorDebugTextColor : ElementalCasketDefine_1.elementalFieldDetectableDebugTextColor, UE.KismetSystemLibrary.PrintString(GlobalData_1.GlobalData.World, e, !0, !0, t, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_TEXT_DURATION))
    }
    static v4y(e, t)
    {
        var a, l, n;
        t.Shape.IsValid() && t.Shape.IsA(UE.KuroFastCollisionShapeComponent.StaticClass()) && (a = t.Shape; l = ElementalCasketHelper_1.ElementalCasketHelper.ComputeShapeCenterLocation(a); n = 0 === t.Role ? "Detector" : "Detectable"; t = 0 === t.Role ? ElementalCasketDefine_1.elementalFieldDetectorDebugTextColor : ElementalCasketDefine_1.elementalFieldDetectableDebugTextColor, UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, l, `[${n}] ` + this.I4y(e, a), void 0, t))
    }
    static I4y(e, t)
    {
        switch (t.Kind)
        {
            case 0:
                return `[Sphere] Entity=${e}
 Radius=` + t.Radius.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION);
            case 1:
                var a = t.HalfExtent;
                return `[Box] Entity=${e}
 HalfExtent=(${a.X.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION)}, ${a.Y.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION)}, ${a.Z.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION)})`;
            case 2:
                return `[Capsule] Entity=${e}
 Radius=${t.Radius.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION)} HalfLength=` + t.HalfLength.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION);
            case 3:
                return `[Cone] Entity=${e}
 HalfAngleDeg=${(t.ConeHalfAngle*MathUtils_1.MathUtils.RadToDeg).toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION)} Height=` + t.ConeHeight.toFixed(ElementalCasketDefine_1.SHAPE_INFO_PRECISION);
            default:
                return "UnknownKind=" + t.Kind
        }
    }
    static M4y(e)
    {
        e.Shape.IsValid() && e.Shape.IsA(UE.KuroFastCollisionShapeComponent.StaticClass()) && e.Shape.SetDebugDraw(!1)
    }
    static S4y(e, t)
    {
        var a;
        e.Shape.IsValid() && e.Shape.IsA(UE.KuroFastCollisionShapeComponent.StaticClass()) && ((a = e.Shape).DebugColor = 0 === e.Role ? ElementalCasketDefine_1.elementalFieldDetectorDebugColor : ElementalCasketDefine_1.elementalFieldDetectableDebugColor; a.SetDebugDraw(t))
    }
    static IsSnapshotDebugDrawEnabled(e)
    {
        return 4 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY) ?? 0) && e.Enabled
    }
    static DebugDrawConeSnapshot(e)
    {
        ElementalFieldDebugDrawController.IsSnapshotDebugDrawEnabled(e) && UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World, e.Center, new UE.VectorDouble(e.ConeAxis.X, e.ConeAxis.Y, e.ConeAxis.Z), e.ConeHeight, e.ConeHalfAngle, e.ConeHalfAngle, ElementalCasketDefine_1.SNAPSHOT_DEBUG_DRAW_CONE_SIDES, ElementalCasketDefine_1.snapshotDebugDrawColor, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
    static DebugDrawSphereSnapshot(e)
    {
        ElementalFieldDebugDrawController.IsSnapshotDebugDrawEnabled(e) && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e.Center, e.SphereRadius, ElementalCasketDefine_1.SNAPSHOT_DEBUG_DRAW_SPHERE_SEGMENTS, ElementalCasketDefine_1.snapshotDebugDrawColor, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
    static DebugDrawBoxSnapshot(e)
    {
        ElementalFieldDebugDrawController.IsSnapshotDebugDrawEnabled(e) && UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, e.Center, e.BoxSize, ElementalCasketDefine_1.snapshotDebugDrawColor, e.BoxRotation, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
}(exports.ElementalFieldDebugDrawController = ElementalFieldDebugDrawController).p4y = new Map;
ElementalFieldDebugDrawController.C4y = (e, t) =>
{
    if (e === ElementalCasketDefine_1.ELEMENTAL_CASKET_DEBUG_KEY)
    {
        var a = 4 <= t;
        for (const l of ElementalFieldDebugDrawController.p4y.values())
            for (const n of l.values()) ElementalFieldDebugDrawController.S4y(n, a)
    }
};
//# sourceMappingURL=ElementalFieldDebugDrawController.js.map
