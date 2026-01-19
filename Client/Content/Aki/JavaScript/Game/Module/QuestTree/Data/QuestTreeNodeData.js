"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeNodeData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MissionViewStepTextUtil_1 = require("../../BattleUi/Views/MissionView/MissionViewStepTextUtil"),
    QuestUtil_1 = require("../../QuestNew/QuestUtil"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    QuestTreeNodeUnlockConditionUtils_1 = require("../QuestTreeNodeUnlockConditionUtils");
class QuestTreeNodeData {
    constructor() {
        this.Id = 0, this.Config = void 0, this.ChapterId = 0, this.RewardItemMap = new Map, this.QuestIdList = [], this.BelongedNode = void 0, this.IsDummy = !1
    }
    get IsTracking() {
        return !this.IsDummy && ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(this.QuestId) && 3 === this.State
    }
    get Name() {
        return this.IsDummy ? "QuestTree_Hide" : this.Config.Name
    }
    get PreQuestNodes() {
        var e, t = [];
        for (const s of this.Config.PreNode) s && s !== this.Id && (e = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(s)) && t.push(e);
        if (1 === this.Config.QuestType && 1 === t.length) {
            var r = t[0];
            if (r.IsMoonChasingQuest()) return r.PreQuestNodes
        }
        return t
    }
    get NextQuestNode() {
        var e = this.Config.NextNode;
        if (0 !== e) return e = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(e), 1 === this.Config.QuestType && e?.IsMoonChasingQuest() && 0 === e.State ? e.NextQuestNode : e
    }
    get State() {
        var e;
        return ControllerHolder_1.ControllerHolder.QuestTreeController.IsGmSetAllNodeFinish ? 4 : this.IsDummy ? 1 : 0 === this.QuestIdList.length || this.PreQuestNodes.some(e => 4 !== e.State) ? 0 : (e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetMoonChasingQuestId(), this.Config.QuestArray.includes(e) ? 2 <= ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) ? 4 : 0 : this.QuestIdList.every(e => 0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) || !ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e)) ? 1 : this.QuestIdList.every(e => 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) || !ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e)) ? 4 : this.QuestIdList.some(e => 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)) ? 3 : this.QuestIdList.some(e => 1 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)) ? 2 : 0)
    }
    get Type() {
        if (0 !== this.Config.QuestArray.length) return this.QuestConfig?.Type
    }
    get TypeIconPath() {
        var e, t = this.Config.QuestArray[0];
        return t && (e = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeConfig(this.QuestConfig?.Type ?? 0)) ? (e = QuestUtil_1.QuestUtil.GetQuestMarkId(e.MainId, t) ?? 0, ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(e)) : ""
    }
    get StepText() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.QuestId);
        return e && (e = e.Tree?.GetBlackBoard()?.CreateShowData())?.MainStepInfo ? MissionViewStepTextUtil_1.MissionViewStepTextUtil.GetStepTextByConfig(e.Id, e.MainStepInfo) : ""
    }
    get Desc() {
        return 3 === this.State ? this.QuestConfig?.TidDesc ?? "" : 4 === this.State ? this.Config.Summary : ""
    }
    get RewardList() {
        var e = [];
        for (const t of this.RewardItemMap.values()) e.push(t);
        return e
    }
    get ImageSmall() {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return 4 === this.State ? !this.Config.ImageSmall || this.Config.ImageSmallFemale && 0 === e ? this.Config.ImageSmallFemale : this.Config.ImageSmall : 0 === e ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_QuestTree_Chapter_Nv_Small") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_QuestTree_Chapter_Nan_Small")
    }
    get ImageLarge() {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return 4 === this.State ? !this.Config.ImageLarge || this.Config.ImageLargeFemale && 0 === e ? this.Config.ImageLargeFemale : this.Config.ImageLarge : 0 === e ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNv") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNan")
    }
    static Create(e) {
        var t = new QuestTreeNodeData;
        t.Config = e, t.Id = e.Id, t.ChapterId = e.ChapterId, t.QuestIdList = e.QuestArray;
        for (const r of t.QuestIdList) ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(r) || Log_1.Log.CheckError() && Log_1.Log.Error("QuestTree", 74, "任务树节点配置了不存在的任务", ["节点Id", t.Id], ["任务Id", r]);
        const r = t.QuestId;
        for (const i of ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfo(r) ?? ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfoFromQuestConfig(r) ?? []) {
            var s = i[0].ItemId;
            t.RewardItemMap.has(s) ? t.RewardItemMap.get(s)[1] += i[1] : t.RewardItemMap.set(s, [i[0], i[1]])
        }
        return t
    }
    static CreateDummyNode(e) {
        var t = new QuestTreeNodeData;
        return t.Id = 0, t.ChapterId = e.ChapterId, t.Config = e, t.IsDummy = !0, t
    }
    Clear() {
        this.RewardItemMap.clear(), this.QuestIdList.length = 0, this.PreQuestNodes.length = 0
    }
    GetAllDirectChildrenInUpArea() {
        if (1 !== this.Config.QuestType) return [];
        var e = [];
        for (const t of ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.values() ?? []) 1 !== t.Config.QuestType && t.Config.PreNode.includes(this.Id) && t.Config.SortOrder < 0 && e.push(t);
        return e
    }
    GetDirectChildrenGroupsInDownArea() {
        var e, t = new Map;
        if (1 !== this.Config.QuestType) return [];
        const r = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
        for (const i of r?.NodeMap.values() ?? []) 1 !== i.Config.QuestType && i.Config.PreNode.includes(this.Id) && 0 < i.Config.SortOrder && (e = i.Config.NextNode, t.has(e) || t.set(e, []), t.get(e).push(i));
        for (const a of t.values()) a.sort((e, t) => e.Config.SortOrder - t.Config.SortOrder);
        var s = [];
        for (const o of Array.from(t.keys()).sort((e, t) => (r.NodeMap.get(e)?.Config.SortOrder ?? 0) - (r.NodeMap.get(t)?.Config.SortOrder ?? 0))) s.push(t.get(o));
        return s
    }
    GetDirectChildrenGroupsInUpArea() {
        var e, t = new Map;
        if (1 !== this.Config.QuestType) return [];
        const r = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
        for (const i of r?.NodeMap.values() ?? []) 1 !== i.Config.QuestType && i.Config.PreNode.includes(this.Id) && i.Config.SortOrder < 0 && (e = i.Config.NextNode, t.has(e) || t.set(e, []), t.get(e).push(i));
        for (const a of t.values()) a.sort((e, t) => e.Config.SortOrder - t.Config.SortOrder);
        var s = [];
        for (const o of Array.from(t.keys()).sort((e, t) => (r.NodeMap.get(e)?.Config.SortOrder ?? 0) - (r.NodeMap.get(t)?.Config.SortOrder ?? 0))) s.push(t.get(o));
        return s
    }
    IsInPredecessorUnion() {
        return !!this.NextQuestNode && 1 < this.NextQuestNode.PreQuestNodes.length
    }
    IsFirstNodeOfPredecessorUnion() {
        var e;
        return !(!this.NextQuestNode || (e = this.NextQuestNode.PreQuestNodes).length <= 1 || e[0].Id !== this.Id)
    }
    IsLastNodeOfPredecessorUnion() {
        var e;
        return !(!this.NextQuestNode || (e = this.NextQuestNode.PreQuestNodes).length <= 1 || e[e.length - 1].Id !== this.Id)
    }
    IsLastNodeOfMainQuestChildren() {
        let e = [];
        var t = this.PreQuestNodes;
        if (t && 0 !== t.length) {
            for (const r of t)
                if (1 !== r.Config.QuestType) return !1;
            if (0 < t.length) return !1;
            t = t[0];
            e = t.GetDirectChildrenGroupsInDownArea()
        } else {
            t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
            e = t.GetNoParentNodeGroupList()
        }
        t = e[e.length - 1];
        return t[t.length - 1].Id === this.Id
    }
    IsLastMainNodeOfChapter() {
        return 1 === this.Config.QuestType && !(!this.Config.IsChapterEnding && !this.IsDummy)
    }
    GetIncludeNodes(e = !0) {
        if (3 !== this.Config.NodeType) return [];
        var t, r = [];
        for (const s of this.Config.IncludeNodes) s && s !== this.Id && (t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(s)) && (0 !== t.State || e) && r.push(t);
        return r
    }
    GetIncludeNodesProgress() {
        var e;
        return 3 !== this.Config.NodeType ? [0, 0] : (e = this.GetIncludeNodes(!0), [this.GetIncludeNodes(!1).length, e.length])
    }
    GetTargetDataList() {
        var e = [];
        if (2 === this.State) {
            var t = {
                Type: 2,
                TextKey: this.Config.AccessDesc
            };
            e.push(t)
        } else if (3 === this.State) {
            t = {
                Type: 2,
                Text: this.StepText,
                TextKey: "QuestTree_NoTrackInfo"
            };
            e.push(t)
        } else if (1 === this.State)
            for (const s of this.QuestConfig?.ProvideType?.Conditions ?? []) {
                var r = QuestTreeNodeUnlockConditionUtils_1.QuestTreeNodeUnlockConditionFactory.Instance.Create(s, this.QuestId),
                    r = {
                        Type: 1,
                        TextKey: r.Text,
                        TextParam: r.TextParam,
                        IsFinished: r.IsFinished,
                        HelpId: r.HasGoto ? 0 : r.HelpId,
                        OnGoto: r.HasGoto ? r.Goto : void 0
                    };
                e.push(r)
            }
        return e
    }
    SetBelongedNode(e) {
        this.BelongedNode || (this.BelongedNode = e)
    }
    get QuestConfig() {
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.QuestId)
    }
    get QuestId() {
        let e = void 0,
            t = void 0;
        for (const s of this.Config.QuestArray) {
            var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(s);
            e || 1 !== r && 2 !== r || (e = s), 3 === r && (t = s)
        }
        return e ?? t ?? this.Config.QuestArray[0] ?? 0
    }
    GetOnAcceptGoto() {
        if (2 === this.State) {
            const t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.QuestId);
            return t?.GetCanAcceptMapMarkId() ? () => {
                var e = {
                    MarkId: t.GetCanAcceptMapMarkId(),
                    MarkType: 12,
                    OpenFogId: 0
                };
                return ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, e), !0
            } : this.Config.AccessPath ? () => (SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Config.AccessPath), !0) : () => (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("QuestTree_QuestTrackTips"), !1)
        }
    }
    IsMoonChasingQuest() {
        var e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetMoonChasingQuestId();
        return this.Config.QuestArray.includes(e)
    }
    HasNewTag() {
        return !this.IsDummy && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag) ?? new Set).has(this.Id)
    }
    RemoveNewTag() {
        var e;
        this.IsDummy || ((e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag) ?? new Set).add(this.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag, e))
    }
}
exports.QuestTreeNodeData = QuestTreeNodeData;
//# sourceMappingURL=QuestTreeNodeData.js.map