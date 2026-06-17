"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopData = void 0;
const ConsumptiveActivityById_1 = require("../../../../../Core/Define/ConfigQuery/ConsumptiveActivityById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData"),
    CumulativeShopController_1 = require("./CumulativeShopController");
class CumulativeShopData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.TaskDataMap = new Map, this.TaskTabMap = new Map, this.ShopId = 0, this
            .CurrencyId = 0, this.TotalScore = 0
    }
    PhraseEx(t) {
        this.TaskDataMap.clear(), this.TaskTabMap.clear();
        var i = t.Vm1,
            i = (this.CheckIfInOpenTime() && i ? this.TotalScore = i.Yma : (this.TotalScore = 0,
                    CumulativeShopController_1.CumulativeShopController.ConsumptiveActivityScoreRequest()), i
                ?.cMs ?? []);
        for (const r of i) {
            this.TaskDataMap.set(r.s5n, r);
            var e = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(r.s5n)
                .TaskTab;
            let t = this.TaskTabMap.get(e);
            (t = t || [])
            .push(r.s5n), this.TaskTabMap.set(e, t)
        }
        this.CurrencyId = 0, this.ShopId = 0;
        i = ConsumptiveActivityById_1.configConsumptiveActivityById.GetConfig(t.s5n);
        i && (this.ShopId = i.ShopId, this.CurrencyId = i.ScoreItemId)
    }
    GetAnyTaskRedDot() {
        for (var [, t] of this.TaskDataMap)
            if (0 < t.DS_.jm1) return !0;
        return !1
    }
    GetTaskTabRedDot(t) {
        for (const i of this.TaskTabMap.get(t))
            if (0 < this.TaskDataMap.get(i)
                .DS_.jm1) return !0;
        return !1
    }
    GetExDataRedPointShowState() {
        return this.GetAnyTaskRedDot()
    }
    GetTabTaskList(t) {
        t = this.TaskTabMap.get(t);
        return t?.sort((t, i) => {
            var e = this.TaskDataMap.get(t)
                .DS_,
                r = this.TaskDataMap.get(i)
                .DS_;
            return e.jm1 !== r.jm1 ? (0 < e.jm1 ? -1 : 1) - (0 < r.jm1 ? -1 : 1) : 0 === e.Hm1 && 0 ===
                r.Hm1 ? t - i : (0 === e.Hm1 || e.mLs < e.Hm1 ? -1 : 1) - (0 === r.Hm1 || r.mLs < r
                    .Hm1 ? -1 : 1)
        }), t ?? []
    }
}
exports.CumulativeShopData = CumulativeShopData;
//# sourceMappingURL=CumulativeShopData.js.map
