"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeTalentTreeNodeGroupItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    RogueTalentTreeDefine_1 = require("../../Define/RogueTalentTreeDefine"),
    RoguelikeTalentTreeNodeItem_1 = require("./RoguelikeTalentTreeNodeItem");
class RoguelikeTalentTreeNodeGroupItem extends UiPanelBase_1.UiPanelBase {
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
        for (let e = 0; e < RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW; e++) this.n$c.push(
            new RoguelikeTalentTreeNodeItem_1.RoguelikeTalentTreeNodeItem);
        var t = [];
        for (let e = 0; e < this.n$c.length; e++) t.push(this.n$c[e].CreateThenShowByActorAsync(this.GetItem(0 +
                e)
            .GetOwner()));
        await Promise.all(t)
    }
    GetNodeItem(e) {
        if (!(e < 0 || e >= this.n$c.length)) return this.n$c[e]
    }
    GetAllNodeItems() {
        return this.n$c
    }
    GetAllLines() {
        var e = [];
        for (const t of this.n$c) e.push(...t.GetAllLines());
        return e
    }
    GetLineByIndexInLineId(e) {
        return e < RogueTalentTreeDefine_1.ROGUE_TALENT_TREE_MID_LINE_OFFSET ? this.n$c[e].GetUpLine() : e >=
            RogueTalentTreeDefine_1.ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET && e < RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_LEFT_LINE_OFFSET ? this.n$c[e - RogueTalentTreeDefine_1
                .ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET].GetDownLine() : e >= RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_MID_LINE_OFFSET && e < RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET ? this.n$c[e - RogueTalentTreeDefine_1
                .ROGUE_TALENT_TREE_MID_LINE_OFFSET].GetMidLine() : void 0
    }
}
exports.RoguelikeTalentTreeNodeGroupItem = RoguelikeTalentTreeNodeGroupItem;
//# sourceMappingURL=RoguelikeTalentTreeNodeGroupItem.js.map
