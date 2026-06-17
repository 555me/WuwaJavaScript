"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeTalentTreeLineGroupItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    RogueTalentTreeDefine_1 = require("../../Define/RogueTalentTreeDefine");
class RoguelikeTalentTreeLineGroupItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(12)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1)
    }
    GetDotByIndex(e) {
        if (!(e < 0 || e >= RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW)) return this.GetItem(e)
    }
    GetLinesByIndexInLineId(e) {
        e -= RogueTalentTreeDefine_1.ROGUE_TALENT_TREE_LEFT_LINE_OFFSET;
        if (!(e < 0 || e >= RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW - 1)) return this.GetItem(2 *
            RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW + RogueTalentTreeDefine_1
            .ROGUE_MAX_TALENT_NODES_IN_ROW - 1 + e)
    }
    GetAllLines() {
        var t = [];
        for (let e = 0; e < RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW - 1; e++) {
            var n = this.GetItem(2 * RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW +
                RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW - 1 + e);
            t.push(n)
        }
        return t
    }
    GetAllDots() {
        var t = [];
        for (let e = 0; e < RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW; e++) {
            var n = this.GetDotByIndex(e);
            t.push(n)
        }
        return t
    }
    GetDotsByIndexInLineId(e) {
        var t = [],
            n = (0, RogueTalentTreeDefine_1.rogueLineIndex2NodeIndex)(e);
        return n !== e && (t.push(this.GetDotByIndex(n)), e >= RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_LEFT_LINE_OFFSET) && t.push(this.GetDotByIndex(n + 1)), t
    }
}
exports.RoguelikeTalentTreeLineGroupItem = RoguelikeTalentTreeLineGroupItem;
//# sourceMappingURL=RoguelikeTalentTreeLineGroupItem.js.map
