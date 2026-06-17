"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopHotRoleGridItem = void 0;
const LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class RoleDevelopHotRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnSelected(e) {
        this.SetSelected(!0, !0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, t, o) {
        var r = (this.Data = e)
            .GetDevelopRoleData(),
            r = {
                Type: 5,
                Data: e,
                IconPath: r.GetRoleIconPath(),
                BottomText: r.GetName(),
                RoleDevTag: e.GetHotRoleTag()
            };
        this.Apply(r)
    }
    GetKey() {
        return this.Data.GetId()
    }
}
exports.RoleDevelopHotRoleGridItem = RoleDevelopHotRoleGridItem;
//# sourceMappingURL=RoleDevelopHotRoleGridItem.js.map
