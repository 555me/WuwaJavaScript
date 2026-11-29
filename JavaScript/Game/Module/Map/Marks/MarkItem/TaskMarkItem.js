"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TaskMarkItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
BattleUiDefine_1 = require("../../../BattleUi/BattleUiDefine");
HonamiStoryDefine_1 = require("../../../HonamiStory/HonamiStoryDefine");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
TaskMarkItemView_1 = require("../MarkItemView/TaskMarkItemView");
ServerMarkItem_1 = require("./ServerMarkItem");
ONE_HUNDRED = 100;
class TaskMarkItem extends ServerMarkItem_1.ServerMarkItem
{
    constructor(t, e, i, r)
    {
        super(t, e, i, r);
        this.MarkRange = 0;
        this.RangeMarkShowDisUp = 0;
        this.RangeMarkShowDisDown = 0;
        this.RangeMarkShowDis = 0;
        this.BtType = void 0;
        this.TreeIncId = void 0;
        this.TreeConfigId = 0;
        this.Tree = void 0;
        this.NodeId = 0;
        this.iRi = 0;
        this.oRi = !1;
        this.rRi = 0;
        this.Ywg = !1;
        this.nRi = void 0;
        this.sRi = !0;
        this.aRi = !1
    }
    get MarkType()
    {
        return 12
    }
    get CanShowInDistance()
    {
        return this.sRi
    }
    set CanShowInDistance(t)
    {
        this.sRi !== t && (this.sRi = t) && 1 === this.MapType && (this.aRi = !1)
    }
    IsMultiMap()
    {
        return 0 !== this.GetMultiMapId()
    }
    GetMultiMapId()
    {
        return ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigByAreaId(this.TrackAreaId)?.Id ?? 0
    }
    LocateInGround()
    {
        return 0 === this.GetMultiMapId()
    }
    get InstanceDungeonId()
    {
        var t = this.ServerMarkInfo.InstanceDungeonId;
        e = ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(t);
        i = ModelManager_1.ModelManager.MapModel.CurrentInWorld;
        if (e && !i && (1 === this.MapType && void 0 !== ModelManager_1.ModelManager.GameModeModel.InstanceDungeon && this.IsTracked && ModelManager_1.ModelManager.MapModel.GetDungeonEntranceConfig(ModelManager_1.ModelManager.GameModeModel.InstanceDungeon)?.Id === t)) return ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return t
    }
    get TrackAreaId()
    {
        return this.ServerMarkInfo.AreaId ?? 0
    }
    OnInitialize()
    {
        super.OnInitialize();
        var e = this.ServerMarkInfo;
        if (this.SetTrackData(e.TrackTarget); this.EnableCachePosition = !1; this.rRi = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(this.ConfigId).IconDistant; this.NodeId = e.NodeId; this.NodeId)
        {
            if (this.TreeIncId = e.TreeId; this.Tree = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(this.TreeIncId); this.Ywg = e.IsBoundToParentQuest, !this.Tree) return;
            this.BtType = this.Tree.BtType;
            this.TreeConfigId = this.Tree.TreeConfigId;
            var i = this.Tree.GetNode(this.NodeId);
            i = (i?.TrackTarget && i.TrackTarget.ZaxisViewRange && (this.RangeMarkShowDisUp = i.TrackTarget.ZaxisViewRange.Up / ONE_HUNDRED; this.RangeMarkShowDisDown = -i.TrackTarget.ZaxisViewRange.Down / ONE_HUNDRED); this.Tree.GetRangeMarkSize(this.NodeId));
            i = (i && (this.MarkItemEntity.GetComponent(11).RangeSize = i / ONE_HUNDRED); this.Tree.GetRangeMarkShowDis(this.NodeId));
            i ? (this.RangeMarkShowDis = i / ONE_HUNDRED; this.iRi = Math.pow(i, 2)) : (i = CommonParamById_1.configCommonParamById.GetIntConfig("dailyquest_trackinfo_mini"); this.iRi = Math.pow(i, 2))
        }
        else
        {
            this.TreeConfigId = e.TreeId;
            i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.TreeConfigId);
            this.BtType = 15 === i?.Type ? Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall : Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest
        }
        e = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(this.ConfigId);
        if (e)
        {
            let t = this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall ? this.TreeConfigId : 0;
            0 === t && (i = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(this.InstanceDungeonId); t = i?.RelatedQuestId ?? 0);
            i = 2 === ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t);
            i = i ? e.MarkPic : e.MarkAcceptablePic;
            this.TrackFxScale = e.FxScale;
            this.OnAfterSetConfigId(
            {
                ShowRange: e.ShowRange,
                MarkPic: i,
                ShowPriority: e.ShowPriority,
                Scale: e.Scale
            })
        }
        i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i && (e = i.Entity.GetComponent(3)) && (i = e.ActorLocationProxy; this.UpdateItemIsInDistance(i));
        this.UpdateVisibleRelativeState();
        this.UpdateMultiMapFloorSelectedState()
    }
    OnDestroy()
    {
        1 === this.MapType && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterDailyQuestNotifyRange; this.TreeConfigId; this.NodeId, 1)
    }
    GetMarkItemViewType()
    {
        return 23
    }
    CreateView()
    {
        return new TaskMarkItemView_1.TaskMarkItemView(this)
    }
    OnUpdate(t)
    {
        this.UpdateItemIsInDistance(t);
        this.hRi(t);
        1 === this.MapType && this.UpdateMultiMapFloorSelectedState()
    }
    UpdateMultiMapFloorSelectedState()
    {
        var t = this.IsSelectThisFloor;
        this.IsSelectThisFloor = this.GetIsSelectThisFloor(), t !== this.IsSelectThisFloor && this._il()
    }
    _il()
    {
        this.InnerView && !this.IsDestroy && this.InnerView.UpdateIcon()
    }
    GetTitleText()
    {
        var t = ModelManager_1.ModelManager.QuestNewModel;
        if (this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall)
        {
            var e = t.GetQuestName(this.TreeConfigId);
            if (!StringUtils_1.StringUtils.IsEmpty(e)) return e
        }
        e = this.ServerMarkInfo.InstanceDungeonId;
        if (e)
        {
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
            e = t.GetQuestConfig(e?.RelatedQuestId ?? 0);
            if (e?.TidName) return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.TidName) ?? void 0
        }
        if (this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall) return t.GetQuestNameFromConfig(this.TreeConfigId)
    }
    lRi(t)
    {
        this.nRi || (this.nRi = Vector_1.Vector.DistSquared2D(t; this.WorldPosition))
    }
    _Ri(t)
    {
        var e, i;
        this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && (e = this.TreeConfigId; i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e)) && 4 === i.Type && (this.lRi(t); this.ServerMarkInfo.InstanceDungeonId === ModelManager_1.ModelManager.CreatureModel.GetInstanceId()) && (!this.oRi && this.nRi && this.nRi <= this.iRi && (this.oRi = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterDailyQuestNotifyRange, e; this.NodeId, 0)); this.oRi) && this.nRi && this.nRi > this.iRi && (this.oRi = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterDailyQuestNotifyRange, e; this.NodeId, 1))
    }
    UpdateItemIsInDistance(t)
    {
        if (0 === this.NodeId)
        {
            var e = 1 === this.MapType ? BattleUiDefine_1.CLAMP_RANGE : this.rRi;
            if (!e) return;
            this.lRi(t);
            this.CanShowInDistance = !!this.nRi && this.nRi < e * e * 1e4
        }
        this._Ri(t);
        this.nRi = void 0
    }
    CheckCanShowView()
    {
        return !this.sJM() && (this.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall ? this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay && this.InstanceDungeonId === HonamiStoryDefine_1.HONAMI_DUNGEON_ID || (this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeInst ? 1 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.InstanceDungeonId)?.DungeonMapTrackSwitch : 1 === this.MapType) : !(!this.Ywg && this.Tree?.GetBlackBoard()?.IsBindingLevelPlayTrack || "number" == typeof this.TrackTarget && !ModelManager_1.ModelManager.CreatureModel.CheckEntityVisible(this.TrackTarget) || !this.CanShowInDistance && !this.IsTracked))
    }
    IsTempMapMarkShow()
    {
        return !this.sJM() && super.IsTempMapMarkShow()
    }
    IsTracking()
    {
        if (this.sJM()) return !1;
        var t = this.TreeConfigId;
        e = this.NodeId;
        let i = !1;
        return i = 0 !== e && 2 === this.MapType ? 0 !== (e = (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(this.InstanceDungeonId ?? 0))?.RelatedQuestId ?? 0) ? ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(e) : ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(t) : ModelManager_1.ModelManager.TrackModel.IsTracking(this.TrackSource; this.MarkId)
    }
    sJM()
    {
        return this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance()
    }
    hRi(t)
    {
        var e, i;
        1 === this.MapType && this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && 0 === this.NodeId && this.IsCanShowView && !this.aRi && ((e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.TreeConfigId)) ? ((i = new LogReportDefine_1.QuestDiscoverLogData).i_quest_id = this.TreeConfigId; i.i_quest_type = e.Type ?? 0; i.i_icon_distance = BattleUiDefine_1.CLAMP_RANGE; i.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId; i.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father; i.f_pos_x = t.X; i.f_pos_y = t.Y; i.f_pos_z = t.Z, LogReportController_1.LogReportController.LogReport(i); this.aRi = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("LogReport", 19, "发送任务日志时,找不到任务对象", ["questId";
this.TreeConfigId]))
    }
    IsBtTypeQuest()
    {
        return this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || this.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall
    }
    GetInteractiveFlag()
    {
        return (this.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay || this.InstanceDungeonId !== HonamiStoryDefine_1.HONAMI_DUNGEON_ID) && super.GetInteractiveFlag()
    }
}
exports.TaskMarkItem = TaskMarkItem;
//# sourceMappingURL=TaskMarkItem.js.map
