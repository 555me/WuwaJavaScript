"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchSubDungeonData = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
class FloroRanchSubDungeonData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.P4e = !1;
        this.jqc = !1;
        this.FOu = !1;
        this.Ghi = 0;
        this.Qmu = 0;
        this.Snu = !1;
        this.Enu = 0;
        this.Inu = 0;
        this.Mjc = !0;
        this.Lo = t
    }
    UpdateUnLockState(t)
    {

        this.P4e = t
    }
    get IsUnLock()
    {

        return this.P4e
    }
    UpdateHistoryData(t)
    {

        this.Snu = !0;
        this.Enu = t.yru;
        this.Inu = Number(MathUtils_1.MathUtils.LongToBigInt(t.Sru))
    }
    set IsFinished(t)
    {

        this.jqc = t
    }
    get IsFinished()
    {

        return this.jqc
    }
    SetInstanceId(t)
    {

        this.Ghi = t
    }
    get InstanceId()
    {

        return this.Ghi
    }
    set IsInstanceUnlock(t)
    {

        this.FOu = t
    }
    get IsInstanceUnlock()
    {

        return this.FOu
    }
    set ConditionId(t)
    {

        this.Qmu = t
    }
    get ConditionId()
    {

        return this.Qmu
    }
    GetMaxStage()
    {

        return this.Lo.Stage
    }
    get Difficulty()
    {

        return this.Lo.Difficulty
    }
    GetStageDay()
    {

        return this.Lo.StageDays[0]
    }
    get FirstReward()
    {

        return this.Lo.FirstTechReward
    }
    get AgainReward()
    {

        let t = 0;
        for (const e of this.Lo.TechReward) t += e;
        return t
    }
    get TagId()
    {

        return this.Lo.Tag
    }
    get RaceList()
    {

        return this.Lo.Race
    }
    get Id()
    {

        return this.Lo.Id
    }
    get IsEndlessMode()
    {

        return this.Lo.EndlessMode
    }
    set HasRedDot(t)
    {

        this.Mjc = t
    }
    get HasRedDot()
    {

        return !(!this.IsUnLock || !this.FOu) && this.Mjc
    }
    get SelectedRaceIds()
    {

        var t = this.RaceList;
        e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSelectedRaceIds);
        if (e)
        {

            const s = e.get(this.Id);
            return s && t.length === s.length ? t.filter(t => 0 !== t).every(t => s.includes(t)) ? s : t : t
        }
        return t
    }
    get HasHistory()
    {

        return this.Snu
    }
    get MaxDays()
    {

        return this.Enu
    }
    get MaxCoin()
    {

        return this.Inu
    }
    get EnvironmentTextList()
    {

        return this.Lo.EnvironmentText
    }
    get RecommendCardsList()
    {

        return this.Lo.RecommendCards
    }
    get RecommendToysList()
    {

        return this.Lo.RecommendToys
    }
}
exports.FloroRanchSubDungeonData = FloroRanchSubDungeonData;
//# sourceMappingURL=FloroRanchSubDungeonData.js.map
