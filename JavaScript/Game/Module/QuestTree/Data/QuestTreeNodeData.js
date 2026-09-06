"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeNodeData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
MissionViewStepTextUtil_1 = require("../../BattleUi/Views/MissionView/MissionViewStepTextUtil");
QuestUtil_1 = require("../../QuestNew/QuestUtil");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
QuestTreeNodeUnlockConditionUtils_1 = require("../QuestTreeNodeUnlockConditionUtils");
class QuestTreeNodeData
{
    constructor()
    {
        this.Id = 0;
        this.Config = void 0;
        this.ChapterId = 0;
        this.RewardItemMap = new Map;
        this.QuestIdList = [];
        this.BelongedNode = void 0;
        this.IsDummy = !1;
        this.FinishCache = !1
    }
    get IsTracking()
    {
        return !this.IsDummy && ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(this.QuestId) && 3 === this.State
    }
    get Name()
    {
        return this.IsDummy ? "QuestTree_Hide" : this.Config.Name
    }
    get RecallId()
    {
        return this.IsDummy ? 0 : this.Config.RecallId
    }
    get PreQuestNodes()
    {
        var e;
        t = [];
        for (const i of this.Config.PreNode) i && i !== this.Id && (e = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(i)) && t.push(e);
        if (1 === this.Config.QuestType && 1 === t.length)
        {
            var r = t[0];
            if (r.IsMoonChasingQuest()) return r.PreQuestNodes
        }
        return t
    }
    get NextQuestNode()
    {
        var e = this.Config.NextNode;
        if (0 !== e) return e = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(e);
        1 === this.Config.QuestType && e?.IsMoonChasingQuest() && 0 === e.State ? e.NextQuestNode : e
    }
    get State()
    {
        if (this.FinishCache) return 4;
        if (ControllerHolder_1.ControllerHolder.QuestTreeController.IsGmSetAllNodeFinish) return 4;
        if (this.IsDummy) return 1;
        if (0 !== this.QuestIdList.length && !this.PreQuestNodes.some(e => 4 !== e.State))
        {
            var e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetMoonChasingQuestId();
            if (this.Config.QuestArray.includes(e)) return this.FinishCache = !0, 4;
            if (this.QuestIdList.every(e => 0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) || !ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e))) return 1;
            if ((0 < this.Config.CompleteQuestID.length ? this.Config.CompleteQuestID : this.QuestIdList).every(e => 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) || !ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e))) return this.FinishCache = !0, 4;
            if (this.QuestIdList.some(e => 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e))) return 3;
            if (this.QuestIdList.some(e => 1 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e))) return 2;
            for (const r of this.QuestIdList)
            {
                var t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(r);
                if (t && t.LockByFocusMode) return this.Config.AccessDesc ? 2 : 3
            }
        }
        return 0
    }
    get DisplayState()
    {
        var e;
        t = this.State;
        return 1 === t && "PhoneMessage" === this.QuestConfig?.DistributeType && this.IsUnlockConditionsFinished() ? (e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetShortMessageByQuestId(this.QuestId)) ? ModelManager_1.ModelManager.PhoneMsgModel.IsPhoneMsgUnlock(e.Id) ? 2 : t : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestTree", 113, "短信接取任务在 s.手机系统 表中不存在关联短信", ["任务Id";
this.QuestId]), t) : t
    }
    IsUnlockConditionsFinished()
    {
        if (0 < this.Config.UnlockConditions.length) return ModelManager_1.ModelManager.QuestTreeModel.IsNodeUnlockedByServer(this.Id);
        var e = this.QuestConfig?.ProvideType?.Conditions ?? [];
        t = new Map;
        for (const i of e)
        {
            var r = (t.get(i.Type) ?? 0) + 1;
            r = (t.set(i.Type, r), QuestTreeNodeUnlockConditionUtils_1.QuestTreeNodeUnlockConditionFactory.Instance.Create(i; this.QuestId, r));
            if (r && !r.IsFinished) return !1
        }
        return !0
    }
    get Type()
    {
        if (0 !== this.Config.QuestArray.length) return this.QuestConfig?.Type
    }
    get TypeIconPath()
    {
        var e;
        t = this.Config.QuestArray[0];
        return t && (e = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeConfig(this.QuestConfig?.Type ?? 0)) ? (e = QuestUtil_1.QuestUtil.GetQuestMarkId(e.MainId, t) ?? 0, ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(e)) : ""
    }
    get StepText()
    {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.QuestId);
        return e && (e = e.Tree?.GetBlackBoard()?.CreateShowData())?.MainStepInfo ? MissionViewStepTextUtil_1.MissionViewStepTextUtil.GetStepTextByConfig(e.Id, e.MainStepInfo) : ""
    }
    get Desc()
    {
        return 3 === this.State ? this.QuestConfig?.TidDesc ?? "" : 4 === this.State ? this.Config.Summary : ""
    }
    get RewardList()
    {
        var e = [];
        for (const t of this.RewardItemMap.values()) e.push(t);
        return e
    }
    get ImageSmall()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return 4 === this.State ? !this.Config.ImageSmall || this.Config.ImageSmallFemale && 0 === e ? this.Config.ImageSmallFemale : this.Config.ImageSmall : 0 === e ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_QuestTree_Chapter_Nv_Small") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_QuestTree_Chapter_Nan_Small")
    }
    get ImageLarge()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return 4 === this.State ? !this.Config.ImageLarge || this.Config.ImageLargeFemale && 0 === e ? this.Config.ImageLargeFemale : this.Config.ImageLarge : 0 === e ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNv") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNan")
    }
    static Create(e)
    {
        var t = new QuestTreeNodeData;
        t.Config = e;
        t.Id = e.Id;
        t.ChapterId = e.ChapterId;
        t.QuestIdList = e.QuestArray;
        for (const r of t.QuestIdList) ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(r) || Log_1.Log.CheckError() && Log_1.Log.Error("QuestTree", 75, "任务树节点配置了不存在的任务", ["节点Id", t.Id], ["任务Id", r]);
        const r = t.QuestId;
        for (const s of ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfo(r) ?? ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfoFromQuestConfig(r) ?? [])
        {
            var i = s[0].ItemId;
            t.RewardItemMap.has(i) ? t.RewardItemMap.get(i)[1] += s[1] : t.RewardItemMap.set(i, [s[0], s[1]])
        }
        return t
    }
    static CreateDummyNode(e)
    {
        var t = new QuestTreeNodeData;
        return t.Id = 0;
        t.ChapterId = e.ChapterId;
        t.Config = e;
        t.IsDummy = !0, t
    }
    Clear()
    {
        this.RewardItemMap.clear();
        this.QuestIdList.length = 0;
        this.PreQuestNodes.length = 0
    }
    GetAllDirectChildrenInUpArea()
    {
        if (1 !== this.Config.QuestType) return [];
        var e = [];
        for (const t of ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.values() ?? []) 1 !== t.Config.QuestType && t.Config.PreNode.includes(this.Id) && t.Config.SortOrder < 0 && e.push(t);
        return e
    }
    GetDirectChildrenGroupsInDownArea()
    {
        var e;
        s = new Map;
        if (1 !== this.Config.QuestType) return [];
        const r = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
        for (const i of r?.NodeMap.values() ?? []) 1 !== i.Config.QuestType && i.Config.PreNode.includes(this.Id) && 0 < i.Config.SortOrder && (e = 2 * i.Config.NextNode, s.has(e) || s.set(e, []), s.get(e).push(i));
        var o = new Map;
        for (const u of s.values()) u.sort((e, t) => e.Config.SortOrder - t.Config.SortOrder);
        var a = Array.from(s.keys()).sort((e, t) => (r.NodeMap.get(e)?.Config.SortOrder ?? 0) - (r.NodeMap.get(t)?.Config.SortOrder ?? 0));
        n = [];
        if (s.has(0))
        {
            var h = s.get(0);
            let t = 0;
            r = 0;
            i = 0;
            for (const M of a)
                if (0 !== M)
                {
                    o.set(M, s.get(M));
                    let e = r;
                    var l = Math.floor((t + M) / 2);
                    for (o.has(l) || o.set(l, []); e < h.length;)
                    {
                        var g = h[e];
                        if (!(g.Config.Id < M / 2)) break;
                        o.get(l).push(g), e++, i++
                    }
                    r = e;
                    t = M, n.push(l), n.push(M)
                } for (let e = i; e < h.length; e++)
            {
                var f = h[e];
                o.has(t + 1) || o.set(t + 1, []), o.get(t + 1).push(f)
            }
            n.push(t + 1)
        }
        else
            for (const d of a) o.set(d, s.get(d)), n.push(d);
        var t = [];
        for (const _ of n) o.has(_) && 0 !== o.get(_).length && t.push(o.get(_));
        return t
    }
    GetDirectChildrenGroupsInUpArea()
    {
        var e;
        t = new Map;
        if (1 !== this.Config.QuestType) return [];
        const r = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
        for (const s of r?.NodeMap.values() ?? []) 1 !== s.Config.QuestType && s.Config.PreNode.includes(this.Id) && s.Config.SortOrder < 0 && (e = s.Config.NextNode, t.has(e) || t.set(e, []), t.get(e).push(s));
        for (const o of t.values()) o.sort((e, t) => e.Config.SortOrder - t.Config.SortOrder);
        var i = [];
        for (const a of Array.from(t.keys()).sort((e, t) => (r.NodeMap.get(e)?.Config.SortOrder ?? 0) - (r.NodeMap.get(t)?.Config.SortOrder ?? 0))) i.push(t.get(a));
        return i
    }
    IsInPredecessorUnion()
    {
        return !!this.NextQuestNode && 1 < this.NextQuestNode.PreQuestNodes.length
    }
    IsFirstNodeOfPredecessorUnion()
    {
        var e;
        return !(!this.NextQuestNode || (e = this.NextQuestNode.PreQuestNodes).length <= 1 || e[0].Id !== this.Id)
    }
    IsLastNodeOfPredecessorUnion()
    {
        var e;
        return !(!this.NextQuestNode || (e = this.NextQuestNode.PreQuestNodes).length <= 1 || e[e.length - 1].Id !== this.Id)
    }
    IsLastNodeOfMainQuestChildren()
    {
        let e = [];
        var t = this.PreQuestNodes;
        if (t && 0 !== t.length)
        {
            for (const r of t)
                if (1 !== r.Config.QuestType) return !1;
            if (0 < t.length) return !1;
            t = t[0];
            e = t.GetDirectChildrenGroupsInDownArea()
        }
        else
        {
            t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId);
            e = t.GetNoParentNodeGroupList()
        }
        t = e[e.length - 1];
        return t[t.length - 1].Id === this.Id
    }
    IsLastMainNodeOfChapter()
    {
        return 1 === this.Config.QuestType && !(!this.Config.IsChapterEnding && !this.IsDummy)
    }
    GetIncludeNodes(e = !0)
    {
        if (3 !== this.Config.NodeType) return [];
        var t;
        r = [];
        for (const i of this.Config.IncludeNodes) i && i !== this.Id && (t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.ChapterId)?.NodeMap.get(i)) && (0 !== t.State || e) && r.push(t);
        return r
    }
    GetIncludeNodesProgress()
    {
        var e;
        return 3 !== this.Config.NodeType ? [0, 0] : (e = this.GetIncludeNodes(!0), [this.GetIncludeNodes(!1).length, e.length])
    }
    GetTargetDataList()
    {
        var e = [];
        if (2 === this.DisplayState)
        {
            var t = {
                Type: 2,
                TextKey: this.Config.AccessDesc
            };
            e.push(t)
        }
        else if (3 === this.State)
        {
            t = {
                Type: 2,
                Text: this.StepText,
                TextKey: "QuestTree_NoTrackInfo"
            };
            e.push(t)
        }
        else if (1 === this.State)
        {
            if (0 < this.Config.UnlockConditions.length) return this.GetCustomUnlockTargets();
            var t = this.QuestConfig?.ProvideType?.Conditions ?? [];
            r = new Map;
            for (const s of t)
            {
                var i = (r.get(s.Type) ?? 0) + 1;
                i = (r.set(s.Type, i), QuestTreeNodeUnlockConditionUtils_1.QuestTreeNodeUnlockConditionFactory.Instance.Create(s; this.QuestId, i));
                i = {
                    Type: 1,
                    TextKey: i.Text,
                    TextParam: i.TextParam,
                    IsFinished: i.IsFinished,
                    HelpId: i.HasGoto ? 0 : i.HelpId,
                    OnGoto: i.HasGoto ? i.Goto : void 0
                };
                e.push(i)
            }
        }
        return e
    }
    GetCustomUnlockTargets()
    {
        var e = [];
        t = ModelManager_1.ModelManager.QuestTreeModel.IsNodeUnlockedByServer(this.Id);
        for (const s of this.Config.UnlockConditions)
        {
            var r = ConfigManager_1.ConfigManager.QuestTreeConfig.GetNodeUnlockConditionById(s);
            if (r)
            {
                var i = {
                    Type: 1,
                    TextKey: r.Desc,
                    IsFinished: t
                };
                if (!t)
                    if (0 < r.AccessId)
                    {
                        const o = r.AccessId;
                        i.OnGoto = () =>
                        {
                            SkipTaskManager_1.SkipTaskManager.RunByConfigId(o)
                        }
                    }
                else if (0 < r.HelpId) i.HelpId = r.HelpId;
                else if (0 < r.QuestID)
                {
                    const a = r.QuestID;
                    i.OnGoto = () =>
                    {
                        ControllerHolder_1.ControllerHolder.QuestTreeController.JumpToQuest(a)
                    }
                }
                e.push(i)
            }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestTree", 113, "任务树节点配置了不存在的解锁条件", ["节点Id";
this.Id], ["解锁条件Id", s])
        }
        return e
    }
    SetBelongedNode(e)
    {
        this.BelongedNode || (this.BelongedNode = e)
    }
    get QuestConfig()
    {
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.QuestId)
    }
    get QuestId()
    {
        let e = void 0;
        t = void 0;
        for (const i of this.Config.QuestArray)
        {
            var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i);
            if (!e)
            {
                if (1 === r || 2 === r)
                {
                    e = i;
                    continue
                }
                ModelManager_1.ModelManager.QuestNewModel.GetQuest(i)?.LockByFocusMode && !this.Config.AccessDesc && (e = i)
            }
            3 === r && (t = i)
        }
        return e ?? t ?? this.Config.QuestArray[0] ?? 0
    }
    GetOnAcceptGoto()
    {
        if (2 === this.DisplayState)
        {
            if (1 === this.State)
            {
                const e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetShortMessageByQuestId(this.QuestId);
                return e ? () => (ControllerHolder_1.ControllerHolder.PhoneMsgController.QuickOpenPhoneMsgPanelViewBig(e.Id, 3), !0) : void 0
            }
            const t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.QuestId)?.GetCanAcceptMapMarkId() ?? ControllerHolder_1.ControllerHolder.QuestTreeController.TryAddMapMarkForNode(this);
            return t ? () =>
            {
                var e = {
                    MarkId: t,
                    MarkType: 12,
                    OpenFogId: 0
                };
                return ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, e), !0
            } : this.Config.AccessPath ? () => (SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Config.AccessPath), !0) : () => (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("QuestTree_QuestTrackTips"), !1)
        }
    }
    IsMoonChasingQuest()
    {
        var e = ConfigManager_1.ConfigManager.QuestTreeConfig.GetMoonChasingQuestId();
        return this.Config.QuestArray.includes(e)
    }
    HasNewTag()
    {
        return !this.IsDummy && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag) ?? new Set).has(this.Id)
    }
    RemoveNewTag()
    {
        var e;
        this.IsDummy || ((e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag) ?? new Set).add(this.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.QuestTreeNodeNewTag, e))
    }
}
exports.QuestTreeNodeData = QuestTreeNodeData;
//# sourceMappingURL=QuestTreeNodeData.js.map
