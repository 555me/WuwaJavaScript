"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopData = void 0;
const ConsumptiveActivityById_1 = require("../../../../../Core/Define/ConfigQuery/ConsumptiveActivityById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData");
class CumulativeShopData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.TaskDataMap = new Map, this.TaskTabMap = new Map, this.ShopId = 0, this.CurrencyId = 0, this.TotalScore = 0
    }
    PhraseEx(t) {
        this.TaskDataMap.clear(), this.TaskTabMap.clear(), this.TotalScore = t.Vm1.Yma;
        for (const e of t.Vm1.cMs) {
            this.TaskDataMap.set(e.s5n, e);
            var i = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(e.s5n).TaskTab;
            let t = this.TaskTabMap.get(i);
            (t = t || []).push(e.s5n), this.TaskTabMap.set(i, t)
        }
        this.CurrencyId = 0, this.ShopId = 0;
        t = ConsumptiveActivityById_1.configConsumptiveActivityById.GetConfig(t.s5n);
        t && (this.ShopId = t.ShopId, this.CurrencyId = t.ScoreItemId)
    }
    GetAnyTaskRedDot() {
        for (var [, t] of this.TaskDataMap)
            if (0 < t.DS_.jm1) return !0;
        return !1
    }
    GetTaskTabRedDot(t) {
        for (const i of this.TaskTabMap.get(t))
            if (0 < this.TaskDataMap.get(i).DS_.jm1) return !0;
        return !1
    }
    GetExDataRedPointShowState() {
        return this.GetAnyTaskRedDot()
    }
    GetTabTaskList(t) {
        t = this.TaskTabMap.get(t);
        return t?.sort((t, i) => {
            var e = this.TaskDataMap.get(t).DS_,
                s = this.TaskDataMap.get(i).DS_;
            return e.jm1 !== s.jm1 ? (0 < e.jm1 ? -1 : 1) - (0 < s.jm1 ? -1 : 1) : 0 === e.Hm1 && 0 === s.Hm1 ? t - i : (0 === e.Hm1 || e.mLs < e.Hm1 ? -1 : 1) - (0 === s.Hm1 || s.mLs < s.Hm1 ? -1 : 1)
        }), t ?? []
    }
}
exports.CumulativeShopData = CumulativeShopData;
//# sourceMappingURL=CumulativeShopData.js.map