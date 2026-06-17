"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
TrapDefenseBdBuffData_1 = require("./TrapDefenseBdBuffData");
class TrapDefenseBdData
{

    constructor(t)
    {

        this.Id = 0;
        this.Config = void 0;
        this.SumProgress = 1;
        this.BdBuffDataList = [];
        this.BdBuffDataMap = new Map;
        this.PreAddedBdBuffData = void 0;
        this.IsUnlock = !1;
        this.Id = t
    }
    static Create(t)
    {

        var e = new TrapDefenseBdData(t.Id);
        return e.Config = t, e.AU(), e
    }
    AU()
    {

        for (const e of ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdGroupListByBdId(this.Id))
        {

            var t = TrapDefenseBdBuffData_1.TrapDefenseBdBuffData.Create(e);
            this.BdBuffDataList.push(t);
            this.BdBuffDataMap.set(e.Id, t)
        }
        this.SumProgress = this.Config.GoldBuffCount
    }
    IsActive()
    {

        return this.BdBuffDataList.some(t => t.IsActive)
    }
    SetUnlock(t)
    {

        this.IsUnlock = t
    }
    IsUnlockInTheUi()
    {

        return !!ModelManager_1.ModelManager.TrapDefenseModel?.ViewModelBdSum.IsInstance || this.IsUnlock
    }
    GetGoldQualityBuffDataList()
    {

        return this.GetQualityBuffDataList(5)
    }
    GetQualityBuffDataList(e)
    {

        return this.BdBuffDataList.filter(t => t.Config.Quality === e)
    }
    GetCurrentActiveProgressNum()
    {

        return this.BdBuffDataList.reduce((t, e) => t + e.GetActiveBdProgressNum(), 0)
    }
    GetBdProgressInfoList()
    {

        var e = [];
        r = this.GetCurrentActiveProgressNum(), [s, i] = this.GetBdProgressArrowPos(r);
        for (let t = 0; t < this.SumProgress; t++) e.push(
        {

            BdData: this,
            IsActive: t < r,
            IsShowQualityArrow: t + 1 === s,
            QualityArrowRes: i
        });
        return e
    }
    GetBdProgressArrowPos(t)
    {

        return this.Config.PurpleBuffCount > t ? [this.Config.PurpleBuffCount, "SP_ArrowPurple"] : [this.Config.GoldBuffCount, "SP_ArrowGold"]
    }
    GetCurActiveQualityPool()
    {

        var t = this.GetCurrentActiveProgressNum();
        return this.Config.PurpleBuffCount > t ? 3 : this.Config.GoldBuffCount > t ? 4 : 5
    }
    SetPreAddedBuff(t)
    {

        this.PreAddedBdBuffData = t
    }
    PreAddedBuffIsActiveNewQuality(t)
    {

        return this.IsZeroBdType() ? [!1, 4] : (t = t ?? (this.PreAddedBdBuffData ? 1 : 0), (t = this.GetCurrentActiveProgressNum() + t) === this.Config.PurpleBuffCount ? [!0, 4] : t === this.Config.GoldBuffCount ? [!0, 5] : t < this.Config.PurpleBuffCount ? [!1, 3] : t < this.Config.GoldBuffCount ? [!1, 4] : [!1, 5])
    }
    GetSumProgressForStageMode(t = 0)
    {

        return this.GetCurrentActiveProgressNum() + t >= this.Config.PurpleBuffCount ? this.Config.GoldBuffCount : this.Config.PurpleBuffCount
    }
    IsZeroBdType()
    {

        return 0 === this.Config.Id
    }
    GetShowActorLabelStr()
    {

        var t = this.Id;
        e = this.Config.PurpleBuffCount;
        return `BdDesc_${

t
}_Gold-${

this.Config.GoldBuffCount
}_Purple-${

e
}_BuffLen-${

this.BdBuffDataList.length
}_Active-${

this.IsActive()
}_Unlock-${

this.IsUnlock
}
}`
    }
    GetBdBuffShowListForSumView()
    {

        if (ModelManager_1.ModelManager.TrapDefenseModel?.ViewModelBdSum.IsInstance)
        {

            const t = this.BdBuffDataList.filter(t => t.IsActive);
            return t.sort(this.SortBdBuffQuality.bind(this)), t
        }
        const t = this.BdBuffDataList;
        return t.sort(this.SortBdBuffQuality.bind(this)), t
    }
    SortBdBuffQuality(t, e)
    {

        var r = t.Config.Quality;
        s = e.Config.Quality;
        return r !== s ? s - r : e.Id - t.Id
    }
}
exports.TrapDefenseBdData = TrapDefenseBdData;
//# sourceMappingURL=TrapDefenseBdData.js.map
