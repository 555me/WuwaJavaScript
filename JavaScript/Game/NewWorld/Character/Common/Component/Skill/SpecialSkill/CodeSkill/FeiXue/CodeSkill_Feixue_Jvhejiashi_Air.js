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
        this.eJv = void 0;
        this.Bzv = !1;
        this.rzv = !1;
        this.cJv = !1;
        this.dJv = !1;
        this.iun = Vector_1.Vector.Create();
        this.tJv = CodeSkill_Feixue_Jvhejiashi_Air.iJv();
        this.rJv = new UE.SSkillBehaviorAction;
        this.Gzv = () =>
        {
            this.Bzv = !0;
            this.qzv()
        }
    }
    OnBegin(i)
    {
        this.oJv();
        this.qzv();
        this.Bzv = !1;
        this.rzv = !1;
        this.cJv = !1;
        this.Entity.GetComponent(230)?.RemoveBuff(AIR_JVHE_BUFF_ID, 1, "CodeSkill_Feixue_Jvhejiashi_Air.RemoveBuffById"), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(this.Entity.Id, JVHE_STAGE_BLACKBOARD_KEY, 0);
        this.nJv() && this.sJv(i);
        this.aJv(i)
    }
    OnTick(i, t)
    {
        var e;
        this.cJv && this.Bzv && !this.rzv && (e = this.Entity.GetComponent(225)) && !e.HasAllTag([40422668, -1867662364]) && (this.rzv = !0, e.HasAnyTag([-1898186757])) && this.EndSelf(t)
    }
    OnEnd(i)
    {
        this.cJv = !1;
        this.oJv();
        this.qzv()
    }
    aJv(i)
    {
        this.cJv = !0;
        this.SkillComp.PlaySkillMontage(STANCE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(i)
        }, () =>
        {
            this.EndSelf(i)
        }) ? (this.hJv(i); this.Ozv()) : this.EndSelf(i)
    }
    nJv()
    {
        return !(this.lJv() < FORWARD_INPUT_THRESHOLD || !this.SkillComp.SkillTarget?.Valid) && this._Jv() <= MAX_TARGET_DISTANCE
    }
    lJv()
    {
        var i = this.Entity.GetComponent(70);
        return i ? (i.GetMoveVector(this.iun); this.iun.X) : 0
    }
    _Jv()
    {
        var i = this.Entity.GetComponent(3);
        t = this.SkillComp.SkillTarget?.Entity?.GetComponent(1);
        return i && t ? Vector_1.Vector.Dist(i.ActorLocationProxy, t.ActorLocationProxy) : Number.MAX_VALUE
    }
    sJv(i)
    {
        var t;
        e = this.Entity.GetComponent(3);
        e && (i = this.uJv(i); t = SkillBehaviorAction_1.SkillBehaviorAction.CalculateLocation(this.tJv, i); e.SetActorLocation(t, "CodeSkill_Feixue_Jvhejiashi_Air.LocationAction", !1); t = SkillBehaviorAction_1.SkillBehaviorAction.CalculateRotation(this.rJv, i); e.SetActorRotation(t, "CodeSkill_Feixue_Jvhejiashi_Air.RotationAction", !1))
    }
    uJv(i)
    {
        return {
            Entity: this.Entity,
            SkillComponent: this.SkillComp,
            Skill: i
        }
    }
    hJv(e)
    {
        var i = this.Entity.GetComponent(225);
        this.eJv = i?.ListenForTagAddOrRemove(-1388400236, (i, t) =>
        {
            t && this.EndSelf(e)
        })
    }
    oJv()
    {
        this.eJv?.EndTask();
        this.eJv = void 0
    }
    Ozv()
    {
        var i = this.Entity.GetComponent(19);
        i && !this.dJv && (i.AddGameplayEventListener(1386273071; this.Gzv); this.dJv = !0)
    }
    qzv()
    {
        this.dJv && (this.dJv = !1; this.Entity.GetComponent(19)?.RemoveGameplayEventListener(1386273071; this.Gzv))
    }
    static iJv()
    {
        var i = new UE.SSkillBehaviorAction;
        return i.LocationType = 0;
        i.LocationForwardType = 0;
        i.LocationOffset = new UE.Vector(BACK_STEP_OFFSET, 0, 0), i
    }
}
exports.CodeSkill_Feixue_Jvhejiashi_Air = CodeSkill_Feixue_Jvhejiashi_Air;
//# sourceMappingURL=CodeSkill_Feixue_Jvhejiashi_Air.js.map
