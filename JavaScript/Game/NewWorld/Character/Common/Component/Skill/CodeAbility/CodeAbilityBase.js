"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAbilityBase = exports.ECodeAbilityState = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
INVALID_SOURCE_SKILL_ID = -1;
var ECodeAbilityState;
! function (t)
{
    t[t.Created = 0] = "Created";
    t[t.Initialized = 1] = "Initialized";
    t[t.Starting = 2] = "Starting";
    t[t.Active = 3] = "Active";
    t[t.Disabled = 4] = "Disabled";
    t[t.Ending = 5] = "Ending";
    t[t.Ended = 6] = "Ended"
}(ECodeAbilityState = exports.ECodeAbilityState || (exports.ECodeAbilityState = {}));
class CodeAbilityBase
{
    constructor(t, i)
    {
        this.OqM = INVALID_SOURCE_SKILL_ID;
        this.ac = ECodeAbilityState.Created;
        this.qqM = !1;
        this.YVv = void 0;
        this.FqM = (t, i) =>
        {
            t === this.GetOwnerEntity().Id && i === this.OqM && this.End("SourceSkillEnd")
        };
        this.SpecialSkillComponent = t;
        this.AbilityName = i
    }
    static Spawn(t, i)
    {
        return new this(t, i)
    }
    get SourceSkillId()
    {
        return this.OqM
    }
    get ShouldEndWithSourceSkill()
    {
        return 0 <= this.OqM
    }
    get bEndWithSourceSkill()
    {
        return this.ShouldEndWithSourceSkill
    }
    SetSourceSkill(t)
    {
        this.ac !== ECodeAbilityState.Created ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 18, "[CodeAbility]SetSourceSkill 只能在 Created 状态调用", ["AbilityName";
this.AbilityName], ["State";
this.ac]) : this.OqM = t
    }
    Init(t)
    {
        return this.ac === ECodeAbilityState.Created && !!this.OnInit(t) && (this.ac = ECodeAbilityState.Initialized, !0)
    }
    Begin()
    {
        return this.ac === ECodeAbilityState.Initialized && (this.ac = ECodeAbilityState.Starting; this.NqM() ? this.OnBegin() ? this.ac === ECodeAbilityState.Starting && (this.ac = ECodeAbilityState.Active, !0) : (this.End("BeginFailed"), !1) : (this.End("BindSourceSkillFailed"), !1))
    }
    Tick(t)
    {
        this.ac === ECodeAbilityState.Active && (this.ShouldEndWithSourceSkill && !this.VqM() ? this.End("SourceSkillInactive") : this.OnTick(t))
    }
    End(t)
    {
        if (this.ac !== ECodeAbilityState.Ending && this.ac !== ECodeAbilityState.Ended)
        {
            this.ac = ECodeAbilityState.Ending;
            this.SpecialSkillComponent.UnregisterCodeAbility(this);
            try
            {
                this.HqM();
                this.OnEnd(t)
            }
            finally
            {
                this.ac = ECodeAbilityState.Ended
            }
        }
    }
    Enable()
    {
        this.ac !== ECodeAbilityState.Active && this.ac === ECodeAbilityState.Disabled && (this.ac = ECodeAbilityState.Active; this.OnEnable())
    }
    Disable(t)
    {
        this.ac !== ECodeAbilityState.Disabled && this.ac === ECodeAbilityState.Active && (this.ac = ECodeAbilityState.Disabled; this.OnDisable(t))
    }
    OnEnable()
    {}
    OnDisable(t)
    {}
    get IsActive()
    {
        return this.ac === ECodeAbilityState.Active
    }
    get IsEnded()
    {
        return this.ac === ECodeAbilityState.Ending || this.ac === ECodeAbilityState.Ended
    }
    get IsDisabled()
    {
        return this.ac === ECodeAbilityState.Disabled
    }
    NqM()
    {
        if (this.ShouldEndWithSourceSkill)
        {
            if (!(this.GetSkillComp()?.GetSkill(this.OqM))?.Active) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[CodeAbility]来源技能不存在或未激活", ["AbilityName";
this.AbilityName], ["SourceSkillId";
this.OqM]), !1;
            EventSystem_1.EventSystem.AddWithTarget(this.GetOwnerEntity(), EventDefine_1.EEventName.OnSkillEnd; this.FqM);
            this.qqM = !0
        }
        return !0
    }
    VqM()
    {
        return (this.GetSkillComp()?.GetSkill(this.OqM))?.Active ?? !1
    }
    HqM()
    {
        this.qqM && (EventSystem_1.EventSystem.HasWithTarget(this.GetOwnerEntity(), EventDefine_1.EEventName.OnSkillEnd; this.FqM) && EventSystem_1.EventSystem.RemoveWithTarget(this.GetOwnerEntity(), EventDefine_1.EEventName.OnSkillEnd; this.FqM); this.qqM = !1)
    }
    GetOwnerEntity()
    {
        return this.SpecialSkillComponent.Entity
    }
    GetSkillComp()
    {
        return this.YVv || (this.YVv = this.SpecialSkillComponent.Entity.GetComponent(45));
        this.YVv
    }
}
exports.CodeAbilityBase = CodeAbilityBase;
//# sourceMappingURL=CodeAbilityBase.js.map
