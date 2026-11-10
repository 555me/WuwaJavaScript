"use strict";
var __decorate = this && this.__decorate || function (e, t, n, i)
{
    var r;
    o = arguments.length;
    a = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (a = (o < 3 ? r(a) : 3 < o ? r(t, n, a) : r(t, n)) || a);
    return 3 < o && a && Object.defineProperty(t, n, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerSceneInteractComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
LevelEntityAbilityContainer_1 = require("../../../LevelEntityAbility/LevelEntityAbilityContainer");
SceneInteractPointManager_1 = require("../../../LevelGamePlay/SceneInteract/SceneInteractPointManager");
ModelManager_1 = require("../../../Manager/ModelManager");
let PlayerSceneInteractComponent = class PlayerSceneInteractComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cCy = void 0;
        this.yrS = void 0;
        this.SrS = new Set;
        this.MrS = e =>
        {
            this.SrS.delete(e)
        }
    }
    SetBestInteractPoint(e)
    {
        this.yrS = e
    }
    GetBestInteractPoint()
    {
        return this.yrS
    }
    AddInteractingPoint(e)
    {
        e = SceneInteractPointManager_1.SceneInteractPointManager.GetPointId(e);
        if (void 0 !== e) return this.SrS.add(e), e
    }
    RemoveInteractingPoint(e)
    {
        this.SrS.delete(e)
    }
    IsInteractingPoint(e)
    {
        e = SceneInteractPointManager_1.SceneInteractPointManager.GetPointId(e);
        return void 0 !== e && this.SrS.has(e)
    }
    OnStart()
    {
        return this.Entity.GetComponent(0)?.GetPlayerId() === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (this.cCy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity); this.cCy.AddAbility(14); this.cCy.AddAbility(15); this.cCy.AddAbility(16), SceneInteractPointManager_1.SceneInteractPointManager.AddPointRemovedListener(this.MrS)), !0
    }
    OnTick(e)
    {
        this.cCy?.Tick(e)
    }
    OnEnd()
    {
        return this.Entity.GetComponent(0)?.GetPlayerId() === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && SceneInteractPointManager_1.SceneInteractPointManager.RemovePointRemovedListener(this.MrS);
        this.yrS = void 0;
        this.SrS.clear();
        this.cCy?.Destroy(), !(this.cCy = void 0)
    }
};
PlayerSceneInteractComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(114)], PlayerSceneInteractComponent);
exports.PlayerSceneInteractComponent = PlayerSceneInteractComponent;
//# sourceMappingURL=PlayerSceneInteractComponent.js.map
