"use strict";
var __decorate = this && this.__decorate || function (e, t, n, i)
{
    var o;
    r = arguments.length;
    s = r < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (s = (r < 3 ? o(s) : 3 < r ? o(t, n, s) : o(t, n)) || s);
    return 3 < r && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalCoreFoundationComponent = void 0;
const EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
ElementalCasketHelper_1 = require("../../ElementalCasketHelper");
CORE_BOX_NODE_KEY = "BoxNode";
hiddenCoreTagId = 285399156;
let SceneItemElementalCoreFoundationComponent = class SceneItemElementalCoreFoundationComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.oIy = !1;
        this.pVy = !1;
        this.vVy = !1;
        this.yVy = void 0;
        this.Wpy = void 0;
        this.YNy = 0;
        this.tTS = 0
    }
    OnInitData(e)
    {
        var t = this.Entity?.GetComponent(0);
        n = t?.GetPbEntityInitData();
        return !!n && ((n = (0, IComponent_1.getComponent)(n.ComponentsData, "ElementalBoxFoundationComponent")) && (this.Wpy = n.ElementalType; this.YNy = n.MaxCarryRange; this.tTS = n.LoopTeleportMappingFoundationId ?? 0; n = t.ComponentDataMap.get("VFy")?.VFy?.m2y; this.yVy = ElementalCasketHelper_1.ElementalCasketHelper.CreateElementalCoreData(t.GetPbDataId(), n)), !0)
    }
    OnActivate()
    {
        this.RefreshCoreVisual()
    }
    GetCoreTransform()
    {
        var e = (this.Entity.GetComponent(222)?.GetInteractionMainActor())?.GetActorByKey(CORE_BOX_NODE_KEY);
        return e?.IsValid() || (e = this.Entity.GetComponent(1)?.Owner)?.IsValid() ? e.D_GetTransform() : void 0
    }
    OnServerCoreChanged(e)
    {
        var t = this.Entity.GetComponent(0)?.GetPbDataId() ?? 0;
        this.yVy = ElementalCasketHelper_1.ElementalCasketHelper.CreateElementalCoreData(t, e);
        this.IsOperating() ? this.vVy = !0 : this.RefreshCoreVisual()
    }
    RefreshCoreVisual()
    {
        this.HasElementalCore() ? this.SVy() : this.MVy()
    }
    EVy()
    {
        !this.IsOperating() && this.vVy && (this.vVy = !1; this.RefreshCoreVisual())
    }
    HasElementalCore()
    {
        return void 0 !== this.yVy
    }
    GetElementalCoreData()
    {
        return this.yVy
    }
    GetElementalType()
    {
        return this.Wpy
    }
    GetResetDistance()
    {
        return this.YNy
    }
    GetMappingFoundationPbDataId()
    {
        return this.tTS
    }
    IsOperating()
    {
        return this.oIy || this.pVy
    }
    SetRequesting(e)
    {
        (this.oIy = e) || this.EVy()
    }
    SetAnimating(e)
    {
        (this.pVy = e) || this.EVy()
    }
    MVy()
    {
        var e = this.Entity.GetComponent(225);
        e && !e.HasTag(hiddenCoreTagId) && e.AddTag(hiddenCoreTagId)
    }
    SVy()
    {
        var e = this.Entity.GetComponent(225);
        e && e.RemoveTag(hiddenCoreTagId)
    }
};
SceneItemElementalCoreFoundationComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(389)], SceneItemElementalCoreFoundationComponent);
exports.SceneItemElementalCoreFoundationComponent = SceneItemElementalCoreFoundationComponent;
//# sourceMappingURL=SceneItemElementalCoreFoundationComponent.js.map
