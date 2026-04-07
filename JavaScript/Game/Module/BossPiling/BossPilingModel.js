"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
class BossPilingModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ActivityData = void 0, this.InstLevelInfo = new Map, this.InstKeyBuffList = [], this.InstBuffAcquireCount = 0
    }
    GetActivityData() {
        return this.ActivityData || (this.ActivityData = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.GetActivityData()), this.ActivityData
    }
    GetBuffList(e, r) {
        var t = new Map;
        if (r) {
            var o, i, s = [],
                a = [];
            for ([o, i] of this.GetActivityData().GetDungeonBuff()) {
                var n = ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(o).Quality,
                    f = {
                        BuffId: o,
                        Count: i
                    };
                (n < 5 ? a : s).push(f)
            }
            0 < s.length && t.set(5, s), 0 < a.length && t.set(4, a)
        } else {
            r = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(e);
            if (0 < r.RareBuffGroup.length) {
                var l = [];
                for (const g of r.RareBuffGroup) {
                    var d = {
                        BuffId: g,
                        Count: 1
                    };
                    l.push(d)
                }
                t.set(5, l)
            }
            if (0 < r.BuffGroup.length) {
                var M = [];
                for (const v of r.BuffGroup) {
                    var u = {
                        BuffId: v,
                        Count: 1
                    };
                    M.push(u)
                }
                t.set(4, M)
            }
        }
        return t
    }
    CheckIsBossPiling() {
        return 55 === (ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType ?? -1)
    }
    GetLevelIdAndHalfByInstId(e) {
        if (0 === this.InstLevelInfo.size)
            for (const t of this.ActivityData.GetAllLevelInfo()) {
                var r = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(t.Id);
                for (let e = 0; e < r.InstIds.length; e++) this.InstLevelInfo.set(r.InstIds[e], [t.Id, 0 === e])
            }
        return this.InstLevelInfo.get(e)
    }
}
exports.BossPilingModel = BossPilingModel;
//# sourceMappingURL=BossPilingModel.js.map