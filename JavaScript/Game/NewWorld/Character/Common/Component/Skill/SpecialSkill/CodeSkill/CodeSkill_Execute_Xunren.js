"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Execute_Xunren = void 0;
const Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector");
CodeSkillBase_1 = require("./CodeSkillBase");
EXECUTE_MONTAGE_INDEX = 0;
MULTIPLAYER_TIME_STOP_BUFF_ID = 1101013023;
class CodeSkill_Execute_Xunren extends CodeSkillBase_1.CodeSkillBase
{
    OnBegin(e)
    {
        this.czv();
        this.dzv();
        this.mzv(e)
    }
    czv()
    {
        this.Entity.GetComponent(196)?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy)
    }
    dzv()
    {
        var e;
        this.Entity.GetComponent(225)?.HasTag(989377465) && (e = (this.SkillComp.SkillTarget?.Entity)?.GetComponent(230)) && e.AddBuff(MULTIPLAYER_TIME_STOP_BUFF_ID,
        {
            InstigatorId: e.CreatureDataId,
            OuterStackCount: 1,
            Reason: "CodeSkill_Execute_Xunren.AddMultiplayerTimeStopBuff"
        })
    }
    mzv(e)
    {
        this.SkillComp.PlaySkillMontage(EXECUTE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(e)
        }, () =>
        {
            this.EndSelf(e)
        }) || this.EndSelf(e)
    }
}
exports.CodeSkill_Execute_Xunren = CodeSkill_Execute_Xunren;
//# sourceMappingURL=CodeSkill_Execute_Xunren.js.map
