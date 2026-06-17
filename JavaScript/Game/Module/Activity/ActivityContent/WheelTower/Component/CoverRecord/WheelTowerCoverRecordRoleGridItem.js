"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerCoverRecordRoleGridItem = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class WheelTowerCoverRecordRoleGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnStart() {
        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(e, o, r) {
        var e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e),
            l = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e),
            e = {
                Type: 2,
                Data: l,
                ItemConfigId: e,
                SkinId: l.GetRoleConfig()
                    .SkinId,
                BottomText: l.GetName(),
                ElementId: l.GetRoleConfig()
                    .ElementId
            };
        this.SetUseFixedAsync(!0), this.Apply(e)
    }
}
exports.WheelTowerCoverRecordRoleGridItem = WheelTowerCoverRecordRoleGridItem;
//# sourceMappingURL=WheelTowerCoverRecordRoleGridItem.js.map
