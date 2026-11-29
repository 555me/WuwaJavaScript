"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var n;
    r = arguments.length;
    a = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(n = t[s]) && (a = (r < 3 ? n(a) : 3 < r ? n(e, i, a) : n(e, i)) || a);
    return 3 < r && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathEffectComponent = void 0;
const Log_1 = require("../../../Core/Common/Log");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
LevelEntityAbilityContainer_1 = require("../../LevelEntityAbility/LevelEntityAbilityContainer");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
let PathEffectComponent = class PathEffectComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.pwy = void 0;
        this.PathEffectConfig = void 0
    }
    get cCy()
    {
        return this.pwy || (this.pwy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity));
        this.pwy
    }
    get IsPathEffectEnabled()
    {
        return void 0 !== this.PathEffectConfig
    }
    EnablePathEffect(t)
    {
        return this.IsPathEffectEnabled && this.DisablePathEffect();
        this.PathEffectConfig = t, !!this.cCy.AddAbility(21) || (this.PathEffectConfig = void 0, Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectComponent] 添加路径效果能力失败", ["EntityId";
this.Entity.Id], ["LogicType", t.LogicType]), !1)
    }
    DisablePathEffect()
    {
        this.pwy?.RemoveAbility(21);
        this.PathEffectConfig = void 0
    }
    OnTick(t)
    {
        this.pwy?.Tick(t)
    }
    OnAfterTick(t)
    {
        this.pwy?.AfterTick(t)
    }
    OnEnd()
    {
        return this.pwy?.Destroy();
        this.pwy = void 0, !(this.PathEffectConfig = void 0)
    }
    static GetPlayerPathEffectComponent()
    {
        var t = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId();
        if (void 0 !== t)
        {
            var e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t);
            if (e) return e.GetComponent(396);
            Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectComponent] 玩家实体不存在", ["playerId", t])
        }
    }
    static get IsPlayerPathEffectEnabled()
    {
        return this.GetPlayerPathEffectComponent()?.IsPathEffectEnabled ?? !1
    }
    static EnablePlayerPathEffect(t)
    {
        var e = this.GetPlayerPathEffectComponent();
        return e ? e.EnablePathEffect(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[PathEffectComponent] 玩家实体缺少 PathEffectComponent，开启失败"), !1)
    }
    static DisablePlayerPathEffect()
    {
        this.GetPlayerPathEffectComponent()?.DisablePathEffect()
    }
};
PathEffectComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(396)], PathEffectComponent);
exports.PathEffectComponent = PathEffectComponent;
//# sourceMappingURL=PathEffectComponent.js.map
