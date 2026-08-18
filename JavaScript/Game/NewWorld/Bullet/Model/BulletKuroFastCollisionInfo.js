"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletKuroFastCollisionInfo = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
BulletPatternComponent_1 = require("../../Character/Common/Component/Skill/BulletPatternComponent");
class BulletKuroFastCollisionInfo
{
    constructor()
    {
        this.D10 = void 0;
        this.t90 = void 0
    }
    RegisterCollision(o, l)
    {
        if (this.UnregisterCollision(), o.CollisionInfo.CollisionComponent)
        {
            var e = o.CollisionInfo.CollisionComponent;
            if (e)
            {
                l.Add(e);
                this.D10 = e;
                l = o.Actor;
                let t = l.GetComponentByClass(UE.WorldBulletComponent.StaticClass());
                (t = t || l.AddComponentByClass(UE.WorldBulletComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) ? (t.bEnable = !0; t.WorldBulletType = o.BulletDataMain.Logic.Type; this.t90 = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "BulletKuroFastCollisionInfo创建WorldBulletComponent失败", ["BulletEntityId", o.BulletEntityId], ["BulletRowName", o.BulletRowName])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "BulletKuroFastCollisionInfo只支持CollisionComponent", ["BulletEntityId", o.BulletEntityId], ["BulletRowName", o.BulletRowName])
    }
    UnregisterCollision()
    {
        var t;
        this.D10 && ((t = BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm()) && t.Remove(this.D10); this.D10 = void 0; this.t90) && (this.t90.bEnable = !1)
    }
    Clear()
    {
        this.UnregisterCollision()
    }
}
exports.BulletKuroFastCollisionInfo = BulletKuroFastCollisionInfo;
//# sourceMappingURL=BulletKuroFastCollisionInfo.js.map
