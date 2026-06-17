"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ArtemisActivityData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
class ArtemisActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.EIf = 0;
        this.IIf = 0;
        this.TIf = 0
    }
    get GetCacheActivityId()
    {

        return this.EIf
    }
    get GetUnlockIndex()
    {

        return this.IIf
    }
    get GetRewardedIndex()
    {

        return this.TIf
    }
    PhraseEx(t)
    {

        t && (t = t.zEm) && (this.SetCacheActivityId(t.w6n); this.SetUnlockIndex(t.CIf); this.SetRewardedIndex(t.pIf))
    }
    SetCacheActivityId(t)
    {

        this.EIf = t
    }
    SetUnlockIndex(t)
    {

        this.IIf = t
    }
    SetRewardedIndex(t)
    {

        this.TIf = t
    }
    GetArtemisStatus(t)
    {

        t += 1;
        if (t <= this.IIf)
        {

            if (t <= this.TIf) return 2;
            if (t === this.TIf + 1) return 1
        }
        return 0
    }
    GetArtemisRewardedIndex()
    {

        return Math.max(this.TIf - 1, 0)
    }
    GetArtemisUnlockIndex()
    {

        return Math.max(this.IIf - 1, 0)
    }
    GetArtemisDefaultOpenIndex()
    {

        let t = 0;
        return t = this.IIf > this.TIf ? this.TIf + 1 : this.IIf, Math.max(t - 1, 0)
    }
    GetCanReceive()
    {

        return this.IIf > this.TIf
    }
    GetExDataRedPointShowState()
    {

        return this.GetCanReceive()
    }
    GetExDataFinishShowState()
    {

        var t;
        return this.IIf === this.TIf && (t = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisGroupByActivityId(this.EIf); this.IIf === t?.length)
    }
}
exports.ArtemisActivityData = ArtemisActivityData;
//# sourceMappingURL=ArtemisActivityData.js.map
