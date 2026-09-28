"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillKatixiya = void 0;
const TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
SpecialSkillMorphBase_1 = require("./SpecialSkillMorphBase");
UPDATE_MATERIAL_DELAY = 500;
class SpecialSkillKatixiya extends SpecialSkillMorphBase_1.SpecialSkillMorphBase
{
    constructor()
    {
        super(...arguments);
        this.yqu = void 0;
        this.wqu = void 0;
        this.OnCharacterMorphTypeChanged = (e, t, i) =>
        {
            0 === t && this.ActorComp?.IsRoleAndCtrlByMe && (this.jm(); this.wqu = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.yqu?.RefreshStarScarMaterial();
                this.wqu = void 0
            }, UPDATE_MATERIAL_DELAY));
            this.RefreshNoUpdateMeshes(t)
        };
        this.G5u = (e, t, i) =>
        {
            this.ActorComp?.IsRoleAndCtrlByMe && (this.F5u(), 1 !== this.ActorComp.Actor.DitherEffectController?.CurrentDitherValue) && this.ActorComp.Actor.CharRenderingComponent?.SetDitherEffect(1, 1)
        }
    }
    get MorphBuffsConfigKey()
    {
        return "KatixiyaMorphBuffs"
    }
    get MorphCueIdConfigKey()
    {
        return "KatixiyaMorphCues"
    }
    get ResetMorphSkillsConfigKey()
    {
        return "KatixiyaResetMorphSkills"
    }
    get NotResetMorphSkillsConfigKey()
    {
        return "KatixiyaNotResetMorphSkills"
    }
    get ChangeRoleResetMorphTagsConfigKey()
    {
        return "KatixiyaChangeRoleResetMorphTags"
    }
    GetSubMeshConfigKey(e)
    {
        switch (e)
        {
            case 0:
                return "KatixiyaMorph0SubMeshList";
            case 1:
                return "KatixiyaMorph1SubMeshList";
            default:
                return ""
        }
    }
    OnStart()
    {
        super.OnStart();
        var e = this.SpecialSkillComponent.Entity;
        this.yqu = e.GetComponent(104), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeCharacterMorphTypeChanged; this.G5u)
    }
    OnEnd()
    {
        super.OnEnd();
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeCharacterMorphTypeChanged; this.G5u);
        this.jm()
    }
    jm()
    {
        this.wqu && (TimerSystem_1.TimerSystem.Remove(this.wqu); this.wqu = void 0)
    }
    F5u()
    {
        var e = this.SkillComp?.CurrentSkill;
        if (e)
        {
            e = e.GetLoadedMontages();
            if (e)
            {
                var t = this.AnimComp?.MainAnimInstance;
                if (t)
                    for (const i of e)
                        if (t.Montage_IsPlaying(i))
                        {
                            this.SkillComp?.StopGroup1Skill("形态变化时存在正在播放的技能动画");
                            break
                        }
            }
        }
    }
}
exports.SpecialSkillKatixiya = SpecialSkillKatixiya;
//# sourceMappingURL=SpecialSkillKatixiya.js.map
