"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeNodeGroupItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
RoverlikeTalentTreeDefine_1 = require("./RoverlikeTalentTreeDefine");
RoverlikeTalentTreeNodeItem_1 = require("./RoverlikeTalentTreeNodeItem");
class RoverlikeTalentTreeNodeGroupItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Kim = new Map;
        this.jjC = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    static aWv(e)
    {
        return e && 2 === e.HeadConfig.Type ? RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_NODE_PREFAB_SP : RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_NODE_PREFAB_NOR
    }
    async EnsureNodeItemsAsync(e)
    {
        var r = new Array(RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW).fill(void 0);
        for (const n of e) 0 <= n.Index && n.Index < RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW && (r[n.Index] = n);
        var i = [];
        for (let e = 0; e < RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW; e++)
        {
            var t = RoverlikeTalentTreeNodeGroupItem.aWv(r[e]);
            i.push(this.hWv(e, t))
        }
        await Promise.all(i)
    }
    async hWv(e, r)
    {
        let i = this.Kim.get(e);
        t = (i || (i = new Map; this.Kim.set(e, i)), i.get(r));
        if (!t)
        {
            var n = this.GetItem(0 + e);
            if (!n) return;
            t = new RoverlikeTalentTreeNodeItem_1.RoverlikeTalentTreeNodeItem, i.set(r, t);
            this.AddChild(t), await t.CreateThenShowByResourceIdAsync(r, n)
        }
        for (var [l, o] of i) o.SetItemVisible(l === r);
        this.jjC[e] = t
    }
    GetNodeItem(e)
    {
        if (!(e < 0 || e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW)) return this.jjC[e]
    }
    GetAllNodeItems()
    {
        var e = [];
        for (const r of this.jjC) r && e.push(r);
        return e
    }
    GetAllLines()
    {
        var e = [];
        for (const r of this.GetAllNodeItems()) e.push(...r.GetAllLines());
        return e
    }
    GetSolidLineByIndexInLineId(e)
    {
        return e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET ? this.GetNodeItem(e)?.GetUpSolidLine() : e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET && e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET ? this.GetNodeItem(e - RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET)?.GetDownSolidLine() : e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET && e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET ? this.GetNodeItem(e - RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET)?.GetMidSolidLine() : void 0
    }
    GetDashedLineByIndexInLineId(e)
    {
        return e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET ? this.GetNodeItem(e)?.GetUpDashedLine() : e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET && e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET ? this.GetNodeItem(e - RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET)?.GetDownDashedLine() : e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET && e < RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET ? this.GetNodeItem(e - RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET)?.GetMidDashedLine() : void 0
    }
}
exports.RoverlikeTalentTreeNodeGroupItem = RoverlikeTalentTreeNodeGroupItem;
//# sourceMappingURL=RoverlikeTalentTreeNodeGroupItem.js.map
