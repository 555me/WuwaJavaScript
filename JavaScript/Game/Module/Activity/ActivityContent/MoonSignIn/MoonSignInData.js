"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MoonSignInData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
MAX_MOON_COUNT = 10;
class MoonSignInData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.HaveSelectMoonPhaseSelectList = [];
        this.MoonGrandReward = !1;
        this.Yid = 0;
        this.SelectMoonPhaseList = [];
        this.UseItemId = 0;
        this.CurrentMoonId = 0
    }
    PhraseEx(t)
    {

        this.HaveSelectMoonPhaseSelectList = t.oid?.hid ?? [];
        this.MoonGrandReward = t.oid?.lid ?? !1;
        this.SelectMoonPhaseList = [];
        for (const e of this.HaveSelectMoonPhaseSelectList) this.SelectMoonPhaseList.push(e.nid);
        this.Yid = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonList()?.length ?? 0;
        this.UseItemId = ConfigManager_1.ConfigManager.MoonSignInConfig.GetMoonSignReward(this.Id)?.ItemId ?? 0;
        this.CurrentMoonId = t.oid?.Znd ?? 0
    }
    GetMoonPhaseProgress()
    {

        return this.HaveSelectMoonPhaseSelectList.length + "/" + this.Yid
    }
    GetExDataRedPointShowState()
    {

        return this.GetAnyRedDot()
    }
    GetAnyRedDot()
    {

        return 0 < this.GetCurrentItemCount() || this.GetCanGetMoonGrandReward()
    }
    GetCurrentItemCount()
    {

        return this.UseItemId ? ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.UseItemId) : 0
    }
    CheckPhaseLock(t)
    {

        for (const e of this.HaveSelectMoonPhaseSelectList)
            if (e.nid === t) return !1;
        return !0
    }
    GetCanGetMoonGrandReward()
    {

        var t;
        return !this.MoonGrandReward && !(!(t = ConfigManager_1.ConfigManager.MoonSignInConfig.GetMoonSignReward(this.Id)) || this.HaveSelectMoonPhaseSelectList.length < t?.NeedMoonNum)
    }
    GetMoonNormalRewardData()
    {

        var e = [];
        for (let t = 1; t <= MAX_MOON_COUNT; t++) e.push(t);
        return e
    }
    GetMoonPhaseSelect(t)
    {

        for (const e of this.HaveSelectMoonPhaseSelectList)
            if (e.nid === t) return e
    }
    GetExDataFinishShowState()
    {

        return this.HaveSelectMoonPhaseSelectList.length >= MAX_MOON_COUNT && this.MoonGrandReward
    }
}
exports.MoonSignInData = MoonSignInData;
//# sourceMappingURL=MoonSignInData.js.map
