"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.specialDungeonRules = exports.DefaultTrackingRule = exports.TrackingDisplayRuleBase = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil");
class TrackingDisplayRuleBase {}
class DefaultTrackingRule extends(exports.TrackingDisplayRuleBase = TrackingDisplayRuleBase) {
    constructor() {
        super(...arguments), this.Id = "default"
    }
    get Enabled() {
        return !0
    }
    get Priority() {
        return 0
    }
    CustomTypeCheck(e, r) {
        let o = void 0;
        switch (e.DataSource) {
            case 0:
                var t = e.Id,
                    t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t);
                if (!t || t.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeInvalid) return;
                o = t.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || 1 === r ? 1 : 0;
                break;
            case 1:
                o = 1
        }
        return o
    }
    SortShowData(e) {
        e.sort((e, r) => e.DataSource !== r.DataSource ? e.DataSource - r.DataSource : e.ShowPriority - r.ShowPriority)
    }
}
exports.DefaultTrackingRule = DefaultTrackingRule;
class HonamiStoryTrackingRule extends TrackingDisplayRuleBase {
    constructor() {
        super(...arguments), this.Id = "honamiStory"
    }
    get Enabled() {
        return HonamiStoryUtil_1.HonamiStoryUtil.CheckHonamiQuestOpen()
    }
    get Priority() {
        return 1
    }
    CustomTypeCheck(e, r) {
        if (0 === e.DataSource) {
            var o = e.Id,
                o = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o),
                e = e.TreeConfigId;
            if (o && o.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeInvalid && o.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest) return o = ModelManager_1.ModelManager.HonamiStoryModel.CurAreaId, (ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryAreaConfig(o)?.MainBTId ?? 0) === e ? 1 : 2
        }
    }
    SortShowData(e) {
        const o = (ModelManager_1.ModelManager.HonamiStoryModel.CurTrackTaskData?.GetLevelPlayInfo())?.TreeConfigId;
        e.sort((e, r) => e.DataSource !== r.DataSource ? e.DataSource - r.DataSource : 0 === e.DataSource && e.TreeConfigId === o || 0 === r.DataSource && r.TreeConfigId === o ? 1 : e.ShowPriority - r.ShowPriority)
    }
}
exports.specialDungeonRules = [new HonamiStoryTrackingRule];
//# sourceMappingURL=MissionViewRuleConfig.js.map