"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackHelper = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    MapController_1 = require("../Map/Controller/MapController"),
    TaskMarkItem_1 = require("../Map/Marks/MarkItem/TaskMarkItem"),
    QuestController_1 = require("../QuestNew/Controller/QuestController");
class TrackHelper {
    static SetMarkItemTrack(r, a) {
        if (r instanceof TaskMarkItem_1.TaskMarkItem)
            if (0 !== r.NodeId) {
                var l = r.TreeConfigId;
                ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(l) ? a?.() : QuestController_1.QuestNewController.RequestTrackQuest(r.TreeConfigId, !0, 1, 0, a)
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