"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ScreenPositionTraceCapability = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    Capability_1 = require("../../../Capability/Capability"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    DraggableHoverStateData_1 = require("./DraggableHoverStateData");
class ScreenPositionTraceCapability extends Capability_1.Capability {
    constructor() {
        super(...arguments), this.AYe = new UE.Vector2D, this.o4p = new UE.Vector, this.KTc = new UE.Vector,
            this.uoe = void 0, this.PBa = Vector_1.Vector.Create(), this.TraceOffset = 5e4, this.Mev = new UE
            .KuroHitResult, this.Eev = Vector_1.Vector.Create()
    }
    Setup() {}
    PreTick(e) {}
    TickActive(e) {
        var t, i, r, o, a = this.OwnerGameObject?.GetDataComponent(DraggableHoverStateData_1
            .DraggableHoverStateData);
        a && ((t = ModelManager_1.ModelManager.SplineConstrainedDragModel) && (r = Global_1.Global
                .CharacterController) && (i = (0, puerts_1.$ref)(0), o = (0, puerts_1.$ref)(0), r
                .GetMousePosition(i, o)) ? (this.Eev.X = (0, puerts_1.$unref)(i), this.Eev.Y = (0, puerts_1
                    .$unref)(o), r = (this.Eev.Z = 0, puerts_1.$ref)(this.Mev), i = this
                .GetHitResultAtScreenPosition(this.Eev, r, "ScreenPositionTraceCapability.TickActiveHover"),
                a.HasResult = !0, i && 0 !== (o = (0, puerts_1.$unref)(r))
                .Actors.Num() && (i = o.Actors.Get(0), !((r = UE.KismetSystemLibrary.GetPathName(i)
                        .split("."))
                    .length < CommonDefine_1.PATH_SPLIT_LENGTH)) && (o = r[1] + "." + r[2], t
                    .GetKuroSplineConstrainedDrag(o)) ? a.HoveredActorKey = o : a.HoveredActorKey = void 0
                ) : (a.HasResult = !1, a.HoveredActorKey = void 0))
    }
    ShouldActivate() {
        return !0
    }
    ShouldDeactivate() {
        return !1
    }
    OnActivated() {
        this.Activate()
    }
    OnDeactivated() {
        this.Deactivate();
        var e = this.OwnerGameObject?.GetDataComponent(DraggableHoverStateData_1.DraggableHoverStateData);
        e && (e.HasResult = !1, e.HoveredActorKey = void 0)
    }
    Activate() {
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("ScreenPositionTraceOffset");
        void 0 !== e && (this.TraceOffset = e), this.GetLineTrace()
    }
    Deactivate() {
        this.uoe?.Dispose(), this.uoe = void 0
    }
    GetLineTrace(e = !0, t = QueryTypeDefine_1.KuroTraceTypeQuery.IkGround) {
        return this.uoe || this.BEr(e, t), this.uoe
    }
    BEr(e = !0, t = QueryTypeDefine_1.KuroTraceTypeQuery.IkGround) {
        this.uoe = UE.NewObject(UE.TraceLineElement.StaticClass()), this.uoe.bIsSingle = e, this.uoe
            .bIgnoreSelf = !0, this.uoe.SetTraceTypeQuery(t), this.uoe.WorldContextObject = GlobalData_1
            .GlobalData.World, this.uoe.ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon
            .SetTraceColor(this.uoe, ColorUtils_1.ColorUtils.LinearGreen), TraceElementCommon_1
            .TraceElementCommon.SetTraceHitColor(this.uoe, ColorUtils_1.ColorUtils.LinearRed)
    }
    GetHitResultAtScreenPosition(e, t, i) {
        var r, o, a = Global_1.Global.CharacterController;
        return !(!a || (r = (0, puerts_1.$ref)(this.o4p), o = (0, puerts_1.$ref)(this.KTc), this.AYe.Set(e.X, e
            .Y), !UE.GameplayStatics.DeprojectScreenToWorld(a, this.AYe, r, o)) || (e = (0, puerts_1
                .$unref)(r), r = (0, puerts_1.$unref)(o), this.PBa.DeepCopy(a.GetViewTarget()
                .K2_GetActorLocation()), ControllerHolder_1.ControllerHolder.CameraController.MainModel
            .CameraLocation.Subtraction(this.PBa, this.PBa), (o = ModelManager_1.ModelManager
                .TraceElementModel.CommonStartLocation)
            .DeepCopy(e), o.Addition(this.PBa, o), (a = ModelManager_1.ModelManager.TraceElementModel
                .CommonEndLocation)
            .DeepCopy(e.op_Addition(r.op_Multiply(this.TraceOffset))), a.Addition(this.PBa, a), e = this
            .GetLineTrace(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, o),
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, a), TraceElementCommon_1
            .TraceElementCommon.LineTrace(e, "GetHitResultAtScreenPosition: " + i) ? ((0, puerts_1.$set)
                (t, e.HitResult), 0) : (e.ClearCacheData(), 1)))
    }
}
exports.ScreenPositionTraceCapability = ScreenPositionTraceCapability;
//# sourceMappingURL=ScreenPositionTraceCapability.js.map
