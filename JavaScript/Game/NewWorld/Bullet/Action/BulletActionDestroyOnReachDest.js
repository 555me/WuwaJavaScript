"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletActionDestroyOnReachDest = void 0;
const MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
BulletController_1 = require("../BulletController");
BulletUtil_1 = require("../BulletUtil");
BulletActionBase_1 = require("./BulletActionBase");
REACH_RADIUS = 50;
REACH_RADIUS_SQUARED = REACH_RADIUS * REACH_RADIUS;
class BulletActionDestroyOnReachDest extends BulletActionBase_1.BulletActionBase
{
    OnTick(e)
    {
        var t, l, o, r, s, i;
        u = this.BulletInfo;
        u.NeedDestroy || (t = (i = u.MoveInfo.BulletSpeedDir.Tuple)[0] * i[0] + i[1] * i[1] + i[2] * i[2]) <= MathCommon_1.MathCommon.KindaSmallNumber || (l = BulletUtil_1.BulletUtil.GetTargetLocation(u.Target?.Valid ? u.TargetActorComp : void 0, u.SkillBoneName, u)) && (s = u.GetActorLocation().Tuple; o = l.X - s[0]; r = l.Y - s[1]; s = l.Z - s[2], (i = o * i[0] + r * i[1] + s * i[2]) <= 0 || t < i || o * o + r * r + s * s - i * i / t > REACH_RADIUS_SQUARED || (u.IsTimeNotEnough = !0; u.SetActorLocation(l), BulletController_1.BulletController.DestroyBullet(u.BulletEntityId, !1)))
    }
}
exports.BulletActionDestroyOnReachDest = BulletActionDestroyOnReachDest;
//# sourceMappingURL=BulletActionDestroyOnReachDest.js.map
