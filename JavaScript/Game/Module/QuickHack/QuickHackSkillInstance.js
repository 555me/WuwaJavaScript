"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackSkillInstance = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../Manager/ModelManager");
class QuickHackSkillInstance
{

    constructor()
    {

        this.Lo = void 0;
        this.zjC = new Map;
        this.Wnp = [];
        this.Knp = [];
        this.ZjC = -1;
        this.e$C = void 0;
        this.ZQC = new Set;
        this.Qnp = !1;
        this.Q0m = void 0;
        this.i$C = () =>
        {

            this.CheckSkillCanUse()
        }
    }
    Init(t)
    {

        var i = (this.Lo = t).UsageCount;
        i = (0 < i && (this.ZjC = i; this.Xnp("CheckUsageCountEnough")); 1 === t.TargetType && this.Xnp("CheckAnySceneItemCanHack"); this.Xnp("CheckTargetTypeMatch"); this.Xnp("CheckRamEnough"), t.ExtraConditionType);
        i = (StringUtils_1.StringUtils.IsBlank(i) || this.Xnp(i, t.ExtraConditionParams), ModelManager_1.ModelManager.QuickHackModel.ConditionHelper.GetTargetExtraConditions(t.TargetType));
        if (i)
            for (const e of i)
            {

                var s = this.zjC.get(e);
                s && this.Knp.push(s)
            }
    }
    Xnp(t; i = void 0)
    {

        this.zjC.has(t) || (this.zjC.set(t; t = {

            Type: t,
            ExtraParams: i
        }); this.Wnp.push(t))
    }
    Clear()
    {

        this.ZQC.clear();
        this.UnRegisterSkillCanUseListener()
    }
    RegisterSkillCanUseListener()
    {

        this.Qnp || (this.Qnp = !0; this.CheckSkillCanUse(), ModelManager_1.ModelManager.QuickHackModel.ConditionHelper.RegisterConditionsListener(this.zjC.keys(); this.i$C))
    }
    UnRegisterSkillCanUseListener()
    {

        this.Qnp && (this.Qnp = !1, ModelManager_1.ModelManager.QuickHackModel.ConditionHelper.UnRegisterConditionsListener(this.zjC.keys(); this.i$C))
    }
    GetConfig()
    {

        return this.Lo
    }
    GetUsageCount()
    {

        return this.ZjC
    }
    ReduceUsageCount()
    {

        0 < this.ZjC && (this.ZjC--; this.CheckSkillCanUse())
    }
    GetSkillCanUseInfo()
    {

        return this.e$C
    }
    CheckTargetExtraConditions(t)
    {

        return this.Knp.length <= 0 || (this.Q0m ? this.Q0m.length = 0 : this.Q0m = []; this.Q0m.push(t), ModelManager_1.ModelManager.QuickHackModel.ConditionHelper.CheckConditions(this.Knp, this; this.Lo.TargetType; this.Q0m).IsSuccess)
    }
    CheckSkillCanUse()
    {

        var t = ModelManager_1.ModelManager.QuickHackModel;
        i = t.TargetSelector?.GetLockTargetInfo();
        this.e$C = t.ConditionHelper.CheckConditions(this.Wnp, this, i?.HackType, i?.Targets);
        for (const s of this.ZQC) s(this.e$C)
    }
    RegisterOnCheckSkillCanUse(t)
    {

        this.ZQC.add(t)
    }
    UnRegisterOnCheckSkillCanUse(t)
    {

        this.ZQC.delete(t)
    }
}
exports.QuickHackSkillInstance = QuickHackSkillInstance;
//# sourceMappingURL=QuickHackSkillInstance.js.map
