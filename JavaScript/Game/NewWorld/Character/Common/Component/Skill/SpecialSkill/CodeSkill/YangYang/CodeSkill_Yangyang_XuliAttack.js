"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Yangyang_XuliAttack = void 0;
const TimerSystem_1 = require("../../../../../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../../../Core/Utils/MathUtils");
GravityUtils_1 = require("../../../../../../../../Utils/GravityUtils");
CodeSkillBase_1 = require("../CodeSkillBase");
CHARGE_MONTAGE_INDEX = 0;
PRE_DELAY_MS = 270;
SCALE_RESET_DELAY_MS = 430;
BEHIND_ANGLE_DEG = 170;
FAR_DISTANCE = 270;
LERP_STEP = .1;
ROOT_MOTION_SCALE_MAX = 1;
ROOT_MOTION_SCALE_MIN = 0;
class CodeSkill_Yangyang_XuliAttack extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.bTu = ROOT_MOTION_SCALE_MAX;
        this._Zv = !1;
        this.uZv = !1;
        this.cZv = void 0;
        this.dZv = void 0;
        this.mZv = Vector_1.Vector.Create()
    }
    OnBegin(t)
    {
        this.bTu = ROOT_MOTION_SCALE_MAX;
        this._Zv = !1;
        this.uZv = !1;
        this.zJv();
        this.SkillComp.PlaySkillMontage(CHARGE_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(t)
        }) ? this.SkillComp.SkillTarget?.Valid && (this.cZv = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.cZv = void 0;
            this.gZv()
        }, PRE_DELAY_MS)) : this.EndSelf(t)
    }
    OnTick(t, i)
    {
        var s, _, e;
        this.uZv && !this._Zv && (s = this.Entity.GetComponent(3); _ = this.SkillComp.SkillTarget?.Entity?.GetComponent(1), s) && _ && (e = Vector_1.Vector.Dist(s.ActorLocationProxy, _.ActorLocationProxy); this.mZv.DeepCopy(_.ActorLocationProxy); this.mZv.SubtractionEqual(s.ActorLocationProxy); this.mZv.Normalize(), GravityUtils_1.GravityUtils.GetAngleOffsetInGravityAbsForActor(s, s.ActorForwardProxy; this.mZv) > BEHIND_ANGLE_DEG) && e > FAR_DISTANCE && (this.bTu = MathUtils_1.MathUtils.Clamp(this.bTu - LERP_STEP, ROOT_MOTION_SCALE_MIN, ROOT_MOTION_SCALE_MAX); this.fZv(this.bTu))
    }
    OnEnd(t)
    {
        this.fZv(ROOT_MOTION_SCALE_MAX);
        this.zJv()
    }
    gZv()
    {
        this.uZv = !0;
        this.dZv = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.dZv = void 0;
            this.fZv(ROOT_MOTION_SCALE_MAX);
            this._Zv = !0
        }, SCALE_RESET_DELAY_MS)
    }
    fZv(t)
    {
        this.Entity.GetComponent(3)?.Actor.SetAnimRootMotionTranslationScale(t)
    }
    zJv()
    {
        this.cZv && (TimerSystem_1.TimerSystem.Remove(this.cZv); this.cZv = void 0);
        this.dZv && (TimerSystem_1.TimerSystem.Remove(this.dZv); this.dZv = void 0)
    }
}
exports.CodeSkill_Yangyang_XuliAttack = CodeSkill_Yangyang_XuliAttack;
//# sourceMappingURL=CodeSkill_Yangyang_XuliAttack.js.map
