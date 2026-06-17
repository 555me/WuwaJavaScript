"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChildQuestNodeBase = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BehaviorNodeBase_1 = require("../BehaviorNodeBase");
class ChildQuestNodeBase extends BehaviorNodeBase_1.BehaviorNodeBase {
    constructor(t) {
        super(t), this.ChildQuestType = IQuest_1.EChildQuest.CheckEntityState, this.CustomTrackIconId = 0, this
            .Submitting = !1, this.ChildQuestStatus = void 0, this.ModifyTrackAreaTextConfig = void 0, this
            .TrackCustomBoard = void 0, this.NodeType = "ChildQuest"
    }
    get CanGiveUp() {
        return this.ChildQuestStatus === Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Progress
    }
    get InProgress() {
        return this.ChildQuestStatus === Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Progress
    }
    get IsFinished() {
        return this.ChildQuestStatus === Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Finished
    }
    get TrackLevelPlay() {
        if ("LevelPlay" === this.TrackTarget?.TrackType.Type) return this.TrackTarget.TrackType
    }
    Init(t, e, i, s, h) {
        "ChildQuest" === s.Type && (super.Init(t, e, i, s, h), this.ChildQuestStatus = Protocol_1.Aki.Protocol
            .FNs.Proto_CQNS_NotActive, this.CustomTrackIconId = s.CustomIcon ?? 0, i.nEs) && (this
            .UpdateChildQuestStatus(i.nEs.H6n, e), this.UpdateProgress(i.nEs.nvs))
    }
    UpdateChildQuestStatus(t, e) {
        var i = this.ChildQuestStatus;
        if (this.ChildQuestStatus = t, i !== this.ChildQuestStatus) {
            switch (t) {
                case Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Progress:
                    this.il(e);
                    break;
                case Protocol_1.Aki.Protocol.FNs.Proto_CQNS_Finished:
                    this.$ne()
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLogicTreeChildQuestNodeStatusChange, this
                .Context, i, this.ChildQuestStatus, e), EventSystem_1.EventSystem.EmitWithTarget(this
                .Blackboard, EventDefine_1.EEventName.OnLogicTreeChildQuestNodeStatusChange, this.Context,
                i, this.ChildQuestStatus, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .AfterLogicTreeChildQuestNodeStatusChange, this.Context, i, this.ChildQuestStatus)
        }
    }
    OnNodeActive() {
        this.AddTag(0, this.NodeId.toString()), this.ModifyTrackAreaTextConfig && this.Blackboard
            ?.AddModifyTrackAreaConfig(this.NodeId, this.ModifyTrackAreaTextConfig), this.TrackLevelPlay && (
                ModelManager_1.ModelManager.GeneralLogicTreeModel.AddLevelPlayTrackBinding(this.NodeId, this
                    .TreeIncId, this.TrackLevelPlay.LevelPlayId), this.Blackboard?.AddTag(17, this.NodeId
                    .toString()))
    }
    il(t) {
        this.AddEventsOnChildQuestStart(), this.OnStart(t)
    }
    $ne() {
        this.wXt(!0)
    }
    OnNodeDeActive(t) {
        this.RemoveTag(0, this.NodeId.toString()), t || (this.wXt(!1), this.ChildQuestStatus = Protocol_1.Aki
                .Protocol.FNs.Proto_CQNS_NotActive), this.ModifyTrackAreaTextConfig && this.Blackboard
            ?.RemoveModifyTrackAreaConfig(this.NodeId), this.TrackLevelPlay && (ModelManager_1.ModelManager
                .GeneralLogicTreeModel.RemoveLevelPlayTrackBinding(this.TreeIncId, this.TrackLevelPlay
                    .LevelPlayId), this.Blackboard?.RemoveTag(17, this.NodeId.toString()))
    }
    wXt(t) {
        this.RemoveEventsOnChildQuestEnd(), this.OnEnd(t)
    }
    OnCreate(t) {
        return this.ChildQuestType = t.Condition.Type, t.HideTip && this.AddTag(2), t.HideUiExceptTaskList && (
                this.AddTag(1), this.AddTag(2)), t.HideUi && (this.AddTag(1), this.AddTag(2), this.AddTag(3)), t
            .ShowNavigation && (this.AddTag(4), this.NavigationStyle = t.NavigationStyle ?? 0), t
            .AlwaysShowNavigation && this.AddTag(5), this.TrackTarget = t.TrackTarget, this.TrackTextConfig = t
            .TidTip, this.MultiTrackText = PublicUtil_1.PublicUtil.GetConfigTextByKey(this.TrackTextConfig),
            this.ModifyTrackAreaTextConfig = t.ModifyTrackAreaText, this.ShowTipBeforeEnterActions = t
            .ShowTipBeforeEnterActions ?? !1, this.TrackCustomBoard = t.TrackCustomBoard, !0
    }
    OnStart(t) {}
    OnEnd(t) {}
    AddEventsOnChildQuestStart() {}
    RemoveEventsOnChildQuestEnd() {}
    SubmitNode(t) {
        this.Blackboard.ContainTag(6) || this.Submitting || this.Blackboard.IsSuspend() || (this
            .CheckCanSubmitAboutFocusMode() ? (this.OnBeforeSubmit(), ControllerHolder_1.ControllerHolder
                .GeneralLogicTreeController.RequestSubmitNode(this.Context, t => {
                    this.OnAfterSubmit(t)
                }, t)) : this.BecauseOfFocusModeNoSubmit())
    }
    OnBeforeSubmit() {
        this.Submitting = !0
    }
    OnAfterSubmit(t) {
        this.Submitting = !1
    }
    CheckCanSubmitAboutFocusMode() {
        return !0
    }
    BecauseOfFocusModeNoSubmit() {}
    GetCorrelativeEntities() {
        return this.CorrelativeEntities
    }
}
exports.ChildQuestNodeBase = ChildQuestNodeBase;
//# sourceMappingURL=ChildQuestNodeBase.js.map
