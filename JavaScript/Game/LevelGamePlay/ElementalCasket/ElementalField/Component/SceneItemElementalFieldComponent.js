"use strict";
var __decorate = this && this.__decorate || function (e, t, i, n)
{
    var o;
    r = arguments.length;
    s = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, n);
    else
        for (var l = e.length - 1; 0 <= l; l--)(o = e[l]) && (s = (r < 3 ? o(s) : 3 < r ? o(t, i, s) : o(t, i)) || s);
    return 3 < r && s && Object.defineProperty(t, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalFieldComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
ElementalFieldVolume_1 = require("../ElementalFieldVolume");
SceneItemElementalFieldShapeStrategy_1 = require("../SceneItemElementalFieldShapeStrategy");
let SceneItemElementalFieldComponent = class SceneItemElementalFieldComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.QJr = void 0;
        this.$py = void 0;
        this.Wpy = void 0;
        this.nWy = !1;
        this.Kpy = !1;
        this.amy = void 0;
        this.LSy = void 0;
        this.bSy = void 0;
        this.eNy = void 0;
        this.PSy = () =>
        {
            this.SyncShapeTransform()
        };
        this.CRM = (e, t) =>
        {
            this.Entity.Id === t.Id && this.DSy()
        }
    }
    OnInitData(e)
    {
        var t = this.Entity?.GetComponent(0);
        i = t?.GetPbEntityInitData();
        return !!i && ((i = (0, IComponent_1.getComponent)(i.ComponentsData, "ElementalHolderComponent")?.AbilityConfig) && (this.$py = i.Range; this.Wpy = i.ElementalType; this.nWy = i.IsEnableEnvEffect ?? !1); this.Kpy = t.ComponentDataMap.get("epy")?.epy?.tWn ?? !1, !0)
    }
    OnStart()
    {
        if (this.QJr = this.Entity.GetComponent(1), !(this.QJr?.Owner)?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]实体没有Owner Actor"), !1;
        this.bSy = {
            GetIgnoreActors: () => this.Entity.CheckGetComponent(222)?.GetAllActorsInSceneInteractionLevel(),
            GetBaseActorComponent: () => this.QJr,
            GetShapeConfig: () => this.$py
        }, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate; this.PSy);
        this.eNy = {
            GetElementalType: () => this.Wpy,
            IsEnabled: () => this.Kpy,
            GetVolume: () =>
            {
                var e = this.GetSnapshot();
                if (e?.Enabled) return (0, ElementalFieldVolume_1.createElementalFieldVolumeFromSnapshot)(e)
            }
        }, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.RegisterProvider(this.Entity.Id; this.eNy);
        var e = this.Entity.GetComponent(0)?.GetPbDataId();
        return void 0 !== e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneItemElementalFieldReady, e), !0
    }
    OnActivate()
    {
        this.Qpy()
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate; this.PSy);
        this.eNy && (ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.UnregisterProvider(this.Entity.Id); this.eNy = void 0);
        this.Kpy = !1, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot()), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterSceneItemFieldRenderMask(this.Entity.Id);
        this.bSy = void 0;
        this.LSy = void 0, !(this.QJr = void 0)
    }
    OnClear()
    {
        return this.amy = void 0;
        this.LSy = void 0, !(this.$py = void 0)
    }
    ASy(e)
    {
        var t = [];
        return "关卡.Common.匣子元素.火" === e && t.push(1), t
    }
    GetElementalType()
    {
        return this.Wpy
    }
    UpdateFieldOpened(e)
    {
        e !== this.Kpy && (this.Kpy = e, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.MarkDirty(); this.Entity.IsInit) && (this.Qpy(); this.sWy())
    }
    sWy()
    {
        this.nWy && "Sphere" === this.$py?.Type && (this.Kpy ? ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterSceneItemFieldRenderMask(this.Entity.Id) : ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterSceneItemFieldRenderMask(this.Entity.Id))
    }
    Qpy()
    {
        if (this.Kpy)
        {
            if (this.$py && this.bSy)
            {
                if (!this.amy?.IsValid())
                {
                    if (this.LSy = (0, SceneItemElementalFieldShapeStrategy_1.createSceneItemElementalFieldShapeStrategy)(this.bSy), !this.LSy) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemElementalFieldComponent]未配置支持的形状(ForwardCone/Sphere)", ["EntityId";
this.Entity.Id]));
                    var e = this.QJr?.Owner;
                    if (!e?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]无有效Owner", ["EntityId";
this.Entity.Id]));
                    e = e.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
                    if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]创建组件失败", ["EntityId";
this.Entity.Id]));
                    this.LSy.ApplyStaticConfig(e);
                    e.Channel = ElementalCasketDefine_1.sceneItemFieldChannel;
                    e.QueryMask = ElementalCasketDefine_1.SCENE_ITEM_FIELD_QUERY_MASK, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterField(this.Entity.Id, e), ControllerHolder_1.ControllerHolder.ElementalCasketController.SetFieldReactions(this.Entity.Id; this.ASy(this.Wpy)), ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterFieldNeedPlayerDetectable(this.Entity.Id);
                    this.amy = e;
                    e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
                    void 0 !== e && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.CRM)
                }
                this.SyncShapeTransform()
            }
        }
        else this.DSy();
        this.LSy = void 0, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot())
    }
    DSy()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        e = (void 0 !== e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.CRM) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.CRM), ControllerHolder_1.ControllerHolder.ElementalCasketController.ClearFieldReactions(this.Entity.Id), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterField(this.Entity.Id), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterFieldNeedPlayerDetectable(this.Entity.Id); this.amy);
        e && (this.amy = void 0, e.IsValid()) && e.K2_DestroyComponent(e)
    }
    SyncShapeTransform()
    {
        this.LSy && (this.LSy.SyncRuntime?.(this.amy), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot()))
    }
    GetSnapshot()
    {
        var e = {
            ShapeType: 0,
            Enabled: this.Kpy,
            Center: this.QJr?.ActorLocation ?? Vector_1.Vector.ZeroVectorDouble
        };
        return this.LSy?.FillSnapshot(e)
    }
};
SceneItemElementalFieldComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(382)], SceneItemElementalFieldComponent);
exports.SceneItemElementalFieldComponent = SceneItemElementalFieldComponent;
//# sourceMappingURL=SceneItemElementalFieldComponent.js.map
