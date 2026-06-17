"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayViewModel = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class DropCatchGameplayViewModel
{

    constructor()
    {

        this.qWg = 0;
        this.IIn = 0;
        this.OWg = new Map;
        this.GWg = [];
        this.J6C = "";
        this.Z6C = 0;
        this.eVC = 0
    }
    GetCurGameplayId()
    {

        return this.qWg
    }
    SetCurGameplayId(t)
    {

        this.qWg = t;
        this.GWg.length = 0;
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(t);
        if (t)
            for (const e of t.RewardIds) this.GWg.push(ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchRewardById(e)?.Score ?? 0)
    }
    AddScore(t)
    {

        this.IIn += t
    }
    GetCurScore()
    {

        return this.IIn
    }
    GetDropItemRecord()
    {

        return this.OWg
    }
    AddDropItemRecord(t)
    {

        var e = this.OWg.get(t) ?? 0;
        this.OWg.set(t, ++e)
    }
    GetScoreLevels()
    {

        return this.GWg
    }
    GetGameplayTimeStamp()
    {

        return this.J6C
    }
    SetGameplayTimeStamp(t)
    {

        this.J6C = t
    }
    AddSkillTimes()
    {

        this.Z6C++
    }
    GetSkillTimes()
    {

        return this.Z6C
    }
    AddAddTime(t)
    {

        this.eVC += t
    }
    GetAddTime()
    {

        return this.eVC
    }
    Reset()
    {

        this.IIn = 0;
        this.OWg.clear();
        this.J6C = "";
        this.Z6C = 0;
        this.eVC = 0
    }
}
exports.DropCatchGameplayViewModel = DropCatchGameplayViewModel;
//# sourceMappingURL=DropCatchGameplayViewModel.js.map
