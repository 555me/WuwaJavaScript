"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentTreeRowNodeListItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    TrapDefenseDefine_1 = require("../../TrapDefenseDefine"),
    TrapDefenseTalentTreeNodeItem_1 = require("./TrapDefenseTalentTreeNodeItem");
class TrapDefenseTalentTreeRowNodeListItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.n$c = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        for (let e = 0; e < TrapDefenseDefine_1.MAX_TALENT_NODES_IN_ROW; e++) this.n$c.push(
            new TrapDefenseTalentTreeNodeItem_1.TrapDefenseTalentTreeNodeItem);
        var n = [];
        for (let e = 0; e < this.n$c.length; e++) n.push(this.n$c[e].CreateThenShowByActorAsync(this.GetItem(e)
            .GetOwner()));
        await Promise.all(n)
    }
    GetNodeItem(e) {
        if (!(e < 0 || e >= this.n$c.length)) return this.n$c[e]
    }
    GetAllLines() {
        var e = [];
        for (const n of this.n$c) e.push(...n.GetAllLines());
        return e
    }
    GetLinesByIndexInLineId(e) {
        return e < TrapDefenseDefine_1.TRAP_DEFENSE_TALENT_TREE_MID_LINE_OFFSET ? this.n$c[e].GetUpLines() :
            e >= TrapDefenseDefine_1.TRAP_DEFENSE_TALENT_TREE_BOTTOM_LINE_OFFSET && e < TrapDefenseDefine_1
            .TRAP_DEFENSE_TALENT_TREE_LEFT_LINE_OFFSET ? this.n$c[e - TrapDefenseDefine_1
                .TRAP_DEFENSE_TALENT_TREE_BOTTOM_LINE_OFFSET].GetDownLines() : e >= TrapDefenseDefine_1
            .TRAP_DEFENSE_TALENT_TREE_MID_LINE_OFFSET && e < TrapDefenseDefine_1
            .TRAP_DEFENSE_TALENT_TREE_BOTTOM_LINE_OFFSET ? this.n$c[e - TrapDefenseDefine_1
                .TRAP_DEFENSE_TALENT_TREE_MID_LINE_OFFSET].GetMidLines() : void 0
    }
}
exports.TrapDefenseTalentTreeRowNodeListItem = TrapDefenseTalentTreeRowNodeListItem;
//# sourceMappingURL=TrapDefenseTalentTreeRowNodeListItem.js.map
