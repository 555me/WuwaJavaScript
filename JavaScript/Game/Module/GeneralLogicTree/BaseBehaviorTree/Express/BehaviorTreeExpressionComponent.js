"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BehaviorTreeExpressionComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MapDefine_1 = require("../../../Map/MapDefine"),
    TrackDefine_1 = require("../../../Track/TrackDefine"),
    GeneralLogicTreeUtil_1 = require("../../GeneralLogicTreeUtil"),
    CheckPointEffectController_1 = require("./CheckPointEffectController"),
    TrackEffectExpressController_1 = require("./TrackEffectExpressController"),
    TrackMarkExpressController_1 = require("./TrackMarkExpressController"),
    TrackTextExpressController_1 = require("./TrackTextExpressController");
class BehaviorTreeExpressionComponent {
    constructor(e) {
        this.Yre = e, this.yQt = void 0, this.IQt = void 0, this.TQt = void 0, this.LQt = void 0, this.Shg = !1,
            this.DQt = (e, t, i, r) => {
                6 === e.Type && (e = this.Yre.GetNode(e.NodeId)) && (this.yQt?.UpdateOnNodeStatusChange(e, i, r), e
                    .ContainTag(1) || (this.TQt?.UpdateOnNodeStatusChange(this.Yre, e, i), !this.Yre
                        .IsTrackBoundToParent) || i !== Protocol_1.Aki.Protocol.BNs._5n && i !== Protocol_1.Aki
                    .Protocol.BNs.Proto_CompletedSuccess && i !== Protocol_1.Aki.Protocol.BNs
                    .Proto_CompletedFailed || (r = ModelManager_1.ModelManager.GeneralLogicTreeModel
                        .GetBehaviorTree(this.Yre.BoundParentTreeId)) && r.BindingExpressionHolder
                    ?.GetCurFocusLevelPlayId() === this.Yre.TreeConfigId && (r?.BindingExpressionHolder
                        ?.OnBindingNodeTextUpdate(), r?.BindingExpressionHolder?.OnBindingNodeTrackMarkUpdate())
                    )
            }, this.RSe = (t, e, i, r) => {
                if (6 === t.Type) {
                    t = this.Yre.GetNode(t.NodeId);
                    if (t && "ChildQuest" === t.NodeType && t.ContainTag(0) && !t.ContainTag(1)) {
                        let e = !1;
                        e = 1 === r ? i === Protocol_1.Aki.Protocol.FNs.Proto_CQNS_EnterAction || i === Protocol_1
                            .Aki.Protocol.FNs.Proto_CQNS_Progress : t.ShowTipBeforeEnterActions && i === Protocol_1
                            .Aki.Protocol.FNs.Proto_CQNS_EnterAction || !t.ShowTipBeforeEnterActions && i ===
                            Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Progress;
                        r = i === Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Finished;
                        this.TQt?.UpdateOnChildQuestNodeStatusChange(t, e, r), this.LQt
                            ?.UpdateOnChildQuestNodeStatusChange(t, e, r), this.IQt
                            ?.UpdateOnChildQuestNodeStatusChange(t, e, r), this.Yre.IsBindingLevelPlayTrack && this
                            .EnableTrack(!1), this.Yre.IsTrackBoundToParent && (e || r) && (i = ModelManager_1
                                .ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.Yre.BoundParentTreeId)) &&
                            i.BindingExpressionHolder?.GetCurFocusLevelPlayId() === this.Yre.TreeConfigId && i
                            ?.BindingExpressionHolder?.OnBindingNodeTrackMarkUpdate()
                    }
                }
            }, this.UQt = (e, t, i) => {
                this.Yre.TreeIncId === e && (this.yQt?.OnSuspend(t, i), this.TQt?.OnSuspend(i))
            }, this.AQt = e => {
                this.Yre.TreeIncId === e && (this.yQt?.OnCancelSuspend(), this.TQt?.OnCancelSuspend())
            }, this.PQt = () => {
                this.IQt?.OnBattleViewActive()
            }, this.xQt = () => {
                this.IQt?.OnBattleViewHide()
            }, this.wQt = (t, i) => {
                if (t && 6 === t.Type && i && t.TreeIncId === this.Yre.TreeIncId) {
                    let e = void 0;
                    switch (i.nvs) {
                        case "vEs":
                            e = i.vEs.TEs;
                            break;
                        case "mEs":
                            e = i.mEs.SEs;
                            break;
                        case "gEs":
                            e = [];
                            for (const r of i.gEs.DEs) e.concat(r.PEs);
                            break;
                        case "MEs":
                            e = i.MEs.F4n
                    }(this.TQt?.GetNodeTrackMarkCreator(t.NodeId))
                    ?.OnNodeProgressChanged(e)
                }
            }, this.BQt = e => {
                e = this.Yre.TreeIncId === e;
                this.yQt?.OnBtApplyExpressionOccupation(e), this.TQt?.OnBtApplyExpressionOccupation(e), this.IQt
                    ?.OnBtApplyExpressionOccupation(e), this.LQt?.OnBtApplyExpressionOccupation(e)
            }, this.bQt = e => {
                e = this.Yre.TreeIncId === e;
                this.yQt?.OnBtReleaseExpressionOccupation(e), this.TQt?.OnBtReleaseExpressionOccupation(e), this.IQt
                    ?.OnBtReleaseExpressionOccupation(e), this.LQt?.OnBtReleaseExpressionOccupation(e)
            }, this.yQt = new TrackTextExpressController_1.TrackTextExpressController(e), this.TQt =
            new TrackMarkExpressController_1.TrackMarkExpressController(e), this.IQt =
            new TrackEffectExpressController_1.TrackEffectExpressController(this, e), this.LQt =
            new CheckPointEffectController_1.CheckPointEffectController(e)
    }
    Init() {
        this.tQt(), this.Shg = !0
    }
    Dispose() {
        this.EnableTrack(!1, 2), this.yQt?.Clear(), this.TQt?.Clear(), this.IQt?.Clear(), this.LQt
            ?.EnableAllEffects(!1), this.iQt(), this.Shg = !1
    }
    EnableTrack(e, t = 0, i = !1) {
        this.Yre.IsTrackBoundToParent && !i ? Log_1.Log.CheckInfo() && Log_1.Log.Info("GeneralLogicTree", 74,
            "当前玩法追踪绑定于父任务，不能独立设置追踪状态", ["当前玩法", this.Yre.TreeConfigId]) : (this.yQt?.EnableTrack(e, t), this.TQt
            ?.EnableTrack(e), this.IQt?.EnableTrack(e), this.LQt?.EnableAllEffects(e))
    }
    RefreshMapMark(e) {
        this.TQt?.EnableTrack(e)
    }
    ForceSetAllMapMarksVisible(e) {
        var t;
        for ([, t] of this.TQt?.GetAllTrackMarkCreator() ?? []) t.ForceSetAllMarksVisible(e)
    }
    StartTextExpress(e = 0) {
        this.yQt?.StartTextExpress(e)
    }
    EndTextExpress(e = 0) {
        this.yQt?.EndTextExpress(e)
    }
    GetNodeTrackPosition(e) {
        return (this.TQt?.GetNodeTrackMarkCreator(e))
            ?.GetDefaultTrackPosition()
    }
    GetClosestMapMarkId() {
        if (!this.TQt) return 0;
        var e = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (!e) return 0;
        var t, i = this.TQt?.GetAllTrackMarkCreator();
        let r = MathUtils_1.MathUtils.MaxFloat,
            s = 0;
        for ([, t] of i) {
            var n = t.GetWorldMapTrackPositions();
            if (n)
                for (var [o, h] of n) {
                    h = this.pW1(e, h);
                    h < r && (r = h, s = o)
                }
        }
        return s
    }
    GetTrackAreaInfo(e) {
        return (this.TQt?.GetNodeTrackMarkCreator(e))
            ?.GetTrackAreaInfo()
    }
    GetDefaultMark(e) {
        return (this.TQt?.GetNodeTrackMarkCreator(e))
            ?.DefaultMapMarkId
    }
    GetTrackDistance(e) {
        var t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        return t && (e = this.GetNodeTrackPosition(e)) ? this.pW1(t, e) : TrackDefine_1.INVALID_TRACKDISTANCE
    }
    GetRangeMarkSize(e) {
        e = this.TQt?.GetNodeTrackMarkCreator(e);
        return e ? e.MarkRange : 0
    }
    GetRangeMarkShowDis(e) {
        return (this.TQt?.GetNodeTrackMarkCreator(e))
            .RangeMarkShowDis
    }
    CheckCanShow(e) {
        if (this.Yre.ContainTag(10)) return !0;
        var t = this.Yre.GetAllNodes();
        if (t && 0 !== t.size)
            for (var [, i] of t)
                if (!i.ContainTag(3) && i.ContainTag(0) && (!e || e(i))) return !0;
        return !1
    }
    CheckCanShowTrackExpression() {
        return this.CheckCanShow(e => !e.ContainTag(1))
    }
    CreateMapMarks() {
        this.TQt?.CreateMapMarks()
    }
    GetBlackBoard() {
        return this.Yre
    }
    CreateShowData() {
        return this.Yre.CreateShowData()
    }
    UpdateLevelPlayConditionalMarks() {
        this.TQt?.UpdateLevelPlayConditionalMarks()
    }
    get BoundParentTreeId() {
        return this.Yre.BoundParentTreeId
    }
    set BoundParentTreeId(e) {
        this.Yre.BoundParentTreeId = e
    }
    get BoundParentNodeId() {
        return this.Yre.BoundParentNodeId
    }
    set BoundParentNodeId(e) {
        this.Yre.BoundParentNodeId = e
    }
    get IsValid() {
        return this.Shg
    }
    tQt() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, this.PQt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.DisActiveBattleView, this.xQt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.GeneralLogicTreeApplyExpressionOccupation, this.BQt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeReleaseExpressionOccupation, this.bQt),
            EventSystem_1.EventSystem.AddWithTarget(this.Yre, EventDefine_1.EEventName
                .OnLogicTreeChildQuestNodeStatusChange, this.RSe), EventSystem_1.EventSystem.AddWithTarget(this.Yre,
                EventDefine_1.EEventName.OnLogicTreeNodeProgressChange, this.wQt), EventSystem_1.EventSystem
            .AddWithTarget(this.Yre, EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.DQt), EventSystem_1
            .EventSystem.AddWithTarget(this.Yre, EventDefine_1.EEventName.GeneralLogicTreeSuspend, this.UQt),
            EventSystem_1.EventSystem.AddWithTarget(this.Yre, EventDefine_1.EEventName
                .GeneralLogicTreeCancelSuspend, this.AQt)
    }
    iQt() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, this.PQt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DisActiveBattleView, this.xQt), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.GeneralLogicTreeApplyExpressionOccupation, this.BQt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeReleaseExpressionOccupation, this.bQt),
            EventSystem_1.EventSystem.RemoveWithTarget(this.Yre, EventDefine_1.EEventName
                .OnLogicTreeChildQuestNodeStatusChange, this.RSe), EventSystem_1.EventSystem.RemoveWithTarget(this
                .Yre, EventDefine_1.EEventName.OnLogicTreeNodeProgressChange, this.wQt), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Yre, EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.DQt),
            EventSystem_1.EventSystem.RemoveWithTarget(this.Yre, EventDefine_1.EEventName.GeneralLogicTreeSuspend,
                this.UQt), EventSystem_1.EventSystem.RemoveWithTarget(this.Yre, EventDefine_1.EEventName
                .GeneralLogicTreeCancelSuspend, this.AQt)
    }
    pW1(e, t) {
        return Math.round(Vector_1.Vector.Distance(t, e) * MapDefine_1.FLOAT_0_01)
    }
}
exports.BehaviorTreeExpressionComponent = BehaviorTreeExpressionComponent;
//# sourceMappingURL=BehaviorTreeExpressionComponent.js.map
