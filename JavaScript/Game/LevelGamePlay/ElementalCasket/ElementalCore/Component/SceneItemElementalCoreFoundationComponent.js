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
        this.eby = !1;
        this.$Wy = !1;
        this.WWy = !1;
        this.KWy = void 0;
        this.nIy = void 0;
        this.tjy = 0;
        this.F$S = 0
    }
    OnInitData(e)
    {
        var t = this.Entity?.GetComponent(0);
        n = t?.GetPbEntityInitData();
        return !!n && ((n = (0, IComponent_1.getComponent)(n.ComponentsData, "ElementalBoxFoundationComponent")) && (this.nIy = n.ElementalType; this.tjy = n.MaxCarryRange; this.F$S = n.LoopTeleportMappingFoundationId ?? 0; n = t.ComponentDataMap.get("zjy")?.zjy?.g5y; this.KWy = ElementalCasketHelper_1.ElementalCasketHelper.CreateElementalCoreData(t.GetPbDataId(), n)), !0)
    }
    OnActivate()
    {
        this.RefreshCoreVisual()
    }
    GetCoreTransform()
    {
        var e = (this.Entity.GetComponent(226)?.GetInteractionMainActor())?.GetActorByKey(CORE_BOX_NODE_KEY);
        return e?.IsValid() || (e = this.Entity.GetComponent(1)?.Owner)?.IsValid() ? e.D_GetTransform() : void 0
    }
    OnServerCoreChanged(e)
    {
        var t = this.Entity.GetComponent(0)?.GetPbDataId() ?? 0;
        this.KWy = ElementalCasketHelper_1.ElementalCasketHelper.CreateElementalCoreData(t, e);
        this.IsOperating() ? this.WWy = !0 : this.RefreshCoreVisual()
    }
    RefreshCoreVisual()
    {
        this.HasElementalCore() ? this.QWy() : this.XWy()
    }
    YWy()
    {
        !this.IsOperating() && this.WWy && (this.WWy = !1; this.RefreshCoreVisual())
    }
    HasElementalCore()
    {
        return void 0 !== this.KWy
    }
    GetElementalCoreData()
    {
        return this.KWy
    }
    GetElementalType()
    {
        return this.nIy
    }
    GetResetDistance()
    {
        return this.tjy
    }
    GetMappingFoundationPbDataId()
    {
        return this.F$S
    }
    IsOperating()
    {
        return this.eby || this.$Wy
    }
    SetRequesting(e)
    {
        (this.eby = e) || this.YWy()
    }
    SetAnimating(e)
    {
        (this.$Wy = e) || this.YWy()
    }
    XWy()
    {
        var e = this.Entity.GetComponent(229);
        e && !e.HasTag(hiddenCoreTagId) && e.AddTag(hiddenCoreTagId)
    }
    QWy()
    {
        var e = this.Entity.GetComponent(229);
        e && e.RemoveTag(hiddenCoreTagId)
    }
};
SceneItemElementalCoreFoundationComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(394)], SceneItemElementalCoreFoundationComponent);
exports.SceneItemElementalCoreFoundationComponent = SceneItemElementalCoreFoundationComponent;
//# sourceMappingURL=SceneItemElementalCoreFoundationComponent.js.map
