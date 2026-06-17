"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeTalentTreeViewModel = void 0;
const ConfigCommon_1 = require("../../../../../Core/Config/ConfigCommon"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    RoguelikeTalentTreeNodeData_1 = require("../../Data/RoguelikeTalentTreeNodeData"),
    RoguelikeTalentTreeNodeRowData_1 = require("../../Data/RoguelikeTalentTreeNodeRowData"),
    RogueTalentTreeDefine_1 = require("../../Define/RogueTalentTreeDefine");
class RoguelikeTalentTreeViewModel {
    constructor() {
        this.SeasonId = 0, this.MaxRow = 0, this.NodeRowMap = new Map, this.NodeIdMap = new Map, this
            .RowDataList = [], this.RowDataMap = new Map, this.LineActiveMap = [], this.CurSelectNode = void 0, this
            .OnClickNode = void 0
    }
    Init(t) {
        this.SeasonId = t;
        let e = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.RoguelikeConfig
            .GetRogueTalentTreeConfig());
        if (e) {
            for (const a of e = e.filter(e => e.SeasonId === t)) {
                var o = new RoguelikeTalentTreeNodeData_1.RoguelikeTalentTreeNodeData(a.Id);
                let e = this.NodeRowMap.get(o.Row);
                (e = e || [])
                .push(o), this.NodeRowMap.set(o.Row, e), this.NodeIdMap.set(o.Id, o), this.MaxRow = Math.max(this
                    .MaxRow, o.Row)
            }
            this.RefreshLineTypeMap();
            for (var [i, r] of this.NodeRowMap.entries()) r.sort((e, t) => e.Index - t.Index), this.RowDataList
                .push(new RoguelikeTalentTreeNodeRowData_1.RoguelikeTalentTreeNodeRowData(i, r));
            this.RowDataList.sort((e, t) => e.Row - t.Row)
        }
    }
    x2C(e) {
        var t = [];
        for (const i of e.Config.PostId) {
            var o = this.NodeIdMap.get(i);
            o && t.push(o)
        }
        return t
    }
    GetDefaultSelectNode() {
        let t = void 0,
            o = void 0;
        var e = this.NodeRowMap.get(this.MaxRow),
            e = e[e.length - 1];
        for (let e = 1; e <= this.MaxRow; e++)
            for (const i of this.NodeRowMap.get(e) ?? []) 1 === i.State || (i.CanAfford() && 0 === i.State && (t =
                i), -1 !== i.State && i.CanAfford()) || (o = o || i);
        return t ?? o ?? e
    }
    IsDotVisible(e, t) {
        for (const o of this.NodeRowMap.get(e) ?? [])
            if (o.Index === t) return !0;
        for (const i of this.NodeRowMap.get(e + 1) ?? [])
            if (i.Index === t) return !0;
        return !1
    }
    gT(t, o) {
        var i = [];
        for (let e = t.Row + 1; e < o.Row; e++) i.push([e, o.Index + RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_MID_LINE_OFFSET
        ]);
        i.push([t.Row, t.Index + RogueTalentTreeDefine_1.ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET]), i.push([o.Row, o
            .Index + RogueTalentTreeDefine_1.ROGUE_TALENT_TREE_TOP_LINE_OFFSET
        ]);
        var r = Math.max(t.Index, o.Index);
        for (let e = Math.min(t.Index, o.Index); e < r; e++) i.push([t.Row, e + RogueTalentTreeDefine_1
            .ROGUE_TALENT_TREE_LEFT_LINE_OFFSET
        ]);
        return i
    }
    B2C(e, t) {
        return 1 === e.State && 1 === t.State
    }
    RefreshLineTypeMap() {
        this.LineActiveMap.forEach(e => {
            e.clear()
        });
        for (const o of this.NodeRowMap.keys())
            for (const i of this.NodeRowMap.get(o) ?? [])
                for (const r of this.x2C(i)) {
                    var e = this.gT(i, r),
                        t = this.B2C(i, r);
                    for (const a of e) this.LineActiveMap[a[0]] || (this.LineActiveMap[a[0]] = new Map), this
                        .LineActiveMap[a[0]].has(a[1]) && !0 === this.LineActiveMap[a[0]].get(a[1]) || this
                        .LineActiveMap[a[0]].set(a[1], t)
                }
    }
    SelectNode(e) {
        !e || this.CurSelectNode && this.CurSelectNode.Id === e.Id || (this.CurSelectNode = e)
    }
}
exports.RoguelikeTalentTreeViewModel = RoguelikeTalentTreeViewModel;
//# sourceMappingURL=RoguelikeTalentTreeViewModel.js.map
