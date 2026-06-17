"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.StackableChessManager = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
StackableChessboradPoint_1 = require("./StackableChessboradPoint");
StackableChessItem_1 = require("./StackableChessItem");
class StackableChessManager
{

    CreateChessboardPoint()
    {

        return new StackableChessboradPoint_1.StackableChessboardPoint
    }
    CreateChessItem()
    {

        return new StackableChessItem_1.StackableChessItem
    }
    GetChessAgent(e, a)
    {

        if (0 === e)
        {

            e = a?.Entity;
            if (e?.Valid) return e.GetComponent(317)
        }
    }
    BatchTeleportItemsToPointSorted(e)
    {

        var a, r;
        t = new Map;
        for (const b of e) t.has(b.TargetPointId) || t.set(b.TargetPointId, []), t.get(b.TargetPointId).push(b);
        for ([a, r] of t.entries())
        {

            r.sort((e, a) => e.High - a.High);
            var s = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(a);
            if (s)
            {

                var o = [];
                for (const i of r)
                {

                    var n;
                    l = ModelManager_1.ModelManager.ChessModel.GetChessItem(i.ItemId);
                    l && ((n = l.GetCurrentPoint()) && (l.DetachSelfFromChain(), n.ItemLeave(l)), o.push(l))
                }
                for (const C of o) s.ItemEnter(C);
                let e = s.GetHeadItem();
                a = s.GetPointLocation();
                for (; e;)
                {

                    var c = s.GetPointRotator(e.RotationIsForward());
                    e.Teleport(a, c);
                    a = e.GetStackableLocation() ?? a;
                    e = e.GetNextItem()
                }
            }
        }
    }
}
exports.StackableChessManager = StackableChessManager;
//# sourceMappingURL=StackableChessManager.js.map
