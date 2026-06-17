"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackHelper = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MapController_1 = require("../Map/Controller/MapController"),
    TaskMarkItem_1 = require("../Map/Marks/MarkItem/TaskMarkItem"),
    QuestController_1 = require("../QuestNew/Controller/QuestController");
class TrackHelper {
    static SetMarkItemTrack(r, a) {
        if (r instanceof TaskMarkItem_1.TaskMarkItem)
            if (0 !== r.NodeId) {
                var e = (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(r?.InstanceDungeonId ?? 0))
                    ?.RelatedQuestId ?? 0,
                    o = r.TreeConfigId,
                    l = ModelManager_1.ModelManager.QuestNewModel;
                (0 !== e ? l.IsTrackingQuest(e) : l.IsTrackingQuest(o)) ? a?.(): QuestController_1
                    .QuestNewController.RequestTrackQuest(0 !== e ? e : r.TreeConfigId, !0, 1, 0, a)
            } else {
                l = ModelManager_1.ModelManager.MapModel.GetCurTrackMark();
                let e = !1;
                (e = !!l && l.MarkId === r.MarkId) ? a?.(): MapController_1.MapController.RequestTrackMapMark({
                    MarkType: 12,
                    MarkId: r.MarkId,
                    Track: !0
                }, (e, r) => {
                    a?.()
                })
            }
        else r.IsTracked ? a?.() : MapController_1.MapController.RequestTrackMapMark({
            MarkType: r.MarkType,
            MarkId: r.MarkId,
            Track: !0
        }, (e, r) => {
            a?.()
        })
    }
}
exports.TrackHelper = TrackHelper;
//# sourceMappingURL=TrackHelper.js.map
