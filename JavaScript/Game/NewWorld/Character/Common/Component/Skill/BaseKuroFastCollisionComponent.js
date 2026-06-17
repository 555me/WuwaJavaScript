"use strict";
var __decorate = this && this.__decorate || function (t, e, n, o)
{

    var i;
    r = arguments.length;
    s = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, n, o);
    else
        for (var l = t.length - 1; 0 <= l; l--)(i = t[l]) && (s = (r < 3 ? i(s) : 3 < r ? i(e, n, s) : i(e, n)) || s);
    return 3 < r && s && Object.defineProperty(e, n, s), s
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BaseKuroFastCollisionComponent = void 0;
const UE = require("ue");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
BulletPatternComponent_1 = require("./BulletPatternComponent");
let BaseKuroFastCollisionComponent = class BaseKuroFastCollisionComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.z4g = [];
        this.J4g = t =>
        {

            t ? this.PHC() : this.AHC()
        }
    }
    OnStart()
    {

        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BulletPatternEnvironmentChanged; this.J4g), BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm() && this.PHC(), !0
    }
    OnEnd()
    {

        return this.AHC(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BulletPatternEnvironmentChanged; this.J4g), !0
    }
    OnStartKuroFastCollision()
    {}
    OnStopKuroFastCollision()
    {}
    PHC()
    {

        this.Z4g();
        this.OnStartKuroFastCollision()
    }
    AHC()
    {

        this.Z4g();
        this.OnStopKuroFastCollision()
    }
    Z4g()
    {

        this.e5g();
        var e = BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm();
        if (e)
        {

            var n = (this.Entity.GetComponent(2)?.Actor)?.K2_GetComponentsByClass(UE.ShapeComponent.StaticClass());
            o = n?.Num() ?? 0;
            for (let t = 0; t < o;
                ++t)
            {

                var i = n.Get(t);
                e.Add(i);
                this.z4g.push(i)
            }
        }
    }
    e5g()
    {

        var t = BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm();
        if (t)
            for (const e of this.z4g) t.Remove(e);
        this.z4g.length = 0
    }
};
BaseKuroFastCollisionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(15)], BaseKuroFastCollisionComponent);
exports.BaseKuroFastCollisionComponent = BaseKuroFastCollisionComponent;
//# sourceMappingURL=BaseKuroFastCollisionComponent.js.map
