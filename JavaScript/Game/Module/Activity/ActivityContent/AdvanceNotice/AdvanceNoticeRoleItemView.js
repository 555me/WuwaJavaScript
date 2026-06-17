"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeRoleItemView = void 0;
const UE = require("ue"),
    AdvanceNoticeItemView_1 = require("./AdvanceNoticeItemView");
class AdvanceNoticeRoleItemView extends AdvanceNoticeItemView_1.AdvanceNoticeItemView {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.SpineSkeletonAnimationComponent]
        ]
    }
    OnStart() {
        super.OnStart(), this.GetItem(0)
            ?.SetUIActive(!1), this.GetSpine(2)
            .SetAnimation(0, "idle", !0)
    }
}
exports.AdvanceNoticeRoleItemView = AdvanceNoticeRoleItemView;
//# sourceMappingURL=AdvanceNoticeRoleItemView.js.map
