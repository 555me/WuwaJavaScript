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
        this.pmy = void 0;
        this.KWy = void 0;
        this.QWy = new Set;
        this.XWy = e =>
        {
            this.QWy.delete(e)
        }
    }
    SetBestInteractPoint(e)
    {
        this.KWy = e
    }
    GetBestInteractPoint()
    {
        return this.KWy
    }
    AddInteractingPoint(e)
    {
        e = SceneInteractPointManager_1.SceneInteractPointManager.GetPointId(e);
        if (void 0 !== e) return this.QWy.add(e), e
    }
    RemoveInteractingPoint(e)
    {
        this.QWy.delete(e)
    }
    IsInteractingPoint(e)
    {
        e = SceneInteractPointManager_1.SceneInteractPointManager.GetPointId(e);
        return void 0 !== e && this.QWy.has(e)
    }
    OnStart()
    {
        return this.Entity.GetComponent(0)?.GetPlayerId() === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (this.pmy = new LevelEntityAbilityContainer_1.LevelEntityAbilityContainer(this.Entity); this.pmy.AddAbility(14); this.pmy.AddAbility(15); this.pmy.AddAbility(16), SceneInteractPointManager_1.SceneInteractPointManager.AddPointRemovedListener(this.XWy)), !0
    }
    OnTick(e)
    {
        this.pmy?.Tick(e)
    }
    OnEnd()
    {
        return this.Entity.GetComponent(0)?.GetPlayerId() === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && SceneInteractPointManager_1.SceneInteractPointManager.RemovePointRemovedListener(this.XWy);
        this.KWy = void 0;
        this.QWy.clear();
        this.pmy?.Destroy(), !(this.pmy = void 0)
    }
};
PlayerSceneInteractComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(113)], PlayerSceneInteractComponent);
exports.PlayerSceneInteractComponent = PlayerSceneInteractComponent;
//# sourceMappingURL=PlayerSceneInteractComponent.js.map
