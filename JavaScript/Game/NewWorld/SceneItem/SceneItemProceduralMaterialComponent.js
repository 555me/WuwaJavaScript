"use strict";
var SceneItemProceduralMaterialComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var n;
    r = arguments.length;
    s = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(e, i, s) : n(e, i)) || s);
    return 3 < r && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemProceduralMaterialComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
class CustomPrimitiveDataConfig
{
    constructor(t)
    {
        this.Type = "Chair";
        this.IndexList = [];
        this.ReferenceActors = [];
        this.Type = t
    }
}
let SceneItemProceduralMaterialComponent = SceneItemProceduralMaterialComponent_1 = class SceneItemProceduralMaterialComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.Lo = void 0;
        this.v6y = void 0;
        this.y6y = void 0;
        this.wyC = new Map;
        this.Rnn = () =>
        {
            var t = this.Hte.GetInteractionMainActor();
            if (t)
            {
                var e = t.GetAllActor();
                if (e && 0 !== e.Num())
                    for (const i of this.Lo.ProceduralMaterialConfigs) "CustomPrimitiveData" === i.Type && this.PyC(i, e)
            }
        };
        this.S6y = (t, e) =>
        {
            e === this.y6y && (this.y6y = void 0; this.wyC.clear(), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.S6y))
        }
    }
    HasCustomType(t)
    {
        return this.wyC.has(t)
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemProceduralMaterialComponent_1)[0];
        return t ? (this.Lo = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[ProceduralMaterialComp] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(222);
        this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn), !0
    }
    OnEnd()
    {
        return this.v6y && this.v6y.Cancel();
        this.v6y = void 0;
        this.y6y && EventSystem_1.EventSystem.HasWithTarget(this.y6y, EventDefine_1.EEventName.RemoveEntity; this.S6y) && EventSystem_1.EventSystem.RemoveWithTarget(this.y6y, EventDefine_1.EEventName.RemoveEntity; this.S6y);
        this.y6y = void 0;
        this.wyC.clear(), !0
    }
    PyC(t, e; i = !1)
    {
        for (const r of t.PrimitiveConfigs)
        {
            let t = void 0;
            if (t = "Chair" === r.KeyPrefix ? r.KeyPrefix : t)
            {
                this.wyC.has(t) || this.wyC.set(t, new CustomPrimitiveDataConfig(t));
                var o = this.wyC.get(t);
                o.IndexList.includes(r.Index) || o.IndexList.push(r.Index);
                for (let t = 0; t < e.Num(); t++)
                {
                    var n = e.GetKey(t);
                    n.startsWith(r.KeyPrefix) && (n = e.Get(n)) && !o.ReferenceActors.includes(n) && o.ReferenceActors.push(n)
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 94, "[ProceduralMaterialComp] 不存在的交互物类型，请检查配置", ["PbDataId";
this.EIe?.GetPbDataId()], ["KeyPrefix", r.KeyPrefix])
        }
        t.IsChildEffective && !i && this.M6y()
    }
    M6y()
    {
        const o = this.EIe?.GetBaseInfo()?.ChildEntityIds;
        o && (this.v6y && (this.v6y.Cancel(); this.v6y = void 0); this.v6y = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckEntityHasSceneItemAttributeTag", o; t =>
        {
            if (t)
            {
                this.v6y = void 0;
                for (const i of o)
                {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
                    if (!e || !e.Entity) return;
                    e = e.Entity.GetComponent(369);
                    if (!e) return;
                    e.ConstructCustomPrimitiveDataConfigByMainEntity(this.EIe.GetPbDataId())
                }
            }
        }))
    }
    SetCustomPrimitiveData(t, e)
    {
        var i = this.wyC.get(t);
        if (i)
        {
            for (const r of i.ReferenceActors)
                if (r && r.IsValid())
                {
                    var o = r.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                    if (0 !== o.Num())
                        for (let t = 0; t < o.Num(); t++)
                        {
                            var n = o.Get(t);
                            if (n)
                                for (const s of i.IndexList) n.SetDefaultCustomPrimitiveDataFloat(s, e)
                        }
                }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 94, "[ProceduralMaterialComp] 没有记录该类型交互物的数据，请检查配置", ["type", t])
    }
    ConstructCustomPrimitiveDataConfigByMainEntity(t)
    {
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
        if (t && t.Entity)
        {
            var e = (this.y6y = t).Entity.GetComponent(222);
            if (e)
            {
                e = e.GetInteractionMainActor();
                if (e)
                {
                    var i = e.GetAllActor();
                    if (i)
                    {
                        for (const o of this.Lo.ProceduralMaterialConfigs) "CustomPrimitiveData" === o.Type && this.PyC(o, i);
                        EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.S6y) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.S6y)
                    }
                }
            }
        }
    }
};
SceneItemProceduralMaterialComponent = SceneItemProceduralMaterialComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(369)], SceneItemProceduralMaterialComponent);
exports.SceneItemProceduralMaterialComponent = SceneItemProceduralMaterialComponent;
//# sourceMappingURL=SceneItemProceduralMaterialComponent.js.map
