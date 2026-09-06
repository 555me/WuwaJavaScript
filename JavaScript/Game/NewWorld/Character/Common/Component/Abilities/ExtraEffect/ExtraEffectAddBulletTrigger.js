"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AddBulletTrigger = void 0;
const Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
BulletController_1 = require("../../../../../Bullet/BulletController");
ExtraEffectPassiveEffects_1 = require("./ExtraEffectPassiveEffects");
class AddBulletTrigger extends ExtraEffectPassiveEffects_1.PassiveEffects
{
    constructor()
    {
        super(...arguments);
        this.BulletIds = []
    }
    InitParameters(e)
    {
        e = e.ExtraEffectParameters;
        this.EventType = Number(e[0]);
        this.TargetType = Number(e[1]);
        this.BulletIds = e[2].split("#").map(e => BigInt(e))
    }
    OnExecute()
    {
        var e = this.GetEffectTarget()?.GetEntity();
        t = e?.CheckGetComponent(1)?.ActorTransform;
        r = this.InstigatorBuffComponent?.ActorComponent?.Entity;
        s = this.Buff;
        if (e && r && t && s)
        {
            var i = s.MessageId;
            for (const o of this.BulletIds) BulletController_1.BulletController.CreateBulletCustomTarget(r, String(o), t,
            {
                SyncType: 1,
                CreateOnAuthority: !1
            }, i)
        }
        else !s && 0 <= this.ActiveHandleId && CombatLog_1.CombatLog.Warn("Buff", e, "AddBulletTrigger 执行时所属buff已不存在，跳过创建子弹", ["handleId";
this.ActiveHandleId], ["eventType";
this.EventType])
    }
}
exports.AddBulletTrigger = AddBulletTrigger;
//# sourceMappingURL=ExtraEffectAddBulletTrigger.js.map
