"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Jvhejiashi = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
SkillBehaviorAction_1 = require("../../../SkillBehavior/SkillBehaviorAction");
CodeSkillBase_1 = require("../CodeSkillBase");
STANCE_MONTAGE_INDEX = 0;
MAX_TARGET_DISTANCE = 1500;
FORWARD_INPUT_THRESHOLD = .75;
BACK_STEP_OFFSET = -500;
class CodeSkill_Feixue_Jvhejiashi extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.hJv = void 0;
        this.iun = Vector_1.Vector.Create();
        this.lJv = CodeSkill_Feixue_Jvhejiashi._Jv();
        this.uJv = new UE.SSkillBehaviorAction
    }
    OnBegin(i)
    {
        this.cJv();
        this.dJv() && this.mJv(i);
        this.gJv(i)
    }
    OnEnd(i)
    {
        this.cJv()
    }
    gJv(i)
    {
        this.SkillComp.PlaySkillMontage(STANCE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(i)
        }, () =>
        {
            this.EndSelf(i)
        }) ? this.fJv(i) : this.EndSelf(i)
    }
    dJv()
    {
        return !(this.CJv() < FORWARD_INPUT_THRESHOLD || !this.SkillComp.SkillTarget?.Valid) && this.pJv() <= MAX_TARGET_DISTANCE
    }
    CJv()
    {
        var i = this.Entity.GetComponent(71);
        return i ? (i.GetMoveVector(this.iun); this.iun.X) : 0
    }
    pJv()
    {
        var i = this.Entity.GetComponent(3);
        e = this.SkillComp.SkillTarget?.Entity?.GetComponent(1);
        return i && e ? Vector_1.Vector.Dist(i.ActorLocationProxy, e.ActorLocationProxy) : Number.MAX_VALUE
    }
    mJv(i)
    {
        var e;
        t = this.Entity.GetComponent(3);
        t && (i = this.vJv(i); e = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.lJv, i); t.SetActorLocation(e, "CodeSkill_Feixue_Jvhejiashi.LocationAction", !1); e = SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this.uJv, i); t.SetActorRotation(e, "CodeSkill_Feixue_Jvhejiashi.RotationAction", !1))
    }
    vJv(i)
    {
        return {
            Entity: this.Entity,
            SkillComponent: this.SkillComp,
            Skill: i
        }
    }
    fJv(t)
    {
        var i = this.Entity.GetComponent(229);
        this.hJv = i?.ListenForTagAddOrRemove(-1388400236, (i, e) =>
        {
            e && this.EndSelf(t)
        })
    }
    cJv()
    {
        this.hJv?.EndTask();
        this.hJv = void 0
    }
    static _Jv()
    {
        var i = new UE.SSkillBehaviorAction;
        return i.LocationType = 0;
        i.LocationForwardType = 0;
        i.LocationOffset = new UE.Vector(BACK_STEP_OFFSET, 0, 0), i
    }
}
exports.CodeSkill_Feixue_Jvhejiashi = CodeSkill_Feixue_Jvhejiashi;
//# sourceMappingURL=CodeSkill_Feixue_Jvhejiashi.js.map
