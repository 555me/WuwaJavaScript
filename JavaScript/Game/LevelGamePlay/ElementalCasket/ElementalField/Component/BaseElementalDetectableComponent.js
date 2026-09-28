"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o)
{
    var r;
    i = arguments.length;
    l = i < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, t, n, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (l = (i < 3 ? r(l) : 3 < i ? r(t, n, l) : r(t, n)) || l);
    return 3 < i && l && Object.defineProperty(t, n, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseElementalDetectableComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
ElementalCasketHelper_1 = require("../../ElementalCasketHelper");
let BaseElementalDetectableComponent = class BaseElementalDetectableComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ElementalType = void 0;
        this.OwnedShapes = void 0;
        this.OnActiveEffectActions = void 0;
        this.OnLoseEffectActions = void 0
    }
    OnInitData(e)
    {
        var t = this.Entity.CheckGetComponent(0)?.GetPbEntityInitData()?.ComponentsData;
        return !!t && !!(t = (0, IComponent_1.getComponent)(t, "ElementalEffectComponent")) && (this.OnActiveEffectActions = t.OnActiveEffectActions ? [...t.OnActiveEffectActions] : []; this.OnLoseEffectActions = t.OnLoseEffectActions ? [...t.OnLoseEffectActions] : [], !0)
    }
    OnActivate()
    {
        var e = this.Entity.GetComponent(0).GetPbEntityInitData();
        e ? (e = (0, IComponent_1.getComponent)(e.ComponentsData, "ElementalEffectComponent")) ? this.r0S(e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "元素机关配置缺失，初始化失败") : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "元素机关初始化失败")
    }
    r0S(e)
    {
        try
        {
            this.OnInitByConfig(e)
        }
        catch (e)
        {
            return void(e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("LevelPlay", 73, "[BaseElementalDetectableComponent] InitByConfig 异常", e, ["Id";
this.Entity.Id], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BaseElementalDetectableComponent] InitByConfig 异常", ["Id";
this.Entity.Id], ["error", e]))
        }
        this.ElementalType = e.MatchConfig.Type;
        this.RegisterOwnedShapes()
    }
    OnInitByConfig(e)
    {
        "BaseShape" === e.Range.Type && this.InitByBaseShape(e.Range.Shape)
    }
    CheckGetActions(e, t)
    {
        e = e ? this.OnActiveEffectActions : this.OnLoseEffectActions;
        return !e || e.length <= t ? [] : e[t].Actions ?? []
    }
    GetElementalType()
    {
        return this.ElementalType
    }
    IsImmuneTimeStop()
    {
        return !1
    }
    RegisterOwnedShapes()
    {
        this.OwnedShapes && ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterDetectable(this.Entity.Id; this.OwnedShapes)
    }
    InitByBaseShape(e)
    {
        var t = this.Entity.GetComponent(1)?.Owner;
        t?.IsValid() && (t = t.AddComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) && (ElementalCasketHelper_1.ElementalCasketHelper.InitShapeCompByConfig(t, e); t.Channel = ElementalCasketDefine_1.sceneItemDetectableChannel; t.QueryMask = ElementalCasketDefine_1.SCNE_ITEM_DETECTABLE_QUERY_MASK; t.CenterSource = 1; t.RotationSource = 1; this.OwnedShapes || (this.OwnedShapes = []); this.OwnedShapes.push(t))
    }
    OnEnd()
    {
        ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(this.Entity.Id);
        var e = this.OwnedShapes;
        if (e)
        {
            this.OwnedShapes = void 0;
            for (const t of e) t.IsValid() && t.K2_DestroyComponent(t)
        }
        return !0
    }
    OnClear()
    {
        return !(this.OwnedShapes = void 0)
    }
};
BaseElementalDetectableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(383)], BaseElementalDetectableComponent);
exports.BaseElementalDetectableComponent = BaseElementalDetectableComponent;
//# sourceMappingURL=BaseElementalDetectableComponent.js.map
