"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.specialDungeonRules = exports.SpringManorTrackingRule = exports.DefaultTrackingRule = exports
    .TrackingDisplayRuleBase = void 0;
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
    CustomTypeCheck(r, e) {
        let o = void 0;
        switch (r.DataSource) {
            case 0:
                var a = r.Id,
                    a = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(a);
                if (!a || a.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeInvalid) return;
                o = a.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && !a.GetBlackBoard()
                    .IsTrackBoundToParent || 1 === e ? 1 : 0;
                break;
            case 1:
                o = 1
        }
        return o
    }
    SortShowData(r) {
        r.sort((r, e) => r.DataSource !== e.DataSource ? r.DataSource - e.DataSource : r.ShowPriority - e
            .ShowPriority)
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
    CustomTypeCheck(r, e) {
        if (0 === r.DataSource) {
            var o = r.Id,
                o = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o),
                r = r.TreeConfigId;
            if (o && o.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeInvalid && o.BtType !== Protocol_1.Aki
                .Protocol.hps.Proto_BtTypeQuest) return o = ModelManager_1.ModelManager.HonamiStoryModel.CurAreaId,
                (ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryAreaConfig(o)
                    ?.MainBTId ?? 0) === r ? 1 : 2
        }
    }
    SortShowData(r) {
        const o = (ModelManager_1.ModelManager.HonamiStoryModel.CurTrackTaskData?.GetLevelPlayInfo())
            ?.TreeConfigId;
        r.sort((r, e) => r.DataSource !== e.DataSource ? r.DataSource - e.DataSource : 0 === r.DataSource && r
            .TreeConfigId === o || 0 === e.DataSource && e.TreeConfigId === o ? 1 : r.ShowPriority - e
            .ShowPriority)
    }
}
class SpringManorTrackingRule extends TrackingDisplayRuleBase {
    constructor() {
        super(...arguments), this.Id = "springManor"
    }
    get Enabled() {
        return ModelManager_1.ModelManager.SpringManorModel.CheckInInstance()
    }
    get Priority() {
        return 1
    }
    CustomTypeCheck(r, e) {
        if (0 === r.DataSource) {
            var o = r.Id,
                o = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            if (o && o.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeInvalid) return o.BtType === Protocol_1
                .Aki.Protocol.hps.Proto_BtTypeQuest || o.GetBlackBoard()
                .IsTrackBoundToParent ? ModelManager_1.ModelManager.SpringManorModel.IsSubQuest(r
                .TreeConfigId) ? 1 : 1 === e ? 2 : 0 : 2
        }
    }
    SortShowData(r) {
        r.sort((r, e) => r.DataSource !== e.DataSource ? r.DataSource - e.DataSource : r.ShowPriority - e
            .ShowPriority)
    }
}
exports.SpringManorTrackingRule = SpringManorTrackingRule, exports.specialDungeonRules = [new HonamiStoryTrackingRule,
    new SpringManorTrackingRule
];
//# sourceMappingURL=MissionViewRuleConfig.js.map
