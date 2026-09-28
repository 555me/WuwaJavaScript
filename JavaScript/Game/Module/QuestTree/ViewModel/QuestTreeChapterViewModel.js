"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeChapterViewModel = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
QuestTreeNodeLocatingHelper_1 = require("../View/ChapterView/QuestTreeNodeLocatingHelper");
class QuestTreeChapterViewModel
{
    constructor()
    {
        this.l_m = !1;
        this.ZDd = [];
        this.eUd = [];
        this.Orm = [];
        this.MaxToggleHeight = 0;
        this.SelectedData = void 0;
        this.LocatingHelper = void 0;
        this.NodeHeightDeltaMap = new Map;
        this.View = void 0;
        this.LastSelectedDataCache = void 0;
        this.ShouldLocateToDefaultNode = !0
    }
    get OverrideLockReasonGoto()
    {
        return !!this.View && this.l_m
    }
    SetOverrideLockReasonGoto(e)
    {
        this.l_m = e
    }
    get MaxTopHeight()
    {
        let e = 0;
        for (const t of this.NodeHeightDeltaMap.values()) t[0] > e && (e = t[0]);
        return e
    }
    get MaxBottomHeight()
    {
        let e = 0;
        for (const t of this.NodeHeightDeltaMap.values()) t[1] > e && (e = t[1]);
        return e
    }
    static Create()
    {
        return new QuestTreeChapterViewModel
    }
    InitLocatingHelper(e)
    {
        this.LocatingHelper || (this.LocatingHelper = new QuestTreeNodeLocatingHelper_1.QuestTreeNodeLocatingHelper(e))
    }
    OnViewOpen(e)
    {
        this.View = e
    }
    OnViewClose()
    {
        this.Clear();
        this.View = void 0
    }
    Clear()
    {
        this.ZDd.length = 0;
        this.eUd.length = 0;
        this.Orm.length = 0;
        this.SelectedData = void 0;
        this.LastSelectedDataCache = void 0;
        this.ShouldLocateToDefaultNode = !0;
        this.LocatingHelper && (this.LocatingHelper.Clear(); this.LocatingHelper = void 0)
    }
    AddOnSelectedDataChange(e)
    {
        this.ZDd.push(e)
    }
    RemoveOnSelectedDataChange(e)
    {
        e = this.ZDd.indexOf(e); -
        1 !== e && this.ZDd.splice(e, 1)
    }
    SelectData(e)
    {
        (this.SelectedData = e) && (this.LastSelectedDataCache = e);
        this.tUd()
    }
    AddOnLocatingNode(e)
    {
        this.eUd.push(e)
    }
    RemoveOnLocatingNode(e)
    {
        e = this.eUd.indexOf(e); -
        1 !== e && this.eUd.splice(e, 1)
    }
    LocateToNode(e; t = !0)
    {
        for (const i of this.eUd) i(e, t)
    }
    SetShouldLocateToDefaultNode(e)
    {
        this.ShouldLocateToDefaultNode = e
    }
    RecordHeightBalanceValue(e, t, i)
    {
        this.NodeHeightDeltaMap.set(e, [t, i])
    }
    RemoveHeightBalanceValue(e)
    {
        this.NodeHeightDeltaMap.delete(e)
    }
    RecordToggleHeight(e)
    {
        e > this.MaxToggleHeight && (this.MaxToggleHeight = e)
    }
    tUd()
    {
        for (const e of this.ZDd) e(this.SelectedData)
    }
    AddOnUpdateNode(e)
    {
        this.Orm.push(e)
    }
    RemoveOnUpdateNode(e)
    {
        e = this.Orm.indexOf(e); -
        1 !== e && this.Orm.splice(e, 1)
    }
    NotifyUpdateNode()
    {
        for (const e of this.Orm) e()
    }
    async RefreshViewByData(e; t = !0)
    {
        this.View && (t && await ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreenAsync("Start", "QuestTreeViewRefresh"), await this.View.RefreshByData(e), t) && (await TimerSystem_1.TimerSystem.Wait(500), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close", "QuestTreeViewRefresh"))
    }
}
exports.QuestTreeChapterViewModel = QuestTreeChapterViewModel;
//# sourceMappingURL=QuestTreeChapterViewModel.js.map
