"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopProgressSubConditionData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    WorldMapController_1 = require("../../../../WorldMap/WorldMapController"),
    CoopDefines_1 = require("../CoopDefines"),
    CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopProgressSubConditionData extends CoopSubConditionDataBase_1.CoopSubConditionDataBase {
    constructor(o, e) {
        super(o, e), this.jHt = !1, this.OnJumpClick = () => {
            var o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(this.Id);
            o?.ItemId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(CoopDefines_1.FUJI_ACCESSID, o
                .ItemId), o?.Condition2MapId && o?.Condition2MarkId && (o = {
                MarkType: (o = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(o
                        ?.Condition2MarkId))
                    .ObjectType,
                MarkId: o.MarkId,
                OpenFogId: 0
            }, WorldMapController_1.WorldMapController.OpenView(2, !1, o))
        };
        e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(o);
        e && (this.Title = e.TaskTitle2 ?? "")
    }
    IsShowJumpBtn() {
        var o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(this.Id);
        return !!o && (0 !== o.ItemId || 0 !== o.Condition2MapId)
    }
    IsTaskDone() {
        return 0 === this.Target ? this.jHt : this.Current >= this.Target
    }
    RefreshData(o) {
        this.Current = o.vlu?.lMs ?? 0, this.Target = o.vlu?.j6n ?? 0, this.jHt = o.vlu?.H6n === Protocol_1.Aki
            .Protocol.Bwu.Proto_ConditionTaskFinish
    }
}
exports.CoopProgressSubConditionData = CoopProgressSubConditionData;
//# sourceMappingURL=CoopProgressSubConditionData.js.map
