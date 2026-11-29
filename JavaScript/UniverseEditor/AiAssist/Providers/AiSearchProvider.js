"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiSearchProvider = void 0;
const EntityUid_1 = require("../../Common/Operation/EntityUid");
EditorObjectRelationManager_1 = require("../../EditorCommon/EditorObjectRelationManager");
EntityTemplateManager_1 = require("../../EditorCommon/EntityTemplateManager");
GlobalContext_1 = require("../../EditorCommon/GlobalContext");
BehaviorTree_1 = require("../../EditorCommon/Operations/BehaviorTree");
EditorReferenceScanner_1 = require("../../EditorCommon/Operations/EditorReferenceScanner");
DataPathUtil_1 = require("../Tools/Shared/DataPathUtil");
DEFAULT_MAX_RESULTS = 50;
btNodeNames = {
    Start: "Start",
    Sequence: "Sequence",
    Select: "Select",
    ParallelSelect: "ParallelSelect",
    ConditionSelector: "ConditionSelector",
    AlwaysTrue: "AlwaysTrue",
    AlwaysFalse: "AlwaysFalse",
    Repeater: "Repeater"
};

function isMatch(e, t, a)
{
    return void 0 !== e && (e = e.toLowerCase(), a ? e === t : e.includes(t))
}
class AiSearchProvider
{
    constructor(e)
    {
        this.tvS = e?.TemplateMgr ?? EntityTemplateManager_1.EntityTemplateManager.Instance
    }
    SearchObjects(e)
    {
        var t = e.Keyword;
        if (0 === t.length) return {
            Items: [],
            Total: 0
        };
        var a = t.toLowerCase();
        r = e.WholeWord ?? !1;
        i = e.ObjectTypes ? new Set(e.ObjectTypes) : void 0;
        n = [];
        let o = 0;
        var l, s;
        c = Math.max(0, e.Offset ?? 0);
        d = Math.max(0, e.MaxResults ?? DEFAULT_MAX_RESULTS);
        for ([l, s] of EditorObjectRelationManager_1.editorObjectRelationManager.EditorObjectRelationMap)
        {
            var h = s.Obj.ObjType;
            i && !i.has(h) || !(h = this.CvS(l, s.Obj, a, r)) || (o += 1) <= c || n.length < d && n.push(h)
        }
        return {
            Items: n,
            Total: o
        }
    }
    SearchFields(e)
    {
        var t = e.Operator ?? "equals";
        a = e.Value;
        if ("string" == typeof a && a.length <= 0) return {
            Items: [],
            Total: 0
        };
        var r = "string" == typeof a && ("contains" === t || "equals" === t);
        i = e.ObjectTypes ? new Set(e.ObjectTypes) : void 0;
        n = e.ScopeUids ?? Array.from(EditorObjectRelationManager_1.editorObjectRelationManager.EditorObjectRelationMap.keys());
        o = [];
        let l = 0;
        var s = Math.max(0, e.Offset ?? 0);
        c = Math.max(0, e.MaxResults ?? DEFAULT_MAX_RESULTS);
        for (const _ of n)
        {
            var d, h;
            u = EditorObjectRelationManager_1.editorObjectRelationManager.EditorObjectRelationMap.get(_);
            u && (d = u.Obj.ObjType, i && !i.has(d) || (h = this.pvS(u.Obj, d, _); 0 === (h = r ? this.vvS(h.Data, h.ScanType, a, "equals" === t, h.LevelId) : this.yvS(u.Obj, a, t)).length) || (l += 1) <= s || c <= o.length || o.push(
            {
                Uid: _,
                ObjectType: d,
                DisplayName: EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(_),
                Matches: h
            }))
        }
        return {
            Items: o,
            Total: l
        }
    }
    pvS(e, t, a)
    {
        return "Entity" === t ?
        {
            Data: this.tvS.DecompressEntityData(e),
            LevelId: (0, EntityUid_1.getLevelIdByEntityUid)(a),
            ScanType: "Entity"
        } : "PrefabElement" === t ?
        {
            Data: e.EntityData,
            LevelId: void 0,
            ScanType: "Entity"
        } :
        {
            Data: e,
            LevelId: void 0,
            ScanType: t
        }
    }
    vvS(e, t, a, r, i)
    {
        void 0 !== i && GlobalContext_1.globalContext.Push("LevelId", i);
        let n = [];
        try
        {
            n = (0, EditorReferenceScanner_1.scanKeywordInEditor)(e, t, a, r)
        }
        finally
        {
            void 0 !== i && GlobalContext_1.globalContext.Pop("LevelId")
        }
        return n.map(e => (
        {
            FieldPath: e.DataPath ?? "",
            FieldName: e.DataName ?? "",
            MatchedValue: String(e.Value ?? "")
        }))
    }
    yvS(e, r, i)
    {
        const n = [];
        return this.SvS(e, "", (e, t) =>
        {
            var a;
            this.MvS(t, r, i) && (a = (0, DataPathUtil_1.getLastKeyName)(e), n.push(
            {
                FieldPath: e,
                FieldName: a || e,
                MatchedValue: String(t ?? "")
            }))
        }), n
    }
    SvS(e, a, r)
    {
        if (Array.isArray(e)) e.forEach((e, t) =>
        {
            t = (0, DataPathUtil_1.appendIndex)(a, t);
            r(t, e);
            this.SvS(e, t, r)
        });
        else if (null == e || "object" != typeof e) a && r(a, e);
        else
            for (var [t, i] of Object.entries(e))
            {
                t = (0, DataPathUtil_1.appendKey)(a, t);
                r(t, i);
                this.SvS(i, t, r)
            }
    }
    CvS(e, t, a, r)
    {
        var i = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjDisplayName(e);
        n = EditorObjectRelationManager_1.editorObjectRelationManager.GetEditorObjFilePath(e);
        if (isMatch(e, a, r)) return this.EvS(e, t, i, n, "uid", void 0);
        if (isMatch(i, a, r)) return this.EvS(e, t, i, n, "name", void 0);
        if (n && isMatch(n, a, r)) return this.EvS(e, t, i, n, "path", void 0);
        if ("Quest" === t.ObjType || "LevelPlay" === t.ObjType || "BehaviorTreeFragment" === t.ObjType)
        {
            a = this.IvS(t, a, r);
            if (0 < a.length) return this.EvS(e, t, i, n, "bt_node", a)
        }
    }
    MvS(e, t, a)
    {
        switch (a)
        {
            case "contains":
                return String(e ?? "").toLowerCase().includes(String(t ?? "").toLowerCase());
            case "greater_than":
                return Number(e) > Number(t);
            case "less_than":
                return Number(e) < Number(t);
            default:
                return e === t
        }
    }
    EvS(e, t, a, r, i, n)
    {
        return {
            Uid: e,
            ObjectType: t.ObjType,
            DisplayName: a,
            FilePath: r,
            MatchedBy: i,
            SubMatches: n
        }
    }
    IvS(e, a, r)
    {
        if ("Quest" !== e.ObjType && "LevelPlay" !== e.ObjType && "BehaviorTreeFragment" !== e.ObjType) return [];
        e = e.Tree?.Root;
        if (!e) return [];
        const i = [];
        return BehaviorTree_1.behaviorTreeOp.ForEachBtNode(e; e =>
        {
            var t = btNodeNames[e.Type] ?? String(e.Type);
            (isMatch(t, a, r) || isMatch(e.Desc, a, r)) && i.push(
            {
                Type: t,
                Name: e.Desc ?? "",
                Id: e.Id
            })
        }), i
    }
}
exports.AiSearchProvider = AiSearchProvider;
//# sourceMappingURL=AiSearchProvider.js.map
