"use strict";
var SceneItemExploreInteractGroupComponent_1;
__decorate = this && this.__decorate || function (e, t, n, r)
{
    var o;
    a = arguments.length;
    c = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(e, t, n, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(o = e[i]) && (c = (a < 3 ? o(c) : 3 < a ? o(t, n, c) : o(t, n)) || c);
    return 3 < a && c && Object.defineProperty(t, n, c), c
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemExploreInteractGroupComponent = void 0;
const EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
SceneInteractPointFactoryRegistry_1 = require("../../../../LevelGamePlay/SceneInteract/Point/SceneInteractPointFactoryRegistry");
SceneInteractPointManager_1 = require("../../../../LevelGamePlay/SceneInteract/SceneInteractPointManager");
ExploreInteractPointContext_1 = require("../../../../LevelGamePlay/SceneInteractExplore/ExploreInteractPointContext");
PathDrivenPlaceExploreInteractSource_1 = require("../../../../LevelGamePlay/SceneInteractExplorePlaced/PathDrivenPlaceExploreInteractSource");
ModelManager_1 = require("../../../../Manager/ModelManager");
let SceneItemExploreInteractGroupComponent = SceneItemExploreInteractGroupComponent_1 = class SceneItemExploreInteractGroupComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ErS = [];
        this.W1S = [];
        this.Lo = void 0
    }
    GetInteractPoints()
    {
        return this.ErS
    }
    OnInitData(e)
    {
        e = e.GetParam(SceneItemExploreInteractGroupComponent_1)[0];
        return this.Lo = e, void 0 !== this.Lo
    }
    OnStart()
    {
        return this.IrS(), SceneInteractPointManager_1.SceneInteractPointManager.Register(this), !0
    }
    OnActivate()
    {
        for (const e of this.W1S) e.Activate()
    }
    OnEnd()
    {
        SceneInteractPointManager_1.SceneInteractPointManager.Unregister(this);
        this.ErS.length = 0;
        for (const e of this.W1S) e.Dispose();
        return !(this.W1S.length = 0)
    }
    IrS()
    {
        var e = this.Lo?.ExploreSkillInteractList;
        if (e)
        {
            this.ErS.length = 0;
            this.W1S.length = 0;
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id);
            if (t)
                for (const r of e)
                {
                    var n = r.Option;
                    n.Type === IComponent_1.EExploreSkillInteractType.FoxJumpInteractPoint && n.PositionConfig.Type === IComponent_1.EFoxJumpInteractPointRelationType.PathDrivenSpawnedActor ? this.W1S.push(new PathDrivenPlaceExploreInteractSource_1.PathDrivenPlaceExploreInteractSource(t, r, n.PositionConfig)) : (n = SceneInteractPointFactoryRegistry_1.SceneInteractPointFactoryRegistry.Create(new ExploreInteractPointContext_1.ExploreInteractPointContext(r, t))) && this.ErS.push(n)
                }
        }
    }
};
SceneItemExploreInteractGroupComponent = SceneItemExploreInteractGroupComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(169)], SceneItemExploreInteractGroupComponent);
exports.SceneItemExploreInteractGroupComponent = SceneItemExploreInteractGroupComponent;
//# sourceMappingURL=SceneItemExploreInteractGroupComponent.js.map
