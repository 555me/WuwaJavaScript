"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletLogicAddBuff = void 0;
const BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicAddBuff extends BulletLogicController_1.BulletLogicController
{
    constructor(e, t)
    {
        super(e, t);
        this.Lo = void 0;
        this.Lo = e
    }
    BulletLogicAction()
    {
        var e, t;
        this.Lo && (t = (e = this.Bullet.GetBulletInfo()).AttackerBuffComp) && t.AddBuff(Number(this.Lo.BuffId),
        {
            InstigatorId: t.CreatureDataId,
            Level: e.SkillLevel,
            PreMessageId: e.ContextId,
            Reason: `子弹${e.BulletDataMain?.BulletRowName}GB添加buff`,
            BulletMessageId: e.ContextId
        })
    }
}
exports.BulletLogicAddBuff = BulletLogicAddBuff;
//# sourceMappingURL=BulletLogicAddBuff.js.map
