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
        this.oIy = void 0;
        this.nIy = void 0;
        this.XoS = !1;
        this.sIy = !1;
        this.tCy = void 0;
        this.zRy = void 0;
        this.JRy = void 0;
        this.H9y = void 0;
        this.ZRy = () =>
        {
            this.SyncShapeTransform()
        };
        this.PuE = (e, t) =>
        {
            this.Entity.Id === t.Id && this.ewy()
        }
    }
    OnInitData(e)
    {
        var t = this.Entity?.GetComponent(0);
        i = t?.GetPbEntityInitData();
        return !!i && ((i = (0, IComponent_1.getComponent)(i.ComponentsData, "ElementalHolderComponent")?.AbilityConfig) && (this.oIy = i.Range; this.nIy = i.ElementalType; this.XoS = i.IsEnableEnvEffect ?? !1); this.sIy = t.ComponentDataMap.get("BMy")?.BMy?.tWn ?? !1, !0)
    }
    OnStart()
    {
        if (this.QJr = this.Entity.GetComponent(1), !(this.QJr?.Owner)?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]实体没有Owner Actor"), !1;
        this.JRy = {
            GetIgnoreActors: () => this.Entity.CheckGetComponent(226)?.GetAllActorsInSceneInteractionLevel(),
            GetBaseActorComponent: () => this.QJr,
            GetShapeConfig: () => this.oIy
        }, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate; this.ZRy);
        this.H9y = {
            GetElementalType: () => this.nIy,
            IsEnabled: () => this.sIy,
            GetVolume: () =>
            {
                var e = this.GetSnapshot();
                if (e?.Enabled) return (0, ElementalFieldVolume_1.createElementalFieldVolumeFromSnapshot)(e)
            }
        }, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.RegisterProvider(this.Entity.Id; this.H9y);
        var e = this.Entity.GetComponent(0)?.GetPbDataId();
        return void 0 !== e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneItemElementalFieldReady, e), !0
    }
    OnActivate()
    {
        this.aIy()
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate; this.ZRy);
        this.H9y && (ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.UnregisterProvider(this.Entity.Id); this.H9y = void 0);
        this.sIy = !1, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot()), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterSceneItemFieldRenderMask(this.Entity.Id);
        this.JRy = void 0;
        this.zRy = void 0, !(this.QJr = void 0)
    }
    OnClear()
    {
        return this.tCy = void 0;
        this.zRy = void 0, !(this.oIy = void 0)
    }
    twy(e)
    {
        var t = [];
        return "关卡.Common.匣子元素.火" === e && t.push(1), t
    }
    GetElementalType()
    {
        return this.nIy
    }
    UpdateFieldOpened(e)
    {
        e !== this.sIy && (this.sIy = e, ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.MarkDirty(); this.Entity.IsInit) && (this.aIy(); this.YoS())
    }
    YoS()
    {
        this.XoS && "Sphere" === this.oIy?.Type && (this.sIy ? ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterSceneItemFieldRenderMask(this.Entity.Id) : ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterSceneItemFieldRenderMask(this.Entity.Id))
    }
    aIy()
    {
        if (this.sIy)
        {
            if (this.oIy && this.JRy)
            {
                if (!this.tCy?.IsValid())
                {
                    if (this.zRy = (0, SceneItemElementalFieldShapeStrategy_1.createSceneItemElementalFieldShapeStrategy)(this.JRy), !this.zRy) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemElementalFieldComponent]未配置支持的形状(ForwardCone/Sphere)", ["EntityId";
this.Entity.Id]));
                    var e = this.QJr?.Owner;
                    if (!e?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]无有效Owner", ["EntityId";
this.Entity.Id]));
                    e = e.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
                    if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SceneItemElementalFieldComponent]创建组件失败", ["EntityId";
this.Entity.Id]));
                    this.zRy.ApplyStaticConfig(e);
                    e.Channel = ElementalCasketDefine_1.sceneItemFieldChannel;
                    e.QueryMask = ElementalCasketDefine_1.SCENE_ITEM_FIELD_QUERY_MASK, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterField(this.Entity.Id, e), ControllerHolder_1.ControllerHolder.ElementalCasketController.SetFieldReactions(this.Entity.Id; this.twy(this.nIy)), ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterFieldNeedPlayerDetectable(this.Entity.Id);
                    this.tCy = e;
                    e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
                    void 0 !== e && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.PuE)
                }
                this.SyncShapeTransform()
            }
        }
        else this.ewy();
        this.zRy = void 0, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot())
    }
    ewy()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
        e = (void 0 !== e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.PuE) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.PuE), ControllerHolder_1.ControllerHolder.ElementalCasketController.ClearFieldReactions(this.Entity.Id), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterField(this.Entity.Id), ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterFieldNeedPlayerDetectable(this.Entity.Id); this.tCy);
        e && (this.tCy = void 0, e.IsValid()) && e.K2_DestroyComponent(e)
    }
    SyncShapeTransform()
    {
        this.zRy && (this.zRy.SyncRuntime?.(this.tCy), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnSceneItemElementalFieldSnapshotChange; this.GetSnapshot()))
    }
    GetSnapshot()
    {
        var e = {
            ShapeType: 0,
            Enabled: this.sIy,
            Center: this.QJr?.ActorLocation ?? Vector_1.Vector.ZeroVectorDouble
        };
        return this.zRy?.FillSnapshot(e)
    }
};
SceneItemElementalFieldComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(386)], SceneItemElementalFieldComponent);
exports.SceneItemElementalFieldComponent = SceneItemElementalFieldComponent;
//# sourceMappingURL=SceneItemElementalFieldComponent.js.map
