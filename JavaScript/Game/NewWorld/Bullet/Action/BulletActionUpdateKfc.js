"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletActionUpdateKfc = void 0;
const BulletActionBase_1 = require("./BulletActionBase");
class BulletActionUpdateKfc extends BulletActionBase_1.BulletActionBase
{
    OnExecute()
    {
        this.BulletInfo.KuroFastCollisionInfo?.SetWorldBulletComponentEnable(this.sSa())
    }
    OnTick(e)
    {
        this.BulletInfo?.KuroFastCollisionInfo?.SetWorldBulletComponentEnable(this.sSa())
    }
    sSa()
    {
        var e = this.BulletInfo;
        t = e.CollisionInfo;
        return !(!t.IsProcessOpen || 0 < t.ActiveLengthMs && e.LiveTime - t.ActiveDelayMs > t.ActiveLengthMs)
    }
}
exports.BulletActionUpdateKfc = BulletActionUpdateKfc;
//# sourceMappingURL=BulletActionUpdateKfc.js.map
