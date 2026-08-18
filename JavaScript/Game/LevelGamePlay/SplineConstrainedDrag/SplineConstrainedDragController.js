"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineConstrainedDragController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ModelManager_1 = require("../../Manager/ModelManager");
FormationDataController_1 = require("../../Module/Abilities/FormationDataController");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
ItemMaterialControllerActorData_1 = require("../../Render/Scene/Item/MaterialController/ItemMaterialControllerActorData");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../Ui/UiManager");
DragActorPlayCapability_1 = require("../LevelEvents/LevelplayCapability/DragActorPlayCapability");
LevelGeneralController_1 = require("../LevelGeneralController");
DraggableHoverStateData_1 = require("./Capability/DraggableHoverStateData");
DraggableStateCapability_1 = require("./Capability/DraggableStateCapability");
DraggableStateData_1 = require("./Capability/DraggableStateData");
ScreenPositionTraceCapability_1 = require("./Capability/ScreenPositionTraceCapability");
SplineConstrainedCommonDefine_1 = require("./Define/SplineConstrainedCommonDefine");
class SplineConstrainedDragController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.$gv), !0
    }
    static OnTick(e)
    {
        if (this.Ctv())
        {
            var a = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            if (ModelManager_1.ModelManager.SplineConstrainedDragModel.BroadcastDragActorPlayConditionRecheck(), 1 !== a.GetActiveDragSource())
                if (Info_1.Info.IsInGamepad())
                {
                    if ((!a.GetActiveSplineConstrainedDrag() || 0 === a.GetActiveDragSource()) && Info_1.Info.IsInGamepad() && UiManager_1.UiManager.IsViewOpen("SplineConstrainedDrag"))
                    {
                        var r = this.rm0();
                        if (!r) return;
                        var t = this.om0(r);
                        if (!t) return;
                        a.SetActiveSplineConstrainedDrag(r, 2), r.ApplyDragMode(1);
                        r = r.GetCurrentStrategy();
                        if (!r) return;
                        r.BeginDrag();
                        r.SetCurrentScreenPosition(Vector_1.Vector.Create(t.X, t.Y, 0))
                    }
                    var i, o;
                    r = a.GetActiveSplineConstrainedDrag()?.GetCurrentStrategy();
                    r && (t = a.GetGamepadAxisX(); i = a.GetGamepadAxisY(); 0 === t && 0 === i || ((o = a.TempGamepadScreenDelta).X = t * SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_TO_PIXEL_PER_SECOND * e; o.Y = i * SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_TO_PIXEL_PER_SECOND * e; o.Z = 0, r.ApplyScreenDelta(o)))
                }
            else 2 === a.GetActiveDragSource() && this.am0(!1)
        }
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this.$gv);
        this.sm0(), !0
    }
    static EnableDragActorPlay(e)
    {
        var a;
        r = this.Y$0();
        void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] EnableDragActorPlay: 找不到 PlayerEntity 的 Capability Host") : (void 0 !== r.GetCapability(DragActorPlayCapability_1.DragActorPlayCapability) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SplineConstrainedDragController] EnableDragActorPlay 时玩家已存在 DragActorPlayCapability，先 Disable"); this.DisableDragActorPlay()), (r.GetCapabilityData(DragActorPlayCapability_1.DragActorPlayCameraConfigDataComponent) ?? r.AddCapabilityData(DragActorPlayCapability_1.DragActorPlayCameraConfigDataComponent)).CameraConfig = e.CameraConfig, (a = ModelManager_1.ModelManager.SplineConstrainedDragModel).SetTitleTid(e.TidMainText); a.SetDescTid(e.TidSubText); a.SetHintTid(e.TidHintText); a.SetDisableExit(!!e.DisableExit), void 0 === r.GetCapabilityData(DraggableHoverStateData_1.DraggableHoverStateData) && r.AddCapabilityData(DraggableHoverStateData_1.DraggableHoverStateData), void 0 === r.GetCapabilityData(DraggableStateData_1.DraggableStateData) && r.AddCapabilityData(DraggableStateData_1.DraggableStateData), r.AddCapability(DragActorPlayCapability_1.DragActorPlayCapability), r.AddCapability(ScreenPositionTraceCapability_1.ScreenPositionTraceCapability), r.AddCapability(DraggableStateCapability_1.DraggableStateCapability), ModelManager_1.ModelManager.SplineConstrainedDragModel.SetDragActorPlayActive(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[SplineConstrainedDragController] EnableDragActorPlay -> AddCapability on Player", ["playerGameObject";
r.GetId()], ["Capabilities";
r.GetCapabilities()]))
    }
    static DisableDragActorPlay()
    {
        ModelManager_1.ModelManager.SplineConstrainedDragModel.SetDragActorPlayActive(!1);
        var e;
        a = this.Y$0();
        void 0 === a ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] DisableDragActorPlay: 找不到 PlayerEntity 的 Capability Host") : (a.RemoveCapability(DraggableStateCapability_1.DraggableStateCapability), a.RemoveCapability(DragActorPlayCapability_1.DragActorPlayCapability), a.RemoveCapability(ScreenPositionTraceCapability_1.ScreenPositionTraceCapability), void 0 !== (e = a.GetCapabilityData(DragActorPlayCapability_1.DragActorPlayCameraConfigDataComponent)) && (e.CameraConfig = void 0), (e = ModelManager_1.ModelManager.SplineConstrainedDragModel).SetTitleTid(void 0); e.SetDescTid(void 0); e.SetHintTid(void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[SplineConstrainedDragController] DisableDragActorPlay -> RemoveCapability on Player", ["playerGameObject";
a.GetId()], ["Capabilities";
a.GetCapabilities()]))
    }
    static Y$0()
    {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (void 0 !== e && 0 !== e)
        {
            e = FormationDataController_1.FormationDataController.GetPlayerEntity(e);
            if (void 0 !== e) return e.CheckGetComponent(373)
        }
    }
    static IsActiveDragMovingLatched()
    {
        var e = this.Y$0();
        return void 0 !== e && (e.GetCapabilityData(DraggableStateData_1.DraggableStateData)?.ActiveDragMoving ?? !1)
    }
    static OpenSplineConstrainedDragView()
    {
        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SplineConstrainedDrag"), UiManager_1.UiManager.OpenView("SplineConstrainedDrag");
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        e.SetGamepadAxisX(0);
        e.SetGamepadAxisY(0);
        this.ResumeTick()
    }
    static CloseSplineConstrainedDragView()
    {
        UiManager_1.UiManager.CloseView("SplineConstrainedDrag");
        this.sm0()
    }
    static PreloadSelectionMaterials(e, a)
    {
        for (const r of a) r && !StringUtils_1.StringUtils.IsBlank(r) && ModelManager_1.ModelManager.SplineConstrainedDragModel.AddSelectionMatRef(r, e) && ResourceSystem_1.ResourceSystem.LoadAsync(r, ItemMaterialControllerActorData_1.default; e =>
        {
            e?.IsValid() ? ModelManager_1.ModelManager.SplineConstrainedDragModel.SetSelectionMatAsset(r, e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] PreloadSelectionMaterials load failed", ["path", r])
        })
    }
    static ReleaseSelectionMaterialsByHolder(e)
    {
        ModelManager_1.ModelManager.SplineConstrainedDragModel.RemoveSelectionMatRefByHolder(e)
    }
    static OnPointerBegin(e)
    {
        var a, r;
        t = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        i = this.Y$0();
        void 0 !== i && (i = i.GetCapability(ScreenPositionTraceCapability_1.ScreenPositionTraceCapability)) && (t.TempBeginScreenPosition.DeepCopy(e); a = (0, puerts_1.$ref)(t.KuroHitResult); i.GetHitResultAtScreenPosition(t.TempBeginScreenPosition, a, "SplineConstrainedDragController.OnPointerBegin")) && 0 !== (r = (0, puerts_1.$unref)(a)).Actors.Num() && (i = r.Actors.Get(0), (a = UE.KismetSystemLibrary.GetPathName(i).split(".")).length < CommonDefine_1.PATH_SPLIT_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] OnPointerBegin: Invalid actor PathName", ["PathNameSplits", a]) : (r = t.GetKuroSplineConstrainedDrag(a[1] + "." + a[2])) && this.X$0(r) && (this.am0(!1); t.SetActiveSplineConstrainedDrag(r, 1), r.ApplyDragMode(0); i = r.GetCurrentStrategy()) && (i.BeginDrag(); i.SetCurrentScreenPosition(t.TempBeginScreenPosition), t.LastPointerPosition.DeepCopy(e)))
    }
    static OnPointerMove(e)
    {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        r = a.GetActiveSplineConstrainedDrag();
        r && 1 === a.GetActiveDragSource() && (a.TempPointerPosition.DeepCopy(e), a.TempPointerPosition.Subtraction(a.LastPointerPosition, a.TempPointerScreenDelta); r = r.GetCurrentStrategy()) && (r.SetCurrentScreenPosition(a.TempPointerPosition), r.ApplyScreenDelta(a.TempPointerScreenDelta), a.LastPointerPosition.DeepCopy(e))
    }
    static OnPointerEnd()
    {
        1 === ModelManager_1.ModelManager.SplineConstrainedDragModel.GetActiveDragSource() && this.am0(!0)
    }
    static OnGamepadAxis(e, a)
    {
        var r = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        a = Math.abs(a) < SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_DEADZONE ? 0 : a;
        if (e === InputMappingsDefine_1.axisMappings.UiScroll1) r.SetGamepadAxisY(a);
        else
        {
            if (e !== InputMappingsDefine_1.axisMappings.UiScroll2) return;
            r.SetGamepadAxisX(a)
        }
        var e = 0 === r.GetGamepadAxisX() && 0 === r.GetGamepadAxisY();
        a = r.GetActiveSplineConstrainedDrag();
        2 === r.GetActiveDragSource() && void 0 !== a ? e ? r.GetGamepadDragPaused() || (a.RunCommonEndDrag(!0); r.SetGamepadDragPaused(!0)) : r.GetGamepadDragPaused() && ((e = a.GetCurrentStrategy()) && e.BeginDrag(); r.SetGamepadDragPaused(!1)) : r.GetGamepadDragPaused() && r.SetGamepadDragPaused(!1)
    }
    static SwitchActiveDragByDirection(t)
    {
        if (Global_1.Global.CharacterController?.IsValid())
        {
            var i = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            o = i.GetActiveSplineConstrainedDrag();
            n = i.GetActiveDragSource();
            let e = 0;
            a = 0;
            r = void 0;
            if (o && 2 === n)
            {
                n = this.om0(o);
                if (!n) return;
                e = n.X;
                a = n.Y;
                r = o
            }
            else
            {
                n = this.dua();
                if (!n) return;
                e = n.WidthHalf;
                a = n.HeightHalf
            }
            o = this.hm0(e, a, t, r);
            o && (n = this.om0(o)) && (this.am0(!1); i.SetActiveSplineConstrainedDrag(o, 2), o.ApplyDragMode(1); t = o.GetCurrentStrategy()) && (t.BeginDrag(); t.SetCurrentScreenPosition(Vector_1.Vector.Create(n.X, n.Y, 0)))
        }
    }
    static SwitchActiveDragByStep(a)
    {
        if (Global_1.Global.CharacterController?.IsValid())
        {
            var r = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            t = [...r.GetAllKuroSplineConstrainedDrags().values()];
            if (0 !== t.length)
            {
                var i = r.GetActiveSplineConstrainedDrag();
                let e = 0;
                if (i)
                {
                    i = t.indexOf(i);
                    if (i < 0) e = 1 === a ? 0 : t.length - 1;
                    else if ((e = (i + a + t.length) % t.length) === i) return
                }
                else e = 1 === a ? 0 : t.length - 1;
                i = t[e];
                this.X$0(i) && (a = this.om0(i)) && (this.am0(!1); r.SetActiveSplineConstrainedDrag(i, 2), i.ApplyDragMode(1); t = i.GetCurrentStrategy()) && (t.BeginDrag(); t.SetCurrentScreenPosition(Vector_1.Vector.Create(a.X, a.Y, 0)))
            }
        }
    }
    static sm0()
    {
        this.am0(!1);
        this.PauseTick();
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        e.SetGamepadAxisX(0);
        e.SetGamepadAxisY(0)
    }
    static X$0(e)
    {
        var a = e.GetCondition();
        return !a || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(a, void 0; e.GetEntityContext())
    }
    static am0(e)
    {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        r = a.GetActiveSplineConstrainedDrag();
        e = e && !a.GetGamepadDragPaused();
        r?.RunCommonEndDrag(e);
        a.SetActiveSplineConstrainedDrag(void 0, 0), a.LastPointerPosition.Reset();
        a.SetGamepadDragPaused(!1)
    }
    static OnDraggableRegistered(e)
    {
        var a;
        e.GetActor()?.IsValid() ? void 0 === (a = this.Y$0()) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] OnDraggableRegistered: invalid host") : (ModelManager_1.ModelManager.SplineConstrainedDragModel.RegisterKuroSplineConstrainedDrag(e.GetActorKey(), e); a.GetOrAddCapabilityData(DraggableStateData_1.DraggableStateData).PushRegister(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] OnDraggableRegistered: invalid actor", ["actorKey";
e.GetActorKey()])
    }
    static OnDraggableUnregistered(e)
    {
        var a = this.Y$0();
        void 0 === a ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragController] OnDraggableUnregistered: invalid host") : (a.GetOrAddCapabilityData(DraggableStateData_1.DraggableStateData).PushUnregister(e), ModelManager_1.ModelManager.SplineConstrainedDragModel.UnregisterKuroSplineConstrainedDrag(e.GetActorKey()))
    }
    static GetDraggableCount()
    {
        var e;
        let a = 0;
        for ([, e] of ModelManager_1.ModelManager.SplineConstrainedDragModel.GetAllKuroSplineConstrainedDrags()) this.X$0(e) && a++;
        return a
    }
    static Ctv()
    {
        var e = this.Y$0();
        return void 0 !== e && void 0 !== e.GetCapability(DragActorPlayCapability_1.DragActorPlayCapability)
    }
    static rm0()
    {
        var t = Global_1.Global.CharacterController;
        if (t?.IsValid())
        {
            var i;
            o = ModelManager_1.ModelManager.SplineConstrainedDragModel;
            n = o.GetAllKuroSplineConstrainedDrags();
            let e = void 0;
            a = Number.POSITIVE_INFINITY;
            r = Number.POSITIVE_INFINITY;
            for ([, i] of n)
            {
                var l, s;
                g = i.GetActor();
                g?.IsValid() && this.X$0(i) && (g = g.D_K2_GetActorLocation(); l = (0, puerts_1.$ref)(o.TempActorScreenPos2D), UE.GameplayStatics.D_ProjectWorldToScreen(t, g, l, !1) ? (o.TempActorScreenPos2D = (0, puerts_1.$unref)(l); l = o.TempActorScreenPos2D.X; s = o.TempActorScreenPos2D.Y, (l < a || Math.abs(l - a) < 1 && s < r) && (a = l; r = s; e = i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SplineConstrainedDragController] PickTopLeftDrag: D_ProjectWorldToScreen failed", ["worldLoc", g], ["actorKey";
i.GetActorKey()]))
            }
            return e
        }
    }
    static om0(e)
    {
        var a = Global_1.Global.CharacterController;
        if (a?.IsValid())
        {
            e = e.GetActor();
            if (e?.IsValid())
            {
                var r = ModelManager_1.ModelManager.SplineConstrainedDragModel;
                e = e.D_K2_GetActorLocation();
                t = (0, puerts_1.$ref)(r.TempActorScreenPos2D);
                if (UE.GameplayStatics.D_ProjectWorldToScreen(a, e, t, !1)) return r.TempActorScreenPos2D = (0, puerts_1.$unref)(t), r.TempActorScreenPos2D
            }
        }
    }
    static dua()
    {
        var e = Global_1.Global.CharacterController;
        if (e?.IsValid())
        {
            var a = (0, puerts_1.$ref)(0);
            r = (0, puerts_1.$ref)(0);
            e = (e.GetViewportSize(a, r), (0, puerts_1.$unref)(a));
            a = (0, puerts_1.$unref)(r);
            if (!(e <= 0 || a <= 0)) return {
                WidthHalf: .5 * e,
                HeightHalf: .5 * a
            }
        }
    }
    static hm0(a, r, t, e)
    {
        var i;
        o = ModelManager_1.ModelManager.SplineConstrainedDragModel.GetAllKuroSplineConstrainedDrags();
        let n = void 0;
        l = Number.POSITIVE_INFINITY;
        for ([, i] of o)
            if (i !== e && this.X$0(i))
            {
                var s = this.om0(i);
                if (s)
                {
                    var g = s.X - a;
                    _ = s.Y - r;
                    c = Math.abs(g);
                    v = Math.abs(_);
                    let e = !1;
                    switch (t)
                    {
                        case 0:
                            e = _ < 0 && c < v;
                            break;
                        case 1:
                            e = 0 < _ && c < v;
                            break;
                        case 2:
                            e = g < 0 && v < c;
                            break;
                        case 3:
                            e = 0 < g && v < c;
                            break;
                        default:
                            e = !1
                    }
                    e && (s = g * g + _ * _) < l && (l = s; n = i)
                }
            } return n
    }
}
exports.SplineConstrainedDragController = SplineConstrainedDragController, (_a = SplineConstrainedDragController).$gv = () =>
{
    var e;
    a = ModelManager_1.ModelManager.SplineConstrainedDragModel;
    a && (e = a.GetActiveSplineConstrainedDrag()) && 2 === a.GetActiveDragSource() && !_a.X$0(e) && _a.am0(!1)
};
//# sourceMappingURL=SplineConstrainedDragController.js.map
