"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActiveContextTracker = void 0;
const EditorObject_1 = require("../../Common/Operation/EditorObject");
EditorObjectSelectionManager_1 = require("../../Editor/Common/EditorObjectSelectionManager");
Interface_1 = require("../../Editor/Common/Interface");
TabManager_1 = require("../../Editor/Common/TabManager");
LevelPlayManager_1 = require("../../EditorCommon/LevelPlayManager");
class ActiveContextTracker
{
    constructor()
    {
        this.rnS = !1;
        this.onS = e =>
        {
            var t = TabManager_1.TabManager.Instance.GetTabType(e);
            e = TabManager_1.TabManager.Instance.GetTabArgs(e);
            t = this.nnS(t, e);
            t && (this.snS = t)
        }
    }
    static get Instance()
    {
        return this.m || (this.m = new ActiveContextTracker);
        this.m
    }
    Start()
    {
        this.rnS || (this.rnS = !0, TabManager_1.TabManager.Instance.Reg("OnTabActivated"; this.onS))
    }
    GetLastActive()
    {
        var e = this.anS(this.snS?.SourceTabType);
        if (e) return this.snS = e;
        this.snS;
        for (const r of ActiveContextTracker.hnS)
        {
            var t = this.anS(r);
            if (t) return this.snS = t;
            this.snS
        }
    }
    anS(e)
    {
        if (void 0 !== e)
        {
            var t = this.lnS(e);
            if (void 0 !== t) return t = TabManager_1.TabManager.Instance.GetTabArgs(t);
            this.nnS(e, t)
        }
    }
    lnS(e)
    {
        try
        {
            return TabManager_1.TabManager.Instance.GetLastTabId(e)
        }
        catch
        {}
    }
    nnS(e, t)
    {
        var r = Date.now();
        switch (e)
        {
            case Interface_1.ETab.QuestEditor:
                var a = t;
                return a && a.QuestId ?
                {
                    ObjectType: "Quest",
                    PrimaryUid: (0, EditorObject_1.genQuestUid)(a.QuestId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.LevelPlayEditor:
                var a = t;
                return a && a.LevelPlayId ? (a = LevelPlayManager_1.LevelPlayManager.Instance.GetLevelPlayUidById(a.LevelPlayId)) ?
                {
                    ObjectType: "LevelPlay",
                    PrimaryUid: a,
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0 : void 0;
            case Interface_1.ETab.FlowEditor:
                a = t;
                return a && a.FlowListId && a.FlowId ?
                {
                    ObjectType: "Flow",
                    PrimaryUid: (0, EditorObject_1.genFlowUid)(a.FlowListId, a.FlowId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.EntityTemplateEditor:
                a = t;
                return a && a.TemplateId ?
                {
                    ObjectType: "EntityTemplate",
                    PrimaryUid: (0, EditorObject_1.genEntityTemplateUid)(a.TemplateId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.EntityBundleEditor:
                a = t;
                return a && a.BundleId ?
                {
                    ObjectType: "Prefab",
                    PrimaryUid: (0, EditorObject_1.genPrefabUid)(a.BundleId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.BehaviorTreeFragmentEditor:
                a = t;
                return a && a.FragmentId ?
                {
                    ObjectType: "BehaviorTreeFragment",
                    PrimaryUid: (0, EditorObject_1.genBehaviorTreeFragmentUid)(a.FragmentId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.EntityEditor:
                a = EditorObjectSelectionManager_1.EditorObjectSelectionManager.Instance.GetMostRecent(Interface_1.ETab.EntityEditor)?.Selection.EntityUids;
                return a && 0 < a.length ?
                {
                    ObjectType: "Entity",
                    PrimaryUid: a[0],
                    SourceTabType: e,
                    ActivatedAt: r
                } : (a = t) && void 0 !== a.LevelId && a.EntitiesId && 0 !== a.EntitiesId.length ?
                {
                    ObjectType: "Entity",
                    PrimaryUid: (0, EditorObject_1.genEntityUid)(a.LevelId, a.EntitiesId[0]),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            default:
                return
        }
    }
}(exports.ActiveContextTracker = ActiveContextTracker).hnS = [Interface_1.ETab.EntityEditor, Interface_1.ETab.EntityTemplateEditor, Interface_1.ETab.EntityBundleEditor, Interface_1.ETab.QuestEditor, Interface_1.ETab.LevelPlayEditor, Interface_1.ETab.FlowEditor, Interface_1.ETab.BehaviorTreeFragmentEditor];
//# sourceMappingURL=ActiveContextTracker.js.map
