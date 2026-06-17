"use strict";
var __decorate = this && this.__decorate || function (t, i, e, o) {
    var r, s = arguments.length,
        n = s < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(i, e, n) : r(i, e)) ||
            n);
    return 3 < s && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PanoramicPointComponent = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiActorPool_1 = require("../../Ui/UiActorPool"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    EnvironmentalPerceptionController_1 = require("../../World/Enviroment/EnvironmentalPerceptionController"),
    PanoramicDefine_1 = require("./PanoramicDefine"),
    PanoramicPointView_1 = require("./PanoramicPointView");
let PanoramicPointComponent = class PanoramicPointComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.uoe = void 0, this.Hte = void 0, this.jBr = void 0, this.Jq1 = void 0, this
            .sKe = 0, this.Kr = !1, this.e21 = !0, this.Zq1 = void 0, this.Eqi = void 0, this.yB = void 0, this
            .n8 = "", this.Lqi = void 0, this.PointView = void 0, this.zq1 = void 0, this.xe = -1, this.Angle =
            180, this.AngleRange = 180, this.Range = 100, this.SafeRange = 100, this.TargetPos = Vector_1.Vector
            .Create(), this.toh = !0, this.e8m = !1, this.t8m = !1, this.i8m = !1, this.M91 = t => {
                this.PointView && this.e21 && this.toh && (this.UpdateCondition(), this.PointView.Update())
            }, this.DestroyShowSpotEvent = () => {
                this.Jq1 && (EnvironmentalPerceptionController_1.EnvironmentalPerceptionController
                    .DestroyPlayerPerceptionEvent(this.Jq1), this.Jq1 = void 0)
            }, this.OnSceneItemStateChange = (t, i) => {
                -1278190765 === t && (this.DZs(), this.Yfe(), TickSystem_1.TickSystem.Has(this.sKe)) &&
                    TickSystem_1.TickSystem.Remove(this.sKe)
            }
    }
    OnStart() {
        this.Hte = this.Entity.GetComponent(1);
        var t, i = this.Hte?.CreatureData?.GetPbEntityInitData();
        return i && (this.xe = this.Hte?.CreatureData?.GetPbDataId() ?? -1, i = (0, IComponent_1.getComponent)(i
            .ComponentsData, "InteractComponent")) && i?.InteractStyleType && (this.AngleRange = i
            .InteractStyleType.TriggerAngle ?? 180, this.Range = i.InteractStyleType.TriggerRange ?? 200,
            this.SafeRange = i.InteractStyleType.ProtectRange ?? -1, this.TargetPos.X = i.InteractStyleType
            .TargetPos.X ?? 0, this.TargetPos.Y = i.InteractStyleType.TargetPos.Y ?? 0, this.TargetPos.Z = i
            .InteractStyleType.TargetPos.Z ?? 0, this.jBr = this.Entity.GetComponent(133), this.jBr && this
            .jBr.SetSightRange(this.Range), i?.InteractStyleType?.TargetPos && (t = this.Entity
                .GameBudgetManagedToken, this.Jq1 = EnvironmentalPerceptionController_1
                .EnvironmentalPerceptionController.CreatePlayerPerceptionEvent(), this.Jq1.Init(this.Range,
                    t, () => {
                        this.s21()
                    }, () => {
                        this.a21()
                    }, this.DestroyShowSpotEvent), t) && cpp_1.FKuroPerceptionInterface.MarkElementDisable(
                t, !this.Entity.Active), void 0 !== (t = i?.PointIconConfig?.Offset) && (this.yB = Vector_1
                .Vector.Create(), this.yB.FromConfigVector(t)), this.LZs(), this.sKe = TickSystem_1
            .TickSystem.Add(this.M91, "PanoramicPointComponent", 5, !0, void 0, !0)
            .Id, this.toh = !0), !0
    }
    OnEnd() {
        return this.DZs(), this.Yfe(), TickSystem_1.TickSystem.Has(this.sKe) && TickSystem_1.TickSystem.Remove(
            this.sKe), !0
    }
    LZs() {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange,
            this.OnSceneItemStateChange)
    }
    DZs() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange,
            this.OnSceneItemStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
            EventDefine_1.EEventName.OnSceneItemStateChange, this.OnSceneItemStateChange)
    }
    async u21() {
        this.n8 = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_LookAroundItem");
        var t = UiLayer_1.UiLayer.GetBattleViewUnit(1);
        return this.Eqi = await UiActorPool_1.UiActorPool.GetAsync(this.n8, t), this.Kr ? (UiActorPool_1
            .UiActorPool.RecycleAsync(this.Eqi, this.n8), !1) : (this.Eqi.Actor.SetActorHiddenInGame(!1),
            this.PointView = new PanoramicPointView_1.PanoramicPointView, this.PointView.SetTargetPos(this
                .TargetPos), await this.PointView.CreateByActorAsync(this.Eqi.Actor), this.PointView.Id =
            this.GetId(), !this.Kr && (this.e21 = !0))
    }
    Yfe() {
        this.Kr = !0, this.PointView && this.PointView.DestroySelf(() => {
                this.Eqi && (this.Eqi.Actor?.DetachRootComponentFromParent(), UiActorPool_1.UiActorPool
                    .RecycleAsync(this.Eqi, this.n8), this.Eqi = void 0), this.PointView = void 0
            }), ModelManager_1.ModelManager.PanoramicModel.RemovePoint(this.xe), ControllerHolder_1
            .ControllerHolder.PanoramicController.RemoveInputLayer(), this.Zq1 = void 0, this.e21 = !1, this
            .toh = !1
    }
    s21() {
        this.Zq1 || (this.Zq1 = new CustomPromise_1.CustomPromise, this.l21())
    }
    async l21() {
        this.Kr = !1, this.e21 = !0;
        var t = this.Hte?.CreatureData?.GetPbDataId(),
            i = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45, "[环视]等待交互点组件创建(开始)", ["pbDataId",
                t]), await this._21());
        i && ModelManager_1.ModelManager.PanoramicModel.AddPoint(this.xe, this), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Panoramic", 45, "[环视]等待交互点组件创建(完毕)", ["pbDataId", t]), this.Zq1 ? (this.Zq1.SetResult(),
                this.toh = !0) : this.Yfe()
    }
    async _21() {
        return UiManager_1.UiManager.IsInited || (this.Lqi = new CustomPromise_1.CustomPromise, this.zq1 =
        () => {
                this.Lqi.SetResult(void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .UiManagerInit, this.zq1)
            }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiManagerInit, this.zq1), await this
            .Lqi.Promise), this.u21()
    }
    a21() {
        this.Zq1 && (this.Lqi?.IsPending() && this.Lqi.SetResult(), this.Yfe(), Log_1.Log.CheckDebug()) && Log_1
            .Log.Debug("Panoramic", 45, "[环视]交互点组件销毁", ["PbDataId", this.xe])
    }
    ChangeSpotHidden(t) {
        this.PointView && this.PointView.GetActive() !== !t && (this.PointView.SetUiActive(!t), this.e21 = !t,
            this.PointView.ChangePointType(0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Panoramic", 45,
            "[环视]交互点组件显隐", ["PbDataId", this.xe], ["value", !t])
    }
    ChangeSpotType(t) {
        this.PointView && this.PointView.ChangePointType(t)
    }
    k7r() {
        var t = UE.NewObject(UE.TraceLineElement.StaticClass());
        t.WorldContextObject = GlobalData_1.GlobalData.World, t.bIsSingle = !0, t.bTraceComplex = !1, t
            .bIgnoreSelf = !0, t.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Camera), this.uoe = t
    }
    Imu() {
        void 0 === this.uoe && this.k7r();
        var t = this.uoe,
            i = (Global_1.Global.BaseCharacter && t.ActorsToIgnore.Add(Global_1.Global.BaseCharacter),
                CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.PlayerLocation);
        if (i) {
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, CameraController_1.CameraController
                .MainModel.CameraLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t, this
                .TargetPos);
            var e = TraceElementCommon_1.TraceElementCommon.LineTrace(t, "InteractSpotLineTrace" + (this.xe ?? -
                    1)),
                o = t.HitResult;
            if (o) {
                for (let t = 0; t < o.Actors.Num(); t++) {
                    var r = o.Actors.Get(t);
                    r && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45, "[环视]射线检测被遮挡", ["PbDataId",
                        this.xe
                    ], ["actor", r.GetName()])
                }
                if (e && o.bBlockingHit) return this.i8m = !0, void(this.Angle = PanoramicDefine_1
                    .PANORAMIC_MAX_ANGLE)
            }
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, i), TraceElementCommon_1
                .TraceElementCommon.SetEndLocation(t, this.TargetPos);
            var e = TraceElementCommon_1.TraceElementCommon.LineTrace(t, "InteractSpotLineTrace" + (this.xe ?? -
                    1)),
                s = t.HitResult;
            if (s) {
                for (let t = 0; t < s.Actors.Num(); t++) {
                    var n = s.Actors.Get(t);
                    n && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45, "[环视]射线检测被遮挡", ["PbDataId",
                        this.xe
                    ], ["actor", n.GetName()])
                }
                if (e && s.bBlockingHit) return this.i8m = !0, void(this.Angle = PanoramicDefine_1
                    .PANORAMIC_MAX_ANGLE)
            }
            this.i8m = !1;
            var h, a, _, i = ControllerHolder_1.ControllerHolder.CameraController?.MainModel
            ?.CurrentCameraActor;
            i && (t = Vector_1.Vector.Create(), e = Vector_1.Vector.Create(), h = Vector_1.Vector.Create(), a =
                Vector_1.Vector.Create(), _ = Vector_1.Vector.Create(), e.FromUeVector(i
                    .D_K2_GetActorLocation()), this.TargetPos.Subtraction(e, t), t.GetSafeNormal(h,
                    MathUtils_1.MathUtils.SmallNumber), a.FromUeVector(i.GetActorForwardVector()), a
                .GetSafeNormal(_, MathUtils_1.MathUtils.SmallNumber), e = Vector_1.Vector.DotProduct(h, _),
                this.Angle = Math.acos(e) * MathUtils_1.MathUtils.RadToDeg)
        }
    }
    GetId() {
        return this.xe
    }
    CheckInCircle() {
        var t, i, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !!e && !(!(e = e.Entity.GetComponent(1)
            ?.ActorLocationProxy) || (t = ModelManager_1.ModelManager.CreatureModel
            .GetCompleteEntityData(this.xe), i = Vector_1.Vector.Create(), t && t?.Transform && i
            .FromConfigVector(t?.Transform?.Pos), Vector_1.Vector.Dist2D(e, i) < this.SafeRange && (
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45,
                    "[环视]CheckInShowRange 在保护范围内", ["pbDataId", this.xe]), 1)))
    }
    CheckInAngle() {
        var t, i, e, o, r, s = ControllerHolder_1.ControllerHolder.CameraController?.MainModel
            ?.CurrentCameraActor;
        let n = PanoramicDefine_1.PANORAMIC_MAX_ANGLE;
        return s && (t = Vector_1.Vector.Create(), r = Vector_1.Vector.Create(), i = Vector_1.Vector.Create(),
            e = Vector_1.Vector.Create(), o = Vector_1.Vector.Create(), r.FromUeVector(s
                .D_K2_GetActorLocation()), this.TargetPos.Subtraction(r, t), t.GetSafeNormal(i, MathUtils_1
                .MathUtils.SmallNumber), e.FromUeVector(s.GetActorForwardVector()), e.GetSafeNormal(o,
                MathUtils_1.MathUtils.SmallNumber), r = Vector_1.Vector.DotProduct(i, o), n = Math.acos(r) *
            MathUtils_1.MathUtils.RadToDeg), !(n > this.AngleRange && (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Panoramic", 45, "[环视]CheckInShowRange 不在范围角度内", ["pbDataId", this.xe]), 1))
    }
    UpdateCondition() {
        this.t8m = this.CheckInCircle(), this.e8m = this.CheckInAngle(), this.t8m && this.e8m ? this.Imu() :
            this.Angle = PanoramicDefine_1.PANORAMIC_MAX_ANGLE
    }
    CheckCondition() {
        return this.t8m && this.e8m && this.toh && (this.PointView ?? !1) && this.e21 && !this.i8m
    }
    ChangeNeedTickCheck(t) {
        this.toh = t
    }
    DestroyPointComponent() {
        this.DZs(), this.Yfe(), TickSystem_1.TickSystem.Has(this.sKe) && TickSystem_1.TickSystem.Remove(this
            .sKe), this.DestroyShowSpotEvent()
    }
};
PanoramicPointComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(355)], PanoramicPointComponent),
    exports.PanoramicPointComponent = PanoramicPointComponent;
//# sourceMappingURL=PanoramicPointComponent.js.map
