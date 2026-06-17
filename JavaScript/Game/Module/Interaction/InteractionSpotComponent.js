"use strict";
var InteractionSpotComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var s, n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (r = (n < 3 ? s(r) : 3 < n ? s(e, i, r) : s(e, i)) ||
            r);
    return 3 < n && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionSpotComponent = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiActorPool_1 = require("../../Ui/UiActorPool"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    UiModel_1 = require("../../Ui/UiModel"),
    EnvironmentalPerceptionController_1 = require("../../World/Enviroment/EnvironmentalPerceptionController"),
    InteractionSpotView_1 = require("./View/InteractionSpotView");
let InteractionSpotComponent = InteractionSpotComponent_1 = class InteractionSpotComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Hte = void 0, this.xJr = void 0, this.BJr = void 0, this.Eqi = void 0, this
                .n8 = "", this.SpotView = void 0, this.Lqi = void 0, this.zq1 = void 0, this.Jq1 = void 0, this
                .Zq1 = void 0, this.Lz = Vector_1.Vector.Create(), this.FNl = void 0, this.Kr = !1, this.e21 = !0,
                this.yB = void 0, this.iE0 = !1, this.Rv0 = !1, this.Lv0 = !1, this.t21 = t => {
                    t = ModelManager_1.ModelManager.InteractionModel?.GetInteractEntityByIndex(t);
                    this.Rv0 = t === this.Entity.Id, this.SpotView?.SetIsSelect(this.Rv0)
                }, this.i21 = t => {
                    this.Lv0 = t, this.SpotView?.SetIsInEntityInteractRange(this.Lv0)
                }, this.DestroyShowSpotEvent = () => {
                    this.Jq1 && (EnvironmentalPerceptionController_1.EnvironmentalPerceptionController
                        .DestroyPlayerPerceptionEvent(this.Jq1), this.Jq1 = void 0)
                }, this.OnSceneItemStateChange = (t, e) => {
                    this.r21(), -1278190765 === t && (this.DZs(), this.Yfe())
                }, this.r21 = (t = !1) => {
                    var e;
                    !this.SpotView || (e = !!(this.BJr?.GetInteractController())
                        ?.GetInteractiveOption()) === this.e21 && !t || (this.e21 = e, EventSystem_1.EventSystem
                        .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionSpotStateChange, this
                            .e21), this.e21 ? this.SpotView.Show() : this.SpotView.Hide())
                }, this.o21 = t => {
                    t.TrackTarget === this.Hte?.CreatureData?.GetPbDataId() && (this.FNl = t, this.SpotView
                        ?.SetIsTracking(!0), TimerSystem_1.TimerSystem.Next(() => {
                            ControllerHolder_1.ControllerHolder.TrackController.SetInteractSpotOccupied(t
                                .TrackSource, t.Id, !!this.SpotView && this.e21)
                        }))
                }, this.n21 = t => {
                    t.TrackTarget === this.Hte?.CreatureData?.GetPbDataId() && (this.FNl = void 0, this.SpotView
                        ?.SetIsTracking(!1), TimerSystem_1.TimerSystem.Next(() => {
                            ControllerHolder_1.ControllerHolder.TrackController.SetInteractSpotOccupied(t
                                .TrackSource, t.Id, !1)
                        }))
                }
        }
        OnStart() {
            this.Hte = this.Entity.GetComponent(1), this.xJr = this.Entity.GetComponent(131), this.BJr = this.Entity
                .GetComponent(213);
            var t, e, i = this.Hte?.CreatureData?.GetPbEntityInitData();
            return !!i && ((e = (i = (0, IComponent_1.getComponent)(i.ComponentsData, "InteractComponent"))
                ?.PointIconConfig?.MaxShowDistance) && (t = this.Entity.GameBudgetManagedToken, this.Jq1 =
                EnvironmentalPerceptionController_1.EnvironmentalPerceptionController
                .CreatePlayerPerceptionEvent(), this.Jq1.Init(e, t, () => {
                    this.s21()
                }, () => {
                    this.a21()
                }, this.DestroyShowSpotEvent), t) && cpp_1.FKuroPerceptionInterface.MarkElementDisable(t, !
                this.Entity.Active), void 0 !== (e = i?.PointIconConfig?.Offset) && (this.yB = Vector_1
                .Vector.Create(), this.yB.FromConfigVector(e)), this.LZs(), !0)
        }
        OnTick(t) {
            this.SpotView && (this.e21 && this.Imu(), this.SpotView.Update())
        }
        OnEnd() {
            return this.DZs(), this.Yfe(), !0
        }
        LZs() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectHintChange, this.t21), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, this
                    .i21), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnAddDynamicOption, this.r21), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnRemoveDynamicOption, this.r21), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.TrackMark, this.o21), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.UnTrackMark, this.n21), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneItemStateChange, this.OnSceneItemStateChange)
        }
        DZs() {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSelectHintChange, this.t21) && EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnSelectHintChange, this.t21), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnInEntityInteractRangeChange, this
                    .i21) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnInEntityInteractRangeChange, this.i21), EventSystem_1.EventSystem.HasWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnAddDynamicOption, this.r21) && EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnAddDynamicOption, this.r21), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnRemoveDynamicOption, this.r21) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnRemoveDynamicOption, this.r21), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                    .TrackMark, this.o21) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrackMark,
                    this.o21), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.UnTrackMark, this.n21) &&
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UnTrackMark, this.n21), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this
                    .OnSceneItemStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneItemStateChange, this.OnSceneItemStateChange)
        }
        SetSuppressLongPressProgress(t) {
            this.iE0 = t, this.SpotView?.SetSuppressLongPressProgress(t)
        }
        s21() {
            var t = this.Hte?.CreatureData?.GetPbDataId();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] TryCreateSpot: ", [
                "pbDataId", t
            ], ["hasCreatedPromise", !!this.Zq1], ["isDestroy", this.Kr]), this.Zq1 || (this.Zq1 =
                new CustomPromise_1.CustomPromise, this.l21())
        }
        async l21() {
            this.Kr = !1, this.e21 = !0;
            var t = this.Hte?.CreatureData?.GetPbDataId();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] CreateSpot START: ", [
                    "pbDataId", t
                ]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "等待交互点组件创建(开始)", ["pbDataId", t]),
                await this._21(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                    "[InteractionSpot DEBUG] CreateSpot END: ", ["pbDataId", t], ["hasCreatedPromise", !!this.Zq1],
                    ["isDestroy", this.Kr]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                    "等待交互点组件创建(完成)", ["pbDataId", t]), this.Zq1 ? this.Zq1.SetResult() : this.Yfe()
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
            var t = this.Hte?.CreatureData?.GetPbDataId();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] TryDestroySpot: ", [
                "pbDataId", t
            ], ["hasCreatedPromise", !!this.Zq1], ["isDestroy", this.Kr]), this.Zq1 && (this.Lqi?.IsPending() &&
                this.Lqi.SetResult(), this.Yfe(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("HudUnit", 31,
                "交互点组件销毁", ["PbDataId", t])
        }
        async u21() {
            var t = this.Hte?.CreatureData?.GetPbDataId(),
                e = (this.n8 = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "UiItem_InteractionSpot"), UiLayer_1.UiLayer.GetBattleViewUnit(1));
            return this.Eqi = await UiActorPool_1.UiActorPool.GetAsync(this.n8, e), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] CreateSpotIcon: After GetAsync, ", ["pbDataId",
                    t], ["hasUiPoolActor", !!this.Eqi], ["isDestroy", this.Kr]), this.Kr ? (UiActorPool_1
                    .UiActorPool.RecycleAsync(this.Eqi, this.n8), !1) : (this.Eqi.Actor.SetActorHiddenInGame(!1),
                    this.SpotView = new InteractionSpotView_1.InteractionSpotView, this.SpotView?.SetOwnerEntity(
                        this.Entity), this.SpotView?.SetOwnerActor(this.Hte?.Owner), UiModel_1.UiModel
                    .AddNpcIconViewUnit(this.SpotView), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                        "[InteractionSpot DEBUG] CreateSpotIcon: Before CreateByActorAsync, ", ["pbDataId", t], [
                            "isDestroy", this.Kr
                        ]), await this.SpotView.CreateByActorAsync(this.Eqi.Actor), Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] CreateSpotIcon: After CreateByActorAsync, ",
                        ["pbDataId", t], ["isDestroy", this.Kr], ["hasSpotView", !!this.SpotView]), !this.Kr && (
                        this.wv0(), this._j1(), this.f21(), this.r21(!0), !0))
        }
        wv0() {
            this.SpotView && (this.SpotView.SetIsSelect(this.Rv0), this.SpotView.SetIsInEntityInteractRange(this
                .Lv0), this.SpotView.SetSuppressLongPressProgress(this.iE0))
        }
        Yfe() {
            const t = this.Hte?.CreatureData?.GetPbDataId();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] Destroy called: ", [
                "pbDataId", t
            ], ["hasSpotView", !!this.SpotView], ["hasUiPoolActor", !!this.Eqi], ["isDestroy", this.Kr]);
            var e = this.SpotView;
            const i = this.Eqi,
                o = this.n8,
                s = this.FNl;
            if (e || i) {
                this.Kr = !0, this.Zq1 = void 0, this.SpotView = void 0, this.Eqi = void 0, this.FNl = void 0;
                const n = () => {
                    s && ControllerHolder_1.ControllerHolder.TrackController.SetInteractSpotOccupied(s
                        .TrackSource, s.Id, !1)
                };
                !e && i ? (i.Actor?.DetachRootComponentFromParent(), UiActorPool_1.UiActorPool.RecycleAsync(i, o),
                    n()) : (UiModel_1.UiModel.RemoveNpcIconViewUnit(e), this.e21 && EventSystem_1.EventSystem
                    .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionSpotStateChange, !1), e
                    .DestroySelf(() => {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                            "[InteractionSpot DEBUG] DestroySelf callback executed: ", ["pbDataId", t],
                            ["hasUiPoolActor", !!i]), i && (i.Actor?.DetachRootComponentFromParent(),
                            UiActorPool_1.UiActorPool.RecycleAsync(i, o)), n()
                    }))
            } else this.Kr = !0, this.Zq1 = void 0
        }
        static k7r() {
            var t = UE.NewObject(UE.TraceLineElement.StaticClass());
            t.WorldContextObject = GlobalData_1.GlobalData.World, t.bIsSingle = !0, t.bTraceComplex = !1, t
                .bIgnoreSelf = !0, t.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), t
                .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), t.AddObjectTypeQuery(
                    QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), t.AddObjectTypeQuery(QueryTypeDefine_1
                    .KuroObjectTypeQuery.PawnMonster), t.DrawTime = .5, InteractionSpotComponent_1.uoe = t
        }
        Imu() {
            void 0 === InteractionSpotComponent_1.uoe && InteractionSpotComponent_1.k7r();
            var t = InteractionSpotComponent_1.uoe;
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, CameraController_1.CameraController
                .MainModel.CameraLocation);
            var e = this.Hte.ActorTransform.TransformPositionNoScale(this.e1c()
                    .ToUeVector()),
                e = (TraceElementCommon_1.TraceElementCommon.SetEndLocation(t, e), TraceElementCommon_1
                    .TraceElementCommon.LineTrace(t, "InteractSpotLineTrace" + (this.Hte?.CreatureData
                    .GetPbDataId() ?? 0)));
            this.SpotView?.SetIsObstruct(e)
        }
        c21() {
            var t = this.Hte?.CreatureData?.GetEntityType();
            if (void 0 !== t) return t === Protocol_1.Aki.Protocol.kks.Proto_SceneItem ? this.Hte
                .GetStaticMeshComponent() : this.Hte.SkeletalMesh
        }
        g21() {
            var t = Vector_1.Vector.Create();
            if (this.Hte?.CreatureData?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_SceneItem) {
                const e = this.Hte,
                    i = e.GetStaticMeshComponent()
                    .D_K2_GetComponentLocation();
                t.FromUeVector(i)
            } else {
                const e = this.Hte,
                    i = e.SkeletalMesh.D_K2_GetComponentLocation();
                t.Set(i.X, i.Y, i.Z + 2 * e.HalfHeight)
            }
            return t
        }
        _j1() {
            var t = this.e1c();
            this.SpotView?.SetOffset(t)
        }
        e1c() {
            var t;
            return void 0 === this.yB && ((t = this.c21())
                .IsA(UE.StaticMeshComponent.StaticClass()) ? this.Lz.FromUeVector(t
            .D_K2_GetComponentLocation()) : this.Lz.DeepCopy(this.g21()), t = (this.xJr?.GetHeadStateOffset() ??
                    0) + ConfigManager_1.ConfigManager.NpcIconConfig.GetNpcIconLocationOffsetZ(), this.yB =
                Vector_1.Vector.Create(0, 0, t), this.yB.AdditionEqual(this.Lz), this.yB.SubtractionEqual(this
                    .Hte.ActorLocationProxy)), this.yB
        }
        f21() {
            var t = this.Hte?.CreatureData?.GetPbDataId();
            t && (this.FNl = ModelManager_1.ModelManager.TrackModel?.IsTargetTracking(t), this.SpotView
                    ?.SetIsTracking(!!this.FNl), this.FNl) && ControllerHolder_1.ControllerHolder.TrackController
                .SetInteractSpotOccupied(this.FNl.TrackSource, this.FNl.Id, !0)
        }
        IsSpotViewShow() {
            return !!this.SpotView && this.e21
        }
    };
InteractionSpotComponent.uoe = void 0, InteractionSpotComponent = InteractionSpotComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(330)], InteractionSpotComponent), exports.InteractionSpotComponent =
    InteractionSpotComponent;
//# sourceMappingURL=InteractionSpotComponent.js.map
