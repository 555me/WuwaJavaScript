"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SplineConstrainedDragController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FormationDataController_1 = require("../../Module/Abilities/FormationDataController"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    ItemMaterialControllerActorData_1 = require(
        "../../Render/Scene/Item/MaterialController/ItemMaterialControllerActorData"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    DragActorPlayCapability_1 = require("../LevelEvents/LevelplayCapability/DragActorPlayCapability"),
    LevelGeneralController_1 = require("../LevelGeneralController"),
    DraggableHoverStateData_1 = require("./Capability/DraggableHoverStateData"),
    ScreenPositionTraceCapability_1 = require("./Capability/ScreenPositionTraceCapability"),
    SplineConstrainedCommonDefine_1 = require("./Define/SplineConstrainedCommonDefine");
class SplineConstrainedDragController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return !0
    }
    static OnTick(e) {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            r = (this.Iev(), ModelManager_1.ModelManager.SplineConstrainedDragModel
                .BroadcastDragActorPlayConditionRecheck(), a.GetGamepadAxisX()),
            t = a.GetGamepadAxisY();
        if ((0 !== r || 0 !== t) && 1 !== a.GetActiveDragSource()) {
            if (!a.GetActiveSplineConstrainedDrag() || 0 === a.GetActiveDragSource()) {
                var i = this.Yd0();
                if (!i) return;
                if (!this.a$0(i)) return;
                var o = this.zd0(i);
                if (!o) return;
                a.SetActiveSplineConstrainedDrag(i, 2), i.ApplyDragMode(1);
                var l = i.GetCurrentStrategy();
                if (!l) return;
                l.BeginDrag(), l.SetCurrentScreenPosition(Vector_1.Vector.Create(o.X, o.Y, 0)),
                    SplineConstrainedDragController.Tev(i, 3)
            }
            l = a.GetActiveSplineConstrainedDrag()
                ?.GetCurrentStrategy();
            l && ((o = a.TempGamepadScreenDelta)
                .X = r * SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_TO_PIXEL_PER_SECOND * e, o.Y = t *
                SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_TO_PIXEL_PER_SECOND * e, o.Z = 0, l
                .ApplyScreenDelta(o))
        }
    }
    static OnClear() {
        return this.Zd0(), !0
    }
    static EnableDragActorPlay(e) {
        var a, r = this.h$0();
        void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
            "[SplineConstrainedDragController] EnableDragActorPlay: 找不到 PlayerEntity 的 Capability Host") : (
            void 0 !== r.GetCapability(DragActorPlayCapability_1.DragActorPlayCapability) && (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("LevelPlay", 72,
                    "[SplineConstrainedDragController] EnableDragActorPlay 时玩家已存在 DragActorPlayCapability，先 Disable"
                    ), this.DisableDragActorPlay()), (r.GetDataComponent(DragActorPlayCapability_1
                .DragActorPlayCameraConfigDataComponent) ?? r.AddDataComponent(DragActorPlayCapability_1
                .DragActorPlayCameraConfigDataComponent))
            .CameraConfig = e.CameraConfig, (a = ModelManager_1.ModelManager.SplineConstrainedDragModel)
            .SetTitleTid(e.TidMainText), a.SetDescTid(e.TidSubText), void 0 === r.GetDataComponent(
                DraggableHoverStateData_1.DraggableHoverStateData) && r.AddDataComponent(
                DraggableHoverStateData_1.DraggableHoverStateData), r.AddCapability(
                DragActorPlayCapability_1.DragActorPlayCapability), r.AddCapability(
                ScreenPositionTraceCapability_1.ScreenPositionTraceCapability), this.Rev(), ModelManager_1
            .ModelManager.SplineConstrainedDragModel.SetDragActorPlayActive(!0), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("LevelPlay", 72,
                "[SplineConstrainedDragController] EnableDragActorPlay -> AddCapability(DragActorPlay + Trace) on Player",
                ["playerGameObject", r.GetId()]))
    }
    static DisableDragActorPlay() {
        this.Lev(), ModelManager_1.ModelManager.SplineConstrainedDragModel.SetDragActorPlayActive(!1);
        var e, a = this.h$0();
        void 0 !== a && (a.RemoveCapability(DragActorPlayCapability_1.DragActorPlayCapability), a
            .RemoveCapability(ScreenPositionTraceCapability_1.ScreenPositionTraceCapability), void 0 !== (
                e = a.GetDataComponent(DragActorPlayCapability_1.DragActorPlayCameraConfigDataComponent)) &&
            (e.CameraConfig = void 0), (e = ModelManager_1.ModelManager.SplineConstrainedDragModel)
            .SetTitleTid(void 0), e.SetDescTid(void 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
            "LevelPlay", 72,
            "[SplineConstrainedDragController] DisableDragActorPlay -> RemoveCapability(DragActorPlay + Trace) on Player",
            ["playerGameObject", a.GetId()])
    }
    static h$0() {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (void 0 !== e && 0 !== e) {
            var a = FormationDataController_1.FormationDataController.GetPlayerEntity(e);
            if (void 0 !== a) return a.CheckGetComponent(371);
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                "[SplineConstrainedDragController] GetPlayerCapabilityHost: 无PlayerEntity", ["playerId", e])
        }
    }
    static OpenSplineConstrainedDragView() {
        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SplineConstrainedDrag"), UiManager_1
            .UiManager.OpenView("SplineConstrainedDrag");
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        e.SetGamepadAxisX(0), e.SetGamepadAxisY(0), this.ResumeTick()
    }
    static CloseSplineConstrainedDragView() {
        UiManager_1.UiManager.CloseView("SplineConstrainedDrag"), this.Zd0()
    }
    static PreloadSelectionMaterials(e, a) {
        for (const r of a) r && !StringUtils_1.StringUtils.IsBlank(r) && ModelManager_1.ModelManager
            .SplineConstrainedDragModel.AddSelectionMatRef(r, e) && ResourceSystem_1.ResourceSystem.LoadAsync(r,
                ItemMaterialControllerActorData_1.default, e => {
                    e?.IsValid() ? ModelManager_1.ModelManager.SplineConstrainedDragModel.SetSelectionMatAsset(
                        r, e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                        "[SplineConstrainedDragController] PreloadSelectionMaterials load failed", ["path",
                            r
                        ])
                })
    }
    static ReleaseSelectionMaterialsByHolder(e) {
        ModelManager_1.ModelManager.SplineConstrainedDragModel.RemoveSelectionMatRefByHolder(e)
    }
    static OnPointerBegin(e) {
        var a, r, t = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            i = this.h$0();
        void 0 !== i && (i = i.GetCapability(ScreenPositionTraceCapability_1.ScreenPositionTraceCapability)) &&
            (t.TempBeginScreenPosition.DeepCopy(e), a = (0, puerts_1.$ref)(t.KuroHitResult), i
                .GetHitResultAtScreenPosition(t.TempBeginScreenPosition, a,
                    "SplineConstrainedDragController.OnPointerBegin")) && 0 !== (r = (0, puerts_1.$unref)(a))
            .Actors.Num() && (i = r.Actors.Get(0), (a = UE.KismetSystemLibrary.GetPathName(i)
                    .split("."))
                .length < CommonDefine_1.PATH_SPLIT_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelPlay", 72, "[SplineConstrainedDragController] OnPointerBegin: Invalid actor PathName",
                    ["PathNameSplits", a]) : (r = t.GetKuroSplineConstrainedDrag(a[1] + "." + a[2])) && this
                .a$0(r) && (this.em0(!1), t.SetActiveSplineConstrainedDrag(r, 1), r.ApplyDragMode(0), i = r
                    .GetCurrentStrategy()) && (i.BeginDrag(), i.SetCurrentScreenPosition(t
                    .TempBeginScreenPosition), t.LastPointerPosition.DeepCopy(e), this.Tev(r, 3)))
    }
    static OnPointerMove(e) {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            r = a.GetActiveSplineConstrainedDrag();
        r && 1 === a.GetActiveDragSource() && (a.TempPointerPosition.DeepCopy(e), a.TempPointerPosition
            .Subtraction(a.LastPointerPosition, a.TempPointerScreenDelta), r = r.GetCurrentStrategy()) && (r
            .SetCurrentScreenPosition(a.TempPointerPosition), r.ApplyScreenDelta(a.TempPointerScreenDelta),
            a.LastPointerPosition.DeepCopy(e))
    }
    static OnPointerEnd() {
        1 === ModelManager_1.ModelManager.SplineConstrainedDragModel.GetActiveDragSource() && this.em0(!0)
    }
    static OnGamepadAxis(e, a) {
        var r = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            a = Math.abs(a) < SplineConstrainedCommonDefine_1.GAMEPAD_AXIS_DEADZONE ? 0 : a;
        e === InputMappingsDefine_1.axisMappings.UiScroll1 ? r.SetGamepadAxisY(a) : e === InputMappingsDefine_1
            .axisMappings.UiScroll2 && r.SetGamepadAxisX(a)
    }
    static SwitchActiveDragByDirection(t) {
        if (Global_1.Global.CharacterController?.IsValid()) {
            var i = ModelManager_1.ModelManager.SplineConstrainedDragModel,
                o = i.GetActiveSplineConstrainedDrag(),
                l = i.GetActiveDragSource();
            let e = 0,
                a = 0,
                r = void 0;
            if (o && 2 === l) {
                l = this.zd0(o);
                if (!l) return;
                e = l.X, a = l.Y, r = o
            } else {
                l = this.dua();
                if (!l) return;
                e = l.WidthHalf, a = l.HeightHalf
            }
            o = this.tm0(e, a, t, r);
            o && this.a$0(o) && (l = this.zd0(o)) && (this.em0(!1), i.SetActiveSplineConstrainedDrag(o, 2), o
                .ApplyDragMode(1), t = o.GetCurrentStrategy()) && (t.BeginDrag(), t
                .SetCurrentScreenPosition(Vector_1.Vector.Create(l.X, l.Y, 0)), this.Tev(o, 3))
        }
    }
    static SwitchActiveDragByStep(a) {
        if (Global_1.Global.CharacterController?.IsValid()) {
            var r = ModelManager_1.ModelManager.SplineConstrainedDragModel,
                t = [...r.GetAllKuroSplineConstrainedDrags()
                    .values()
                ];
            if (0 !== t.length) {
                var i = r.GetActiveSplineConstrainedDrag();
                let e = 0;
                if (i) {
                    i = t.indexOf(i);
                    if (i < 0) e = 1 === a ? 0 : t.length - 1;
                    else if ((e = (i + a + t.length) % t.length) === i) return
                } else e = 1 === a ? 0 : t.length - 1;
                i = t[e];
                this.a$0(i) && (a = this.zd0(i)) && (this.em0(!1), r.SetActiveSplineConstrainedDrag(i, 2), i
                    .ApplyDragMode(1), t = i.GetCurrentStrategy()) && (t.BeginDrag(), t
                    .SetCurrentScreenPosition(Vector_1.Vector.Create(a.X, a.Y, 0)), this.Tev(i, 3))
            }
        }
    }
    static Zd0() {
        this.em0(!1), this.PauseTick();
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        e.SetGamepadAxisX(0), e.SetGamepadAxisY(0)
    }
    static a$0(e) {
        var a = e.GetCondition();
        return !a || LevelGeneralController_1.LevelGeneralController.CheckConditionNew(a, void 0, e
            .GetEntityContext())
    }
    static em0(e) {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            r = a.GetActiveSplineConstrainedDrag();
        r && this.Tev(r, 1), r?.RunCommonEndDrag(e), a.SetActiveSplineConstrainedDrag(void 0, 0), a
            .LastPointerPosition.Reset()
    }
    static OnDraggableRegistered(e) {
        var a = e.GetActor();
        a?.IsValid() ? (this.wev(e)
                .Initialize(a), this.bev() && (a = this.a$0(e) ? 1 : 0, this.Tev(e, a))) : Log_1.Log
        .CheckWarn() && Log_1.Log.Warn("LevelPlay", 72,
                "[SplineConstrainedDragController] OnDraggableRegistered: invalid actor", ["actorKey", e
                    .GetActorKey()
                ])
    }
    static Tev(e, a) {
        var r, t = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            i = e.GetActor();
        i?.IsValid() && (r = e.GetActorKey(), t.GetDraggableState(r) !== a) && (this.wev(e)
            .ApplyState(i, a), t.SetDraggableState(r, a))
    }
    static wev(e) {
        var a = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            r = e.GetActorKey(),
            t = a.GetDraggableStateApplier(r);
        return t || (t = e.GetCustomStateApplier(), a.RegisterDraggableStateApplier(r, t), t)
    }
    static Rev() {
        var e;
        for ([, e] of ModelManager_1.ModelManager.SplineConstrainedDragModel
        .GetAllKuroSplineConstrainedDrags()) {
            var a = this.a$0(e) ? 1 : 0;
            this.Tev(e, a)
        }
    }
    static Lev() {
        var e;
        for ([, e] of ModelManager_1.ModelManager.SplineConstrainedDragModel.GetAllKuroSplineConstrainedDrags())
            this.Tev(e, 0)
    }
    static bev() {
        var e = this.h$0();
        return void 0 !== e && void 0 !== e.GetCapability(DragActorPlayCapability_1.DragActorPlayCapability)
    }
    static Iev() {
        if (this.bev()) {
            var e = this.h$0();
            if (void 0 !== e) {
                e = e.GetDataComponent(DraggableHoverStateData_1.DraggableHoverStateData);
                if (e && e.HasResult) {
                    var a, r, t, i = ModelManager_1.ModelManager.SplineConstrainedDragModel,
                        o = i.GetActiveSplineConstrainedDrag(),
                        l = e.HoveredActorKey;
                    for ([a, r] of i.GetAllKuroSplineConstrainedDrags()) r === o ? this.Tev(r, 3) : a === l &&
                        this.a$0(r) ? this.Tev(r, 2) : (t = this.a$0(r) ? 1 : 0, this.Tev(r, t))
                }
            }
        }
    }
    static Yd0() {
        var t = Global_1.Global.CharacterController;
        if (t?.IsValid()) {
            var i, o = ModelManager_1.ModelManager.SplineConstrainedDragModel,
                l = o.GetAllKuroSplineConstrainedDrags();
            let e = void 0,
                a = Number.POSITIVE_INFINITY,
                r = Number.POSITIVE_INFINITY;
            for ([, i] of l) {
                var n, s = i.GetActor();
                s?.IsValid() && (s = s.D_K2_GetActorLocation(), n = (0, puerts_1.$ref)(o.TempActorScreenPos2D),
                    UE.GameplayStatics.D_ProjectWorldToScreen(t, s, n, !1)) && (o.TempActorScreenPos2D = (0,
                        puerts_1.$unref)(n), s = o.TempActorScreenPos2D.X, n = o.TempActorScreenPos2D.Y, s <
                    a || Math.abs(s - a) < 1 && n < r) && (a = s, r = n, e = i)
            }
            return e
        }
    }
    static zd0(e) {
        var a = Global_1.Global.CharacterController;
        if (a?.IsValid()) {
            e = e.GetActor();
            if (e?.IsValid()) {
                var r = ModelManager_1.ModelManager.SplineConstrainedDragModel,
                    e = e.D_K2_GetActorLocation(),
                    t = (0, puerts_1.$ref)(r.TempActorScreenPos2D);
                if (UE.GameplayStatics.D_ProjectWorldToScreen(a, e, t, !1)) return r.TempActorScreenPos2D = (0,
                    puerts_1.$unref)(t), r.TempActorScreenPos2D
            }
        }
    }
    static dua() {
        var e = Global_1.Global.CharacterController;
        if (e?.IsValid()) {
            var a = (0, puerts_1.$ref)(0),
                r = (0, puerts_1.$ref)(0),
                e = (e.GetViewportSize(a, r), (0, puerts_1.$unref)(a)),
                a = (0, puerts_1.$unref)(r);
            if (!(e <= 0 || a <= 0)) return {
                WidthHalf: .5 * e,
                HeightHalf: .5 * a
            }
        }
    }
    static tm0(a, r, t, e) {
        var i, o = ModelManager_1.ModelManager.SplineConstrainedDragModel.GetAllKuroSplineConstrainedDrags();
        let l = void 0,
            n = Number.POSITIVE_INFINITY;
        for ([, i] of o)
            if (i !== e) {
                var s = this.zd0(i);
                if (s) {
                    var _ = s.X - a,
                        g = s.Y - r,
                        c = Math.abs(_),
                        p = Math.abs(g);
                    let e = !1;
                    switch (t) {
                        case 0:
                            e = g < 0 && c < p;
                            break;
                        case 1:
                            e = 0 < g && c < p;
                            break;
                        case 2:
                            e = _ < 0 && p < c;
                            break;
                        case 3:
                            e = 0 < _ && p < c;
                            break;
                        default:
                            e = !1
                    }
                    e && (s = _ * _ + g * g) < n && (n = s, l = i)
                }
            } return l
    }
}
exports.SplineConstrainedDragController = SplineConstrainedDragController;
//# sourceMappingURL=SplineConstrainedDragController.js.map
