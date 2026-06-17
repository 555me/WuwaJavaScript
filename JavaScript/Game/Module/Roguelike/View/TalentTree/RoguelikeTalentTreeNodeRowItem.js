"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeTalentTreeNodeRowItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    RogueTalentTreeDefine_1 = require("../../Define/RogueTalentTreeDefine"),
    RoguelikeTalentTreeLineGroupItem_1 = require("./RoguelikeTalentTreeLineGroupItem"),
    RoguelikeTalentTreeNodeGroupItem_1 = require("./RoguelikeTalentTreeNodeGroupItem");
class RoguelikeTalentTreeNodeRowItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.XIt = void 0, this.e$c = void 0, this.A2C = e => {
            var t, r;
            for ([t, r] of ModelManager_1.ModelManager.RoguelikeModel.GetTalentTreeViewModel()
                .LineActiveMap[this.Pe.Row].entries()) {
                var o = this.U2C(t),
                    o = (o.SetChangeColor(!r, o.changeColor), this.e$c.GetDotsByIndexInLineId(t));
                for (const i of o) i.SetChangeColor(!r, i.changeColor)
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.XIt = new RoguelikeTalentTreeNodeGroupItem_1.RoguelikeTalentTreeNodeGroupItem, this.e$c =
            new RoguelikeTalentTreeLineGroupItem_1.RoguelikeTalentTreeLineGroupItem;
        var e = [];
        e.push(this.XIt.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), e.push(this.e$c.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())), await Promise.all(e)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeTalentLevelUp, this.A2C)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeTalentLevelUp, this.A2C)
    }
    Refresh(e, t, r) {
        this.Pe = e, this.t$c(), this.i$c(), this.r$c();
        for (const l of e.NodeList) this.XIt.GetNodeItem(l.Index)
            ?.SetNodeActive(!0), this.XIt.GetNodeItem(l.Index)
            ?.Refresh(l);
        var o, i, s = ModelManager_1.ModelManager.RoguelikeModel.GetTalentTreeViewModel();
        for ([o, i] of s.LineActiveMap[e.Row].entries()) {
            var n = this.U2C(o),
                n = (n.SetChangeColor(!i, n.changeColor), n.SetUIActive(!0), this.e$c.GetDotsByIndexInLineId(
                o));
            for (const u of n) {
                var a = (0, RogueTalentTreeDefine_1.rogueLineIndex2NodeIndex)(o);
                s.IsDotVisible(e.Row, a) ? (u.SetChangeColor(!i, u.changeColor), u.SetUIActive(!0)) : u
                    .SetUIActive(!1)
            }
        }
    }
    GetKey(e, t) {
        return e.Row
    }
    t$c() {
        for (const e of this.e$c.GetAllLines()) e.SetUIActive(!1);
        for (const t of this.XIt.GetAllLines()) t.SetUIActive(!1)
    }
    i$c() {
        for (let e = 0; e < RogueTalentTreeDefine_1.ROGUE_MAX_TALENT_NODES_IN_ROW; e++) this.XIt.GetNodeItem(e)
            ?.SetNodeActive(!1)
    }
    r$c() {
        for (const e of this.e$c.GetAllDots()) e.SetUIActive(!1)
    }
    U2C(e) {
        return this.e$c.GetLinesByIndexInLineId(e) ?? this.XIt.GetLineByIndexInLineId(e)
    }
}
exports.RoguelikeTalentTreeNodeRowItem = RoguelikeTalentTreeNodeRowItem;
//# sourceMappingURL=RoguelikeTalentTreeNodeRowItem.js.map
