"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentTreeRowItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    TrapDefenseDefine_1 = require("../../TrapDefenseDefine"),
    TrapDefenseTalentTreeRowLineListItem_1 = require("./TrapDefenseTalentTreeRowLineListItem"),
    TrapDefenseTalentTreeRowNodeListItem_1 = require("./TrapDefenseTalentTreeRowNodeListItem");
class TrapDefenseTalentTreeRowItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.XIt = void 0, this.e$c = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.XIt = new TrapDefenseTalentTreeRowNodeListItem_1.TrapDefenseTalentTreeRowNodeListItem, this.e$c =
            new TrapDefenseTalentTreeRowLineListItem_1.TrapDefenseTalentTreeRowLineListItem;
        var e = [];
        e.push(this.XIt.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), e.push(this.e$c.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())), await Promise.all(e)
    }
    Refresh(e, r, t) {
        this.t$c(), this.i$c(), this.r$c();
        for (const h of e.NodeList) this.XIt.GetNodeItem(h.Index)
            ?.SetNodeActive(!0), this.XIt.GetNodeItem(h.Index)
            ?.Refresh(h);
        var s, i;
        for ([s, i] of ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.LineTypeMap[e.Row]
        .entries()) {
            var n, o, [a, f] = this.o$c(s),
                a = (a.SetUIActive(0 === i), f.SetUIActive(1 === i), this.e$c.GetDotsByIndexInLineId(s));
            for ([n, o] of a) {
                var T = (0, TrapDefenseDefine_1.lineIndex2NodeIndex)(s);
                ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.IsDotVisible(e.Row, T) ? n
                    .IsUIActiveInHierarchy() ? o.SetUIActive(!1) : (n.SetUIActive(0 === i), o.SetUIActive(1 ===
                        i)) : (n.SetUIActive(!1), o.SetUIActive(!1))
            }
        }
    }
    GetKey(e, r) {
        return e.Row
    }
    t$c() {
        var e = this.e$c.GetAllLines();
        for (const r of e) r.SetUIActive(!1), e.indexOf(r) < 2 * (TrapDefenseDefine_1.MAX_TALENT_NODES_IN_ROW -
            2) && r.SetStretchRight(TrapDefenseDefine_1
            .TRAP_DEFENSE_TALENT_TREE_HORIZONTAL_LINE_STRETCH_RIGHT);
        for (const t of this.XIt.GetAllLines()) t.SetUIActive(!1)
    }
    i$c() {
        for (let e = 0; e < TrapDefenseDefine_1.MAX_TALENT_NODES_IN_ROW; e++) this.XIt.GetNodeItem(e)
            ?.SetNodeActive(!1)
    }
    r$c() {
        for (const e of this.e$c.GetAllDots()) e.SetUIActive(!1)
    }
    o$c(e) {
        return this.e$c.GetLinesByIndexInLineId(e) ?? this.XIt.GetLinesByIndexInLineId(e)
    }
}
exports.TrapDefenseTalentTreeRowItem = TrapDefenseTalentTreeRowItem;
//# sourceMappingURL=TrapDefenseTalentTreeRowItem.js.map
