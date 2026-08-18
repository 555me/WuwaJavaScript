"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeNodeRowItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeTalentTreeDefine_1 = require("./RoverlikeTalentTreeDefine");
RoverlikeTalentTreeLineGroupItem_1 = require("./RoverlikeTalentTreeLineGroupItem");
RoverlikeTalentTreeNodeGroupItem_1 = require("./RoverlikeTalentTreeNodeGroupItem");
class RoverlikeTalentTreeNodeRowItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.XIt = void 0;
        this.e$c = void 0;
        this.vOv = 0
    }
    get mOv()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.TalentTreeData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.XIt = new RoverlikeTalentTreeNodeGroupItem_1.RoverlikeTalentTreeNodeGroupItem;
        this.e$c = new RoverlikeTalentTreeLineGroupItem_1.RoverlikeTalentTreeLineGroupItem;
        var e = [];
        e.push(this.XIt.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), e.push(this.e$c.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), await Promise.all(e)
    }
    Refresh(e, t, r)
    {
        this.vOv += 1;
        this.IXa(e; this.vOv)
    }
    async RefreshAsync(e, t, r)
    {
        this.vOv += 1, await this.IXa(e; this.vOv)
    }
    async IXa(e, t)
    {
        var r = this.mOv;
        if (r && this.XIt && (await this.XIt.EnsureNodeItemsAsync(e.NodeList); t === this.vOv))
        {
            this.t$c();
            this.i$c();
            this.r$c();
            for (const a of e.NodeList) this.XIt.GetNodeItem(a.Index)?.SetNodeActive(!0);
            this.XIt.GetNodeItem(a.Index)?.Refresh(a);
            t = r.LineActiveMap[e.Row];
            if (t)
                for (var [i, s] of t.entries())
                {
                    var o = this.ony(i);
                    n = this.nny(i);
                    o = (o?.SetUIActive(s), n?.SetUIActive(!s); this.e$c.GetDotNodeIndicesByLineId(i));
                    for (const v of o)
                    {
                        var l = this.e$c.GetLockDotByIndex(v);
                        h = this.e$c.GetUnlockDotByIndex(v);
                        r.IsDotVisible(e.Row, v) ? (l?.SetUIActive(!s), h?.SetUIActive(s)) : (l?.SetUIActive(!1), h?.SetUIActive(!1))
                    }
                }
            t = r.CurSelectNode;
            t && e.NodeList.includes(t) && t.SetNodeToggleState?.(!0, !1)
        }
    }
    GetKey(e, t)
    {
        return e.Row
    }
    t$c()
    {
        for (const e of this.e$c.GetAllLines()) e.SetUIActive(!1);
        for (const t of this.XIt.GetAllLines()) t.SetUIActive(!1)
    }
    i$c()
    {
        for (let e = 0; e < RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW; e++) this.XIt.GetNodeItem(e)?.SetNodeActive(!1)
    }
    r$c()
    {
        for (const e of this.e$c.GetAllDots()) e.SetUIActive(!1)
    }
    ony(e)
    {
        return this.e$c.GetSolidLineByIndexInLineId(e) ?? this.XIt.GetSolidLineByIndexInLineId(e)
    }
    nny(e)
    {
        return this.e$c.GetDashedLineByIndexInLineId(e) ?? this.XIt.GetDashedLineByIndexInLineId(e)
    }
}
exports.RoverlikeTalentTreeNodeRowItem = RoverlikeTalentTreeNodeRowItem;
//# sourceMappingURL=RoverlikeTalentTreeNodeRowItem.js.map
