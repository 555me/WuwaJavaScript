"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyAddHookBuff extends TsAnimNotifyBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(r, e)
    {
        r = r.GetOwner();
        if (r instanceof TsBaseCharacter_1.default)
        {
            var r = r?.CharacterActorComponent?.Entity;
            o = r?.GetComponent(0);
            t = r.GetComponent(189);
            if (!t) return !0;
            if (!t.HasBuffAuthority() && !ControllerHolder_1.ControllerHolder.SkillMessageController.CloseMonsterServerLogic) return !0;
            if (o.IsRole() && !t.HasBuffAuthority()) return !0;
            o = r.GetComponent(61);
            if (!o?.Valid) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[TsAnimNotifyAddHookBuff] 角色获取定点钩锁BuffId失败", ["CharacterEntityId", r], ["ExploreComponent", o?.Valid]), !0;
            r = o.GetFixHookBuffIdByTarget();
            t.AddBuff(Number(r),
            {
                InstigatorId: t.CreatureDataId,
                Reason: `动画${e?.GetName()}的AN添加`
            })
        }
        return !0
    }
    GetNotifyName()
    {
        return "添加BUFF"
    }
}
exports.default = TsAnimNotifyAddHookBuff;
//# sourceMappingURL=TsAnimNotifyAddHookBuff.js.map
