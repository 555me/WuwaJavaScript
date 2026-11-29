"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletKuroFastCollisionInfo = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
BulletPatternComponent_1 = require("../../Character/Common/Component/Skill/BulletPatternComponent");
class BulletKuroFastCollisionInfo
{
    constructor()
    {
        this.D10 = void 0;
        this.WorldBulletComponent = void 0;
        this.LUS = !1
    }
    RegisterCollision(t, o)
    {
        if (this.UnregisterCollision(), t.CollisionInfo.CollisionComponent)
        {
            var i = t.CollisionInfo.CollisionComponent;
            if (i)
            {
                o.Add(i);
                o.SetAgentChannelAndMask(i, QueryTypeDefine_1.KuroCollisionChannel.BulletSpecial, 1 << QueryTypeDefine_1.KuroCollisionChannel.Bullet | 1 << QueryTypeDefine_1.KuroCollisionChannel.BulletSpecial);
                this.D10 = i;
                o = t.Actor;
                let e = o.GetComponentByClass(UE.WorldBulletComponent.StaticClass());
                (e = e || o.AddComponentByClass(UE.WorldBulletComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1)) ? (this.LUS = !1; e.bEnable = !1; e.WorldBulletType = t.BulletDataMain.Logic.Type; this.WorldBulletComponent = e) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "BulletKuroFastCollisionInfo创建WorldBulletComponent失败", ["BulletEntityId", t.BulletEntityId], ["BulletRowName", t.BulletRowName])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17, "BulletKuroFastCollisionInfo只支持CollisionComponent", ["BulletEntityId", t.BulletEntityId], ["BulletRowName", t.BulletRowName])
    }
    UnregisterCollision()
    {
        var e;
        this.D10 && ((e = BulletPatternComponent_1.BulletPatternComponent.GetKuroFastCollisionAlgorithm()) && e.Remove(this.D10); this.D10 = void 0; this.WorldBulletComponent) && (this.WorldBulletComponent.bEnable = !1; this.WorldBulletComponent = void 0)
    }
    SetWorldBulletComponentEnable(e)
    {
        this.WorldBulletComponent && this.LUS !== e && (this.LUS = e; this.WorldBulletComponent.bEnable = e)
    }
    Clear()
    {
        this.UnregisterCollision()
    }
}
exports.BulletKuroFastCollisionInfo = BulletKuroFastCollisionInfo;
//# sourceMappingURL=BulletKuroFastCollisionInfo.js.map
