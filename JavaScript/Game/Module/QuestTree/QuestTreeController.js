"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiLayer_1 = require("../../Ui/UiLayer");
UiManager_1 = require("../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
MapDefine_1 = require("../Map/MapDefine");
MapUtil_1 = require("../Map/MapUtil");
QuestUtil_1 = require("../QuestNew/QuestUtil");
WorldMapController_1 = require("../WorldMap/WorldMapController");
class QuestTreeController extends ControllerBase_1.ControllerBase
{
    static get IsGmSetAllNodeFinish()
    {
        var e = (0, puerts_1.$ref)(!1);
        return UE.KuroVariableFunctionLibrary.GetBoolValue("Gm_QuestTreeNode_Finish", e), (0, puerts_1.$unref)(e)
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsNotifyTsTrackQuest; this.eTm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsNotifyTsQuestTreeGotoQuest; this.tTm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestTsHandleQuestTreeNode; this.iTm), Net_1.Net.Register(15465; this.OsS), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyTsTrackQuest; this.eTm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyTsQuestTreeGotoQuest; this.tTm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestTsHandleQuestTreeNode; this.iTm), Net_1.Net.UnRegister(15465), !0
    }
    static OpenMainView()
    {
        UiManager_1.UiManager.OpenView("QuestTreeMainView")
    }
    static OpenChapterView(e, r)
    {
        e = {
            ChapterId: e,
            NodeId: r
        };
        UiManager_1.UiManager.OpenView("QuestTreeChapterView", e)
    }
    static OpenNodeDetailView(e)
    {
        var r = UiManager_1.UiManager.GetViewByName("QuestTreeNodeDetailView");
        r && r.ChangeData(e), UiManager_1.UiManager.OpenView("QuestTreeNodeDetailView", e)
    }
    static CloseNodeDetailView()
    {
        UiManager_1.UiManager.CloseView("QuestTreeNodeDetailView")
    }
    static OpenAvailableListView(e)
    {
        UiManager_1.UiManager.OpenView("QuestTreeAvailableListView", e)
    }
    static TrackNode(e; r = !0)
    {
        var t = e.QuestId;
        t = ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(t, !0, 1);
        switch (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, e), t)
        {
            case 1:
                return;
            case 2:
                return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Task_NoSwitch_Tips");
            case 3:
                return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("FollowQuestStepGuide");
            case 4:
                return
        }
        r && this.GotoNode(e)
    }
    static GotoNode(e)
    {
        return this.GotoNodeByQuestId(e.QuestId)
    }
    static GotoNodeByQuestId(e)
    {
        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        if (r)
        {
            e = r.GetCurrentTrackCustomBoard();
            if (e?.TrackPhoneMessageBoard && QuestUtil_1.QuestUtil.HandleTrackCustomBoard(e, !1)) return UiManager_1.UiManager.CloseView("QuestTreeNodeDetailView"), !0;
            e = r.GetCurrentActiveChildQuestNodes();
            if (e && 0 !== e.length)
            {
                for (const a of e)
                {
                    var t = r.GetDefaultMark(a.NodeId);
                    if (t)
                    {
                        var o = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                        if (1 === MapUtil_1.MapUtil.GetDungeonsRelation(o, r.DungeonId))
                        {
                            o = MapUtil_1.MapUtil.GetTrackDistanceByMarkId(t);
                            if (!o) continue;
                            if (o < (CommonParamById_1.configCommonParamById.GetIntConfig("QuestTrackNeedOpenWordMapDistance") ?? 50)) return UiManager_1.UiManager.ResetToBattleView(), !0
                        }
                        const n = {
                            MarkType: 12,
                            MarkId: t,
                            IsNotFocusTween: !0,
                            OpenFogId: 0
                        };
                        return UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !0), UiManager_1.UiManager.GetViewByName("WorldMapView") ? UiManager_1.UiManager.CloseViewAsync("WorldMapView").then(() =>
                        {
                            UiManager_1.UiManager.OpenView("WorldMapView", n, () =>
                            {
                                UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !1)
                            })
                        }) : UiManager_1.UiManager.OpenView("WorldMapView", n, () =>
                        {
                            UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !1)
                        }), UiManager_1.UiManager.CloseView("QuestTreeNodeDetailView"), !0
                    }
                }
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("FollowQuestStepGuide")
            }
        }
        return !1
    }
    static CancelTrackNode(e)
    {
        ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(e.QuestId, !1, 1, void 0, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, e)
        })
    }
    static TrackOrGotoNode(r)
    {
        var e = ModelManager_1.ModelManager.QuestNewModel;
        t = r.QuestId;
        const o = e.GetQuest(t);
        if (o) switch (e.GetQuestSpecialState(o))
        {
            case 4:
                e.IsInFocusMode() && !e.IsInFocusOnQuest(t) ? ((a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(322)).FunctionMap.set(2, () =>
                {
                    var e = ModelManager_1.ModelManager.QuestNewModel.GetCurFocusQuestId();
                    ControllerHolder_1.ControllerHolder.QuestNewController.RequestCancelQuestFocusMode(e, () =>
                    {
                        ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestForcedOccupation(o.TreeId, () =>
                        {
                            this.TrackNode(r), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsHandleQuestTreeNodeResponse, 1, r.Id)
                        })
                    })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a)) : ((a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(162)).FunctionMap.set(2, () =>
                {
                    ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestForcedOccupation(o.TreeId, () =>
                    {
                        this.TrackNode(r), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsHandleQuestTreeNodeResponse, 1, r.Id)
                    })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a));
                break;
            case 2:
                ControllerHolder_1.ControllerHolder.QuestNewController.SetVideoResourceDownloadTriggerId(o.Id), ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenSubPackageByQuest(o.Id);
                break;
            case 3:
                ControllerHolder_1.ControllerHolder.QuestNewController.ConfirmQuestResourceRequest(o.Id, () =>
                {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, r), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsHandleQuestTreeNodeResponse, 2, r.Id), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsHandleQuestTreeNodeResponse, 4, r.Id)
                });
                break;
            case 8:
                var a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(322);
                a.FunctionMap.set(2, () =>
                {
                    var e = ModelManager_1.ModelManager.QuestNewModel.GetCurFocusQuestId();
                    ControllerHolder_1.ControllerHolder.QuestNewController.RequestCancelQuestFocusMode(e, () =>
                    {
                        ControllerHolder_1.ControllerHolder.QuestNewController.RequestAcceptFocusWaitQuest(o.Id, () =>
                        {
                            this.GotoNode(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, r)
                        })
                    })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a);
                break;
            case 9:
                ControllerHolder_1.ControllerHolder.QuestNewController.RequestAcceptFocusWaitQuest(o.Id, () =>
                {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, r)
                });
                break;
            case 10:
                a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(311);
                a.FunctionMap.set(2, () =>
                {
                    ControllerHolder_1.ControllerHolder.QuestNewController.RequestSetQuestFocusMode(o.Id, () =>
                    {
                        this.TrackNode(r)
                    })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a);
                break;
            default:
                r.IsTracking ? this.GotoNode(r) : (this.TrackNode(r), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsHandleQuestTreeNodeResponse, 1, r.Id))
        }
    }
    static JumpToQuest(r)
    {
        var t = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromQuestId(r);
        if (t) 0 === t.State ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("QuestTree_NotTreeNode_Unavailable") : ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectedData?.ChapterId === t.ChapterId ? (ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(t); this.OpenNodeDetailView(t)) : this.SBm(t);
        else if (!ControllerHolder_1.ControllerHolder.QuestTreeController.GotoNodeByQuestId(r))
        {
            UiManager_1.UiManager.CloseView("QuestTreeNodeDetailView");
            let e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(r)?.GetCanAcceptMapMarkId();
            t = {
                MarkType: (e = e || this.TryAddMapMarkForQuestId(r)) ? 12 : 0,
                MarkId: e ?? 0,
                OpenFogId: 0
            };
            WorldMapController_1.WorldMapController.OpenView(2, !1, t; e =>
            {
                e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("QuestTree_NotTreeNode_Unavailable")
            })
        }
    }
    static TryAddMapMarkForNode(e)
    {
        return this.TryAddMapMarkForQuestId(e.QuestId)
    }
    static TryAddMapMarkForQuestId(e)
    {
        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e);
        if (r)
        {
            var t = r.AddInteractOption;
            o = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeConfig(r.Type);
            if (t && o)
            {
                var o = QuestUtil_1.QuestUtil.GetQuestMarkId(o.MainId, e);
                if (o) return ModelManager_1.ModelManager.QuestNewModel.QuestIdToExternalAddedQuestMarkId?.get(e) || (o = new MapDefine_1.QuestMarkCreateInfo(
                {
                    TrackTarget: t.EntityId,
                    MarkConfigId: o,
                    MarkType: 12,
                    TrackSource: 5,
                    TreeId: e,
                    NodeId: 0,
                    EntityConfigId: t.EntityId,
                    MapAndDungeonInfo:
                    {
                        DungeonId: r.DungeonId
                    }
                }); t = ModelManager_1.ModelManager.MapModel.CreateMapMark(o), ModelManager_1.ModelManager.QuestNewModel?.QuestIdToExternalAddedQuestMarkId?.set(e, t), t)
            }
        }
    }
    static async SBm(e)
    {
        UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !0);
        this.CloseNodeDetailView();
        var r = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(e.ChapterId);
        r ? (await ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RefreshViewByData(r), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(e), UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !1); this.OpenNodeDetailView(e)) : UiLayer_1.UiLayer.SetShowMaskLayer("QuestNodeGoto", !1)
    }
    static GmSetAllNodeFinish()
    {
        UE.KuroVariableFunctionLibrary.RemoveBoolValue("Gm_QuestTreeNode_Finish"), UE.KuroVariableFunctionLibrary.SetBoolValue("Gm_QuestTreeNode_Finish", !0)
    }
    static GmResetAllNodeFinish()
    {
        UE.KuroVariableFunctionLibrary.RemoveBoolValue("Gm_QuestTreeNode_Finish"), UE.KuroVariableFunctionLibrary.SetBoolValue("Gm_QuestTreeNode_Finish", !1)
    }
    static ReportClickNode(e)
    {
        var r = new LogReportDefine_1.QuestTreeClickLogEvent;
        r.i_chapter_id = e.ChapterId;
        r.i_quest_id = e.QuestId;
        r.i_quest_status = e.State;
        r.i_quest_type = e.Config.QuestType, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)
    }
    static ReportJump(e, r)
    {
        var t = new LogReportDefine_1.QuestTreeJumpLogEvent;
        t.i_chapter_id = e.ChapterId;
        t.i_quest_id = e.QuestId;
        t.i_quest_status = e.State;
        t.i_quest_type = e.Config.QuestType;
        t.i_motion = r, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
    }
}
exports.QuestTreeController = QuestTreeController, (_a = QuestTreeController).OsS = e =>
{
    ModelManager_1.ModelManager.QuestTreeModel.UpdateServerUnlockInfo(e.gId ?? [], e.wvy ?? []);
    for (const t of e.wvy ?? [])
    {
        var r = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromNodeId(t);
        r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestTreeNodeDataUpdate, r)
    }
};
QuestTreeController.eTm = (e, r, t, o) =>
{
    ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(e, r, t, o, () =>
    {
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsTrackQuestResponse)
    })
};
QuestTreeController.tTm = e =>
{
    e = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromNodeId(e);
    e && _a.GotoNode(e)
};
QuestTreeController.iTm = e =>
{
    e = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromNodeId(e);
    e && _a.TrackOrGotoNode(e)
};
//# sourceMappingURL=QuestTreeController.js.map
