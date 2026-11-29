"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_Jvhejiashi_Air = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
ControllerHolder_1 = require("../../../../../../../../Manager/ControllerHolder");
SkillBehaviorAction_1 = require("../../../SkillBehavior/SkillBehaviorAction");
CodeSkillBase_1 = require("../CodeSkillBase");
STANCE_MONTAGE_INDEX = 0;
MAX_TARGET_DISTANCE = 1500;
FORWARD_INPUT_THRESHOLD = .75;
BACK_STEP_OFFSET = -500;
AIR_JVHE_BUFF_ID = 1101004005;
JVHE_STAGE_BLACKBOARD_KEY = "居合段数";
class CodeSkill_Feixue_Jvhejiashi_Air extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.hJv = void 0;
        this.Hzv = !1;
        this.uzv = !1;
        this.yJv = !1;
        this.SJv = !1;
        this.iun = Vector_1.Vector.Create();
        this.lJv = CodeSkill_Feixue_Jvhejiashi_Air._Jv();
        this.uJv = new UE.SSkillBehaviorAction;
        this.$zv = () =>
        {
            this.Hzv = !0;
            this.Wzv()
        }
    }
    OnBegin(i)
    {
        this.cJv();
        this.Wzv();
        this.Hzv = !1;
        this.uzv = !1;
        this.yJv = !1;
        this.Entity.GetComponent(234)?.RemoveBuff(AIR_JVHE_BUFF_ID, 1, "CodeSkill_Feixue_Jvhejiashi_Air.RemoveBuffById"), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY, 0);
        this.dJv() && this.mJv(i);
        this.gJv(i)
    }
    OnTick(i, t)
    {
        var e;
        this.yJv && this.Hzv && !this.uzv && (e = this.Entity.GetComponent(229)) && !e.HasAllTag([40422668, -1867662364]) && (this.uzv = !0, e.HasAnyTag([-1898186757])) && this.EndSelf(t)
    }
    OnEnd(i)
    {
        this.yJv = !1;
        this.cJv();
        this.Wzv()
    }
    gJv(i)
    {
        this.yJv = !0;
        this.SkillComp.PlaySkillMontage(STANCE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(i)
        }, () =>
        {
            this.EndSelf(i)
        }) ? (this.fJv(i); this.Kzv()) : this.EndSelf(i)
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
        t = this.SkillComp.SkillTarget?.Entity?.GetComponent(1);
        return i && t ? Vector_1.Vector.Dist(i.ActorLocationProxy, t.ActorLocationProxy) : Number.MAX_VALUE
    }
    mJv(i)
    {
        var t;
        e = this.Entity.GetComponent(3);
        e && (i = this.vJv(i); t = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.lJv, i); e.SetActorLocation(t, "CodeSkill_Feixue_Jvhejiashi_Air.LocationAction", !1); t = SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this.uJv, i); e.SetActorRotation(t, "CodeSkill_Feixue_Jvhejiashi_Air.RotationAction", !1))
    }
    vJv(i)
    {
        return {
            Entity: this.Entity,
            SkillComponent: this.SkillComp,
            Skill: i
        }
    }
    fJv(e)
    {
        var i = this.Entity.GetComponent(229);
        this.hJv = i?.ListenForTagAddOrRemove(-1388400236, (i, t) =>
        {
            t && this.EndSelf(e)
        })
    }
    cJv()
    {
        this.hJv?.EndTask();
        this.hJv = void 0
    }
    Kzv()
    {
        var i = this.Entity.GetComponent(19);
        i && !this.SJv && (i.AddGameplayEventListener(1386273071; this.$zv); this.SJv = !0)
    }
    Wzv()
    {
        this.SJv && (this.SJv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.$zv))
    }
    static _Jv()
    {
        var i = new UE.SSkillBehaviorAction;
        return i.LocationType = 0;
        i.LocationForwardType = 0;
        i.LocationOffset = new UE.Vector(BACK_STEP_OFFSET, 0, 0), i
    }
}
exports.CodeSkill_Feixue_Jvhejiashi_Air = CodeSkill_Feixue_Jvhejiashi_Air;
//# sourceMappingURL=CodeSkill_Feixue_Jvhejiashi_Air.js.map
