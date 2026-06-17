"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var o, r = arguments.length,
        n = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (n = (r < 3 ? o(n) : 3 < r ? o(e, i, n) : o(e, i)) ||
            n);
    return 3 < r && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionTipsComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    SceneItemCaptureController_1 = require("../../NewWorld/SceneItem/Controller/SceneItemCaptureController"),
    UiActorPool_1 = require("../../Ui/UiActorPool"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    InteractionTipsView_1 = require("./View/InteractionTipsView");
let InteractionTipsComponent = class InteractionTipsComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Hte = void 0, this.xJr = void 0, this.Eqi = void 0, this.n8 = "", this
            .TipsView = void 0, this.Lqi = void 0, this.LYp = void 0, this.Zq1 = void 0, this.Lz = Vector_1
            .Vector.Create(), this.Kr = !1, this.e21 = !0, this.yB = void 0, this.OnSceneItemStateChange = (t,
                e) => {
                -1278190765 === t && (this.DZs(), this.Yfe())
            }, this.wYp = (t, e) => {
                t ? (!e && SceneItemCaptureController_1.SceneItemCaptureController.CanQuickCollect(this
                    .Entity) || e === this.GetEntityModelType()) && (this.s21(), this.TipsView?.SetEnable(!
                    0)) : e && e !== this.GetEntityModelType() || (this.e21 = !1, this.TipsView?.SetEnable(!
                    1), this.Yfe())
            }, this.PYp = void 0
    }
    OnStart() {
        this.Hte = this.Entity.GetComponent(1), this.xJr = this.Entity.GetComponent(131);
        var t = this.Hte?.CreatureData?.GetPbEntityInitData();
        return !!t && (void 0 !== (t = (0, IComponent_1.getComponent)(t.ComponentsData, "InteractComponent")
            ?.PointIconConfig?.Offset) && (this.yB = Vector_1.Vector.Create(), this.yB.FromConfigVector(
            t)), this.LZs(), !0)
    }
    OnEnd() {
        return this.DZs(), this.Yfe(), !0
    }
    LZs() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowItemTips, this.wYp), EventSystem_1
            .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this
                .OnSceneItemStateChange)
    }
    DZs() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.ShowItemTips, this.wYp) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShowItemTips, this.wYp), EventSystem_1.EventSystem
            .HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this
                .OnSceneItemStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnSceneItemStateChange, this.OnSceneItemStateChange)
    }
    s21() {
        this.TipsView || this.Zq1 || (this.Zq1 = new CustomPromise_1.CustomPromise, this.l21())
    }
    async l21() {
        this.Kr = !1, this.e21 = !0;
        var t = this.Hte?.CreatureData?.GetPbDataId();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 96, "等待物品提示圈创建", ["pbDataId", t]), await this
        .UYp(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 96, "等待物品提示圈创建", ["pbDataId", t]), this
            .Zq1 ? this.Zq1.SetResult() : this.Yfe()
    }
    async UYp() {
        return UiManager_1.UiManager.IsInited || (this.Lqi = new CustomPromise_1.CustomPromise, this.LYp =
        () => {
                this.Lqi.SetResult(void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .UiManagerInit, this.LYp)
            }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiManagerInit, this.LYp), await this
            .Lqi.Promise), this.AYp()
    }
    async AYp() {
        this.n8 = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_LuoselaTargetSpot");
        var t = UiLayer_1.UiLayer.GetBattleViewUnit(2);
        return this.Eqi = await UiActorPool_1.UiActorPool.GetAsync(this.n8, t), this.Kr ? (UiActorPool_1
            .UiActorPool.RecycleAsync(this.Eqi, this.n8), !1) : (this.Eqi.Actor.SetActorHiddenInGame(!1),
            this.TipsView = new InteractionTipsView_1.InteractionTipsView, this.TipsView?.SetOwnerEntity(
                this.Entity), await this.TipsView.CreateByActorAsync(this.Eqi.Actor), !this.Kr && (this
            ._j1(), this.e21 && this.TipsView?.SetEnable(!0), !0))
    }
    Yfe() {
        this.Kr = !0, this.TipsView && this.TipsView.DestroySelf(() => {
            this.Eqi && (this.Eqi.Actor?.DetachRootComponentFromParent(), UiActorPool_1.UiActorPool
                .RecycleAsync(this.Eqi, this.n8), this.Eqi = void 0), this.TipsView = void 0
        }), this.Zq1 = void 0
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
        this.TipsView?.SetOffset(t)
    }
    e1c() {
        var t;
        return void 0 === this.yB && ((t = this.Entity.GetComponent(160))
            ?.MeshHalfHeight ? this.yB = Vector_1.Vector.Create(0, 0, t.MeshHalfHeight) : ((t = this.c21())
                .IsA(UE.StaticMeshComponent.StaticClass()) ? this.Lz.FromUeVector(t
                    .D_K2_GetComponentLocation()) : this.Lz.DeepCopy(this.g21()), t = (this.xJr
                    ?.GetHeadStateOffset() ?? 0) + ConfigManager_1.ConfigManager.NpcIconConfig
                .GetNpcIconLocationOffsetZ(), this.yB = Vector_1.Vector.Create(0, 0, t), this.yB
                .AdditionEqual(this.Lz), this.yB.SubtractionEqual(this.Hte.ActorLocationProxy))), this.yB
    }
    IsTipsViewShow() {
        return !!this.TipsView && this.e21
    }
    GetEntityModelType() {
        var t;
        return this.PYp || (t = this.Entity.GetComponent(0)
            ?.GetPbModelConfig()) && (this.PYp = t.EntityType), this.PYp
    }
};
InteractionTipsComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(331)], InteractionTipsComponent),
    exports.InteractionTipsComponent = InteractionTipsComponent;
//# sourceMappingURL=InteractionTipsComponent.js.map
