"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeChapterData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    QuestTreeNodeData_1 = require("./QuestTreeNodeData");
class QuestTreeChapterData {
    constructor() {
        this.Id = 0, this.Config = void 0, this.NodeMap = new Map
    }
    get IsUnlock() {
        return Array.from(this.NodeMap.values())
            .some(e => 1 < e.State)
    }
    get IsTracking() {
        for (const e of this.NodeMap.values())
            if (e.IsTracking) return !0;
        return !1
    }
    get HasAvailableQuest() {
        for (const e of this.NodeMap.values())
            if (2 === e.State) return !0;
        return !1
    }
    get Progress() {
        let e = 0,
            r = this.NodeMap.size;
        for (const t of this.NodeMap.values()) 4 === t.State && 3 !== t.Config.NodeType && e++, (3 === t.Config
            .NodeType || t.IsMoonChasingQuest() && 0 === t.State) && r--;
        return [e, r]
    }
    get Image() {
        return this.IsUnlock ? this.Config.Image : 0 === ModelManager_1.ModelManager.PlayerInfoModel
            .GetPlayerGender() ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "T_QuestTree_Chapter_Nv_Small") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "T_QuestTree_Chapter_Nan_Small")
    }
    static Create(e) {
        var r = new QuestTreeChapterData,
            e = (r.Config = e, r.Id = e.Id, ConfigManager_1.ConfigManager.QuestTreeConfig.GetNodeListByChapterId(e
                .Id));
        for (const o of e) {
            var t = QuestTreeNodeData_1.QuestTreeNodeData.Create(o);
            r.NodeMap.set(t.Id, t)
        }
        for (const a of r.NodeMap.values())
            for (const s of a.Config.IncludeNodes) r.NodeMap.get(s)
                ?.SetBelongedNode(a);
        return r
    }
    Clear() {
        for (const e of this.NodeMap.values()) e.Clear();
        this.NodeMap.clear()
    }
    GetAvailableNodeList() {
        var e = [];
        for (const r of this.NodeMap.values()) 2 === r.State && e.push(r);
        return e
    }
    GetMainNodeList() {
        var r = [];
        let t = void 0;
        for (const e of this.NodeMap.values())
            if (1 === e.Config.QuestType && 0 !== e.State && 0 === e.PreQuestNodes.length) {
                t = e;
                break
            } if (t) {
            r.push(t);
            let e = t.NextQuestNode;
            for (; e && 0 !== e.State;) r.push(e), e = e.NextQuestNode;
            var o = r[r.length - 1];
            o.Config.IsChapterEnding || 4 !== o.State || r.push(ModelManager_1.ModelManager.QuestTreeModel
                .GetOrCreateDummyQuestTreeNodeData(o.Config))
        }
        return r
    }
    GetNoParentNodeGroupList() {
        var e, r = new Map;
        for (const o of this.NodeMap.values()) 1 === o.Config.QuestType || o.BelongedNode || 0 < o.PreQuestNodes
            .length || o.Config.SortOrder <= 0 || (e = o.Config.NextNode, r.has(e) || r.set(e, []), r.get(e)
                .push(o));
        for (const a of r.values()) a.sort((e, r) => e.Config.SortOrder - r.Config.SortOrder);
        var t = [];
        for (const s of Array.from(r.keys())
                .sort((e, r) => (this.NodeMap.get(e)
                    ?.Config.SortOrder ?? 0) - (this.NodeMap.get(r)
                    ?.Config.SortOrder ?? 0))) t.push(r.get(s));
        return t
    }
    GetDefaultLocatingNode() {
        for (const r of this.NodeMap.values())
            if (r.IsTracking) return r;
        var e = this.GetMainNodeList();
        return e[e.length - 1] ?? void 0
    }
    GetAcceptableNodeList() {
        var e = [];
        for (const r of this.NodeMap.values()) 2 === r.State && e.push(r);
        return e
    }
    GetCurTrackingNode() {
        for (const e of this.NodeMap.values())
            if (e.IsTracking) return e
    }
}
exports.QuestTreeChapterData = QuestTreeChapterData;
//# sourceMappingURL=QuestTreeChapterData.js.map
