"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeData = exports.RoverlikeTalentNodeData = exports.RoverlikeTalentTreeNodeRowData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoverlikeTalentTreeDefine_1 = require("../View/Talent/RoverlikeTalentTreeDefine");
class RoverlikeTalentTreeNodeRowData
{
    constructor(t, e)
    {
        this.Row = 0;
        this.NodeList = [];
        this.Row = t;
        this.NodeList = e
    }
}
exports.RoverlikeTalentTreeNodeRowData = RoverlikeTalentTreeNodeRowData;
class RoverlikeTalentNodeData
{
    constructor(t)
    {
        this.Myv = [];
        this.dcg = !0;
        this.Eyv = 0;
        this.Uqv = !1;
        this.Dqv = 0;
        this.SetNodeToggleState = void 0;
        this.Myv = t
    }
    get LevelConfigs()
    {
        return this.Myv
    }
    get HeadConfig()
    {
        return this.Myv[0]
    }
    get MaxLevel()
    {
        return this.Myv.length
    }
    get CurLevel()
    {
        return this.Eyv
    }
    set CurLevel(t)
    {
        t < 0 ? this.Eyv = 0 : t > this.MaxLevel ? this.Eyv = this.MaxLevel : this.Eyv = t
    }
    get IsUnLock()
    {
        return this.Uqv
    }
    get IsServerUnlocked()
    {
        return this.Uqv
    }
    set IsServerUnlocked(t)
    {
        this.Uqv = t
    }
    get ActiveLevel()
    {
        return this.Dqv
    }
    set ActiveLevel(t)
    {
        this.Dqv = Math.max(0, t)
    }
    get Row()
    {
        return this.HeadConfig.Row
    }
    get Index()
    {
        return this.HeadConfig.Column - 1
    }
    get State()
    {
        return this.IsUnLock ? this.IsMaxLevel ? 2 : 1 : 0
    }
    get IsMaxLevel()
    {
        return this.Eyv >= this.MaxLevel
    }
    set IsFinishPreCondition(t)
    {
        this.dcg = t
    }
    get IsFinishPreCondition()
    {
        return this.dcg
    }
    get CurrentLevelConfig()
    {
        if (this.IsUnLock) return this.Myv[this.Eyv - 1]
    }
    get NextLevelConfig()
    {
        if (!this.IsMaxLevel) return this.Myv[this.Eyv]
    }
    get NextLevelCost()
    {
        return this.NextLevelConfig?.Consule ?? 0
    }
    get NextLevelId()
    {
        return this.NextLevelConfig?.Id ?? 0
    }
    get CurrentDescTextId()
    {
        return (this.CurrentLevelConfig ?? this.HeadConfig).Desc
    }
    get CurrentDescParams()
    {
        return (this.CurrentLevelConfig ?? this.HeadConfig).Params
    }
    get NextLevelDescTextId()
    {
        return this.NextLevelConfig?.Desc ?? ""
    }
    get NextLevelDescParams()
    {
        return this.NextLevelConfig?.Params ?? []
    }
}
exports.RoverlikeTalentNodeData = RoverlikeTalentNodeData;
class RoverlikeTalentTreeData
{
    constructor()
    {
        this.ActivityId = 0;
        this.TalentPointItemId = 0;
        this.NodeIdMap = new Map;
        this.NodeList = [];
        this.NodeColumnList = [];
        this.ColumnIndexMap = new Map;
        this.LevelIdToHeadIdMap = new Map;
        this.CurSelectNode = void 0;
        this.OnClickNode = void 0;
        this.MaxRow = 0;
        this.NodeRowMap = new Map;
        this.RowDataList = [];
        this.LineActiveMap = [];
        this.tly = new Set;
        this.ily = new Set;
        this.Iyv = !1
    }
    static IsSameNode(t, e)
    {
        return t.Row === e.Row && t.Column === e.Column
    }
    static Tyv(t)
    {
        return 1e4 * t.Column + t.Row
    }
    PhraseEx(t, e, i)
    {
        this.ActivityId = t;
        this.TalentPointItemId = e;
        this.Iyv || (this.Ryv(); this.Iyv = !0);
        this.UpdateTalentStateByServer(i.oPv ?? [], i.P_v ?? [], !0)
    }
    Ryv()
    {
        this.NodeIdMap.clear();
        this.NodeList.length = 0;
        this.NodeColumnList = [];
        this.ColumnIndexMap.clear();
        this.LevelIdToHeadIdMap.clear();
        this.CurSelectNode = void 0;
        this.OnClickNode = void 0;
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetTalentTreeConfigList();
        if (0 !== t.length)
        {
            var e = new Map;
            i = [];
            for (const h of t)
            {
                var s = RoverlikeTalentTreeData.Tyv(h);
                let t = e.get(s);
                t || (t = [], e.set(s, t), i.push(s)), t.push(h)
            }
            const n = new Map;
            for (const a of i)
            {
                var r = e.get(a);
                o = (r.sort((t, e) => t.Consule !== e.Consule ? t.Consule - e.Consule : t.Id - e.Id), new RoverlikeTalentNodeData(r));
                this.NodeIdMap.set(o.HeadConfig.Id, o);
                this.NodeList.push(o);
                for (const l of r) this.LevelIdToHeadIdMap.set(l.Id, o.HeadConfig.Id);
                let t = n.get(o.HeadConfig.Column);
                t || (t = [], n.set(o.HeadConfig.Column, t)), t.push(o)
            }
            t = Array.from(n.keys()).sort((t, e) => t - e);
            this.NodeColumnList = t.map((t, e) =>
            {
                this.ColumnIndexMap.set(t, e);
                e = n.get(t);
                return e.sort((t, e) => t.HeadConfig.Row - e.HeadConfig.Row), e
            });
            this.NodeList.sort((t, e) => t.HeadConfig.Column !== e.HeadConfig.Column ? t.HeadConfig.Column - e.HeadConfig.Column : t.HeadConfig.Row - e.HeadConfig.Row);
            this.xqv();
            this.RefreshLineActiveMap()
        }
    }
    xqv()
    {
        this.NodeRowMap.clear();
        this.RowDataList.length = 0;
        this.MaxRow = 0;
        for (const i of this.NodeList)
        {
            let t = this.NodeRowMap.get(i.Row);
            t || (t = []; this.NodeRowMap.set(i.Row, t)), t.push(i);
            this.MaxRow = Math.max(this.MaxRow, i.Row)
        }
        for (var [t, e] of this.NodeRowMap.entries()) e.sort((t, e) => t.Index - e.Index);
        this.RowDataList.push(new RoverlikeTalentTreeNodeRowData(t, e));
        this.RowDataList.sort((t, e) => t.Row - e.Row)
    }
    Reset()
    {
        this.CurSelectNode = void 0;
        this.OnClickNode = void 0
    }
    GetColumnIndex(t)
    {
        return this.ColumnIndexMap.get(t) ?? -1
    }
    GetNodeData(t)
    {
        var e = this.NodeIdMap.get(t);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 100, "获取RoverlikeTalentNodeData失败", ["Id", t]), e
    }
    GetDefaultSelectNode()
    {
        let t = void 0;
        e = void 0;
        i = void 0;
        for (const s of this.NodeList) s.IsMaxLevel || (s.IsServerUnlocked ? (this.ESy(e, s) && (e = s); this.IsTalentCanUnlock(s) && this.ESy(t, s) && (t = s)) : this.ISy(i, s) && (i = s));
        return t ?? e ?? i ?? (0 < this.NodeList.length ? this.NodeList[this.NodeList.length - 1] : void 0)
    }
    ESy(t, e)
    {
        return !t || (e.Row !== t.Row ? e.Row > t.Row : e.Index < t.Index)
    }
    ISy(t, e)
    {
        return !t || (e.Row !== t.Row ? e.Row < t.Row : e.Index < t.Index)
    }
    SelectNode(t)
    {
        !t || this.CurSelectNode && this.CurSelectNode.HeadConfig.Id === t.HeadConfig.Id || (this.CurSelectNode = t)
    }
    GetTalentCoinNum()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.GetCurrency(this.TalentPointItemId)
    }
    UpdateTalentStateByServer(t, e; i = !1)
    {
        this.rly(t, e);
        this.oly();
        this.RefreshLineActiveMap(), i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
    UpdateUnlockTalentIds(t; e = !0)
    {
        this.rly([], t);
        this.oly(), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
    rly(t, e)
    {
        for (const i of t) this.tly.add(i);
        this.ily.add(i);
        for (const s of e) this.ily.add(s)
    }
    oly()
    {
        for (const i of this.NodeIdMap.values())
        {
            let t = 0;
            e = !1;
            for (const s of i.LevelConfigs) this.tly.has(s.Id) && (t += 1);
            this.ily.has(s.Id) && (e = !0);
            i.CurLevel = t;
            i.ActiveLevel = t;
            i.IsServerUnlocked = e;
            i.IsFinishPreCondition = e
        }
    }
    GetTalentProgress()
    {
        let t = 0;
        for (const e of this.NodeList) e.IsMaxLevel && (t += 1);
        return t + "/" + this.NodeList.length
    }
    IsPreNodeAllUnlock(t)
    {
        for (const i of t.HeadConfig.PostId)
        {
            var e = this.NodeIdMap.get(i);
            if (e && !e.IsMaxLevel) return !1
        }
        return !0
    }
    IsTalentCanUnlock(t)
    {
        return !t.IsMaxLevel && !!t.IsServerUnlocked && this.GetTalentCoinNum() >= t.NextLevelCost
    }
    IsTalentTreeHasRedDot()
    {
        for (const t of this.NodeList)
            if (this.IsTalentCanUnlock(t)) return !0;
        return !1
    }
    UpdateTalentLevelByActivatedIds(t; e = !1)
    {
        for (const s of this.NodeIdMap.values()) s.CurLevel = 0;
        var i = new Set(t);
        for (const r of this.NodeIdMap.values())
        {
            let t = 0;
            for (const o of r.LevelConfigs) i.has(o.Id) && (t += 1);
            r.CurLevel = t
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
    LocalUnlockNextTalentLevel(t)
    {
        var e;
        t = this.NodeIdMap.get(t);
        return !(!t || t.IsMaxLevel || (0 < (e = t.NextLevelId) && (this.tly.add(e); this.ily.add(e)), t.CurLevel += 1; t.IsServerUnlocked = !0; this.RefreshLineActiveMap(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId), 0))
    }
    Bqv(t)
    {
        var e = [];
        for (const s of t.HeadConfig.PostId)
        {
            var i = this.LevelIdToHeadIdMap.get(s) ?? s;
            i = this.NodeIdMap.get(i);
            i && e.push(i)
        }
        return e
    }
    gT(e, i)
    {
        var s = [];
        for (let t = e.Row + 1; t < i.Row; t++) s.push([t, i.Index + RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_MID_LINE_OFFSET]);
        s.push([e.Row, e.Index + RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_BOTTOM_LINE_OFFSET]), s.push([i.Row, i.Index + RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_TOP_LINE_OFFSET]);
        var r = Math.max(e.Index, i.Index);
        for (let t = Math.min(e.Index, i.Index); t < r; t++) s.push([e.Row, t + RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET]);
        return s
    }
    B2C(t, e)
    {
        return t.IsMaxLevel && e.IsMaxLevel
    }
    RefreshLineActiveMap()
    {
        this.LineActiveMap.forEach(t =>
        {
            t.clear()
        });
        for (const n of this.NodeList)
            for (const h of this.Bqv(n))
            {
                var t, e;
                i = h.Row <= n.Row ? h : n;
                s = h.Row <= n.Row ? n : h;
                r = this.gT(i, s);
                o = this.B2C(i, s);
                for ([t, e] of r) this.LineActiveMap[t] || (this.LineActiveMap[t] = new Map), !0 !== this.LineActiveMap[t].get(e) && this.LineActiveMap[t].set(e, o)
            }
    }
    IsDotVisible(t, e)
    {
        for (const i of this.NodeRowMap.get(t) ?? [])
            if (i.Index === e) return !0;
        for (const s of this.NodeRowMap.get(t + 1) ?? [])
            if (s.Index === e) return !0;
        return !1
    }
}
exports.RoverlikeTalentTreeData = RoverlikeTalentTreeData;
//# sourceMappingURL=RoverlikeTalentTreeData.js.map
