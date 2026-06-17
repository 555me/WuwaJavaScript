"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeNodeTargetItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class QuestTreeNodeTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.PRr = void 0, this.jVd = () => {
            this.Pe.OnGoto && !this.Pe.IsFinished && this.Pe.OnGoto(), this.Pe.HelpId && ControllerHolder_1
                .ControllerHolder.HelpController.OpenHelpById(this.Pe.HelpId), this.PRr &&
                ControllerHolder_1.ControllerHolder.QuestTreeController.ReportJump(this.PRr, 0), this
                .GetExtendToggle(0)
                .SetToggleState(0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jVd]
        ]
    }
    SetNode(t) {
        this.PRr = t
    }
    Refresh(t, e, i) {
        this.Pe = t, this.GetItem(1)
            .SetUIActive(2 === t.Type), this.GetItem(3)
            .SetUIActive(!!t.IsFinished), this.GetItem(4)
            .SetUIActive(!!t.HelpId && !t.IsFinished), this.GetItem(5)
            .SetUIActive(!(!t.GotoId && !t.OnGoto || t.IsFinished)), this.GetItem(6)
            .SetUIActive(!t.IsFinished && 1 === t.Type && !t.HelpId && !t.OnGoto), t.Text ? this.GetText(2)
            .SetText(t.Text) : t.TextKey && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.TextKey, ...t
                .TextParam ?? []);
        var r = this.GetExtendToggle(0);
        t.IsFinished || 2 === t.Type ? r.SetToggleStateForce(2, !1, !0, !0) : r.SetToggleState(0)
    }
}
exports.QuestTreeNodeTargetItem = QuestTreeNodeTargetItem;
//# sourceMappingURL=QuestTreeNodeTargetItem.js.map
