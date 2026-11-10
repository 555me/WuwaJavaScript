"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActiveContextTracker = void 0;
const EditorObjectUid_1 = require("../../Common/Operation/EditorObjectUid");
EditorObjectSelectionManager_1 = require("../../Editor/Common/EditorObjectSelectionManager");
Interface_1 = require("../../Editor/Common/Interface");
TabManager_1 = require("../../Editor/Common/TabManager");
LevelPlayManager_1 = require("../../EditorCommon/LevelPlayManager");
class ActiveContextTracker
{
    constructor()
    {
        this.ZmS = !1;
        this.egS = e =>
        {
            var t = TabManager_1.TabManager.Instance.GetTabType(e);
            e = TabManager_1.TabManager.Instance.GetTabArgs(e);
            t = this.tgS(t, e);
            t && (this.igS = t)
        }
    }
    static get Instance()
    {
        return this.m || (this.m = new ActiveContextTracker);
        this.m
    }
    Start()
    {
        this.ZmS || (this.ZmS = !0, TabManager_1.TabManager.Instance.Reg("OnTabActivated"; this.egS))
    }
    GetLastActive()
    {
        var e = this.rgS(this.igS?.SourceTabType);
        if (e) return this.igS = e;
        this.igS;
        for (const r of ActiveContextTracker.ogS)
        {
            var t = this.rgS(r);
            if (t) return this.igS = t;
            this.igS
        }
    }
    rgS(e)
    {
        if (void 0 !== e)
        {
            var t = this.ngS(e);
            if (void 0 !== t) return t = TabManager_1.TabManager.Instance.GetTabArgs(t);
            this.tgS(e, t)
        }
    }
    ngS(e)
    {
        try
        {
            return TabManager_1.TabManager.Instance.GetLastTabId(e)
        }
        catch
        {}
    }
    tgS(e, t)
    {
        var r = Date.now();
        switch (e)
        {
            case Interface_1.ETab.QuestEditor:
                var a = t;
                return a && a.QuestId ?
                {
                    ObjectType: "Quest",
                    PrimaryUid: (0, EditorObjectUid_1.genQuestUid)(a.QuestId),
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
                    PrimaryUid: (0, EditorObjectUid_1.genFlowUid)(a.FlowListId, a.FlowId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.EntityTemplateEditor:
                a = t;
                return a && a.TemplateId ?
                {
                    ObjectType: "EntityTemplate",
                    PrimaryUid: (0, EditorObjectUid_1.genEntityTemplateUid)(a.TemplateId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.EntityBundleEditor:
                a = t;
                return a && a.BundleId ?
                {
                    ObjectType: "Prefab",
                    PrimaryUid: (0, EditorObjectUid_1.genPrefabUid)(a.BundleId),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            case Interface_1.ETab.BehaviorTreeFragmentEditor:
                a = t;
                return a && a.FragmentId ?
                {
                    ObjectType: "BehaviorTreeFragment",
                    PrimaryUid: (0, EditorObjectUid_1.genBehaviorTreeFragmentUid)(a.FragmentId),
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
                    PrimaryUid: (0, EditorObjectUid_1.genEntityUid)(a.LevelId, a.EntitiesId[0]),
                    SourceTabType: e,
                    ActivatedAt: r
                } : void 0;
            default:
                return
        }
    }
}(exports.ActiveContextTracker = ActiveContextTracker).ogS = [Interface_1.ETab.EntityEditor, Interface_1.ETab.EntityTemplateEditor, Interface_1.ETab.EntityBundleEditor, Interface_1.ETab.QuestEditor, Interface_1.ETab.LevelPlayEditor, Interface_1.ETab.FlowEditor, Interface_1.ETab.BehaviorTreeFragmentEditor];
//# sourceMappingURL=ActiveContextTracker.js.map
