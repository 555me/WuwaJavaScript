"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CollectSmallItemGrid = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class CollectSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnRefresh(e, l, o) {
        let t = !1;
        var r = ModelManager_1.ModelManager.MingSuModel,
            a = r.GetCurrentDragonPoolId(),
            i = r.CurrentPreviewLevel,
            m = r.GetTargetDragonPoolLevelById(a),
            s = r.GetTargetDragonPoolMaxLevelById(a),
            s = (i === m + 1 || i === m && i === s ? 2 === r.GetTargetDragonPoolActiveById(a) && (t = !0) : i <=
                m && (this.SetReceivedVisible(!0), t = !0), e.ItemInfo),
            r = {
                Type: 4,
                Data: e,
                ItemConfigId: s.Id,
                BottomText: e.Count.toString(),
                IsReceivedVisible: t
            };
        this.Apply(r)
    }
}
exports.CollectSmallItemGrid = CollectSmallItemGrid;
//# sourceMappingURL=CollectSmallItemGrid.js.map
