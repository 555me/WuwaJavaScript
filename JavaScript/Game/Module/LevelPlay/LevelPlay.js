"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelPlayInfo = void 0;
const Log_1 = require("../../../Core/Common/Log");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ModelManager_1 = require("../../Manager/ModelManager");
GeneralLogicTreeUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeUtil");
LogicTreeContainer_1 = require("../GeneralLogicTree/LogicTreeContainer");
QuestDefine_1 = require("../QuestNew/QuestDefine");
RangeCheck_1 = require("../Util/RangeCheck");
LevelPlayDefine_1 = require("./LevelPlayDefine");
class LevelPlayInfo extends LogicTreeContainer_1.LogicTreeContainer
{
    constructor(t)
    {
        super();
        this.u1i = 0;
        this.Lpi = !1;
        this.Dpi = 0;
        this.ac = 0;
        this.pJc = 0;
        this.Rpi = !1;
        this.TrackRadiusSquared = 0;
        this.CacheDistanceSquared = 0;
        this.c1i = "";
        this.KKm = "";
        this.m1i = 0;
        this.d1i = 0;
        this.C1i = 0;
        this.Upi = void 0;
        this.Api = void 0;
        this.WBv = void 0;
        this.Mpf = void 0;
        this.RQ1 = 0;
        this.p1i = 0;
        this.Ppi = 0;
        this.v1i = 0;
        this.M1i = void 0;
        this.E1i = void 0;
        this.xpi = void 0;
        this.wpi = void 0;
        this.Bpi = "Local";
        this.bpi = void 0;
        this.Children = void 0;
        this.RangeAbsorbPhantom = void 0;
        this.RewardConfig = void 0;
        this.xku = void 0;
        this.Wl0 = void 0;
        this.pnC = !1;
        this.u1i = t;
        this.Lpi = !1;
        this.Dpi = 0;
        this.ac = 0;
        this.CacheDistanceSquared = -1
    }
    get Id()
    {
        return this.u1i
    }
    get PlayState()
    {
        return this.ac
    }
    get IsClose()
    {
        return 0 === this.ac
    }
    get IsFinish()
    {
        return 3 === this.ac
    }
    get CanExecOpenAction()
    {
        return this.ac < 3
    }
    get CanTrack()
    {
        if (this.LevelPlayEntityId !== QuestDefine_1.INVALID_ENTITYDATAID && 2 === this.ac && this.Api && this.BehaviorTree)
        {
            var t = this.BehaviorTree.GetBlackBoard();
            if (!t.NoExpression)
            {
                if (t.IsCustomUi()) return !0;
                t = this.BehaviorTree.GetActiveChildQuestNodesId();
                if (t)
                {
                    if (this.Tree?.GetBlackBoard()?.IsTrackBoundToParent) return !0;
                    for (const s of t)
                    {
                        var e = this.BehaviorTree.GetNode(s);
                        i = e?.MultiTrackText;
                        if (i && !StringUtils_1.StringUtils.IsBlank(i) && !e.ContainTag(1)) return !0
                    }
                }
            }
        }
        return !1
    }
    get IsFirstPass()
    {
        return this.Lpi
    }
    get RefreshTime()
    {
        return this.Dpi
    }
    get CanGetReward()
    {
        return this.Rpi
    }
    get Name()
    {
        return this.c1i
    }
    get NameKey()
    {
        return this.KKm
    }
    get LevelPlayEntityId()
    {
        return this.m1i
    }
    get MapId()
    {
        return this.d1i
    }
    get InstanceId()
    {
        return this.C1i
    }
    get MarkConfig()
    {
        return this.Upi
    }
    get NeedShowInMap()
    {
        return void 0 !== this.MarkConfig
    }
    get TrackPriority()
    {
        return void 0 !== this.Mpf ? this.Mpf : this.Api?.TrackPriority ?? LevelPlayDefine_1.INVALID_LEVELPLAY_TRACKPRIORITY
    }
    SetTrackPriorityOverride(t)
    {
        this.Mpf = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 78, "设置玩法追踪优先级覆盖", ["玩法id";
this.u1i], ["玩法名";
this.Name], ["原优先级";
this.Api?.TrackPriority ?? LevelPlayDefine_1.INVALID_LEVELPLAY_TRACKPRIORITY], ["新优先级", t ?? "使用配置值"])
    }
    ResetTrackPriorityOverride()
    {
        this.SetTrackPriorityOverride(void 0)
    }
    IsTrackPriorityOverride()
    {
        return void 0 !== this.Mpf
    }
    get CustomIconId()
    {
        return this.RQ1
    }
    get RewardId()
    {
        return this.p1i
    }
    get FirstRewardId()
    {
        return this.Ppi
    }
    get RewardEntityId()
    {
        return this.v1i
    }
    get AfterGetRewardAction()
    {
        return this.M1i
    }
    get LevelPlayOpenAction()
    {
        return this.E1i
    }
    get LevelPlayFirstPassAction()
    {
        return this.xpi
    }
    get LevelPlayEnterAction()
    {
        return this.wpi
    }
    get OnlineType()
    {
        return this.Bpi
    }
    get IsInteractValid()
    {
        return !ModelManager_1.ModelManager.GameModeModel.IsMulti || "Local" !== this.OnlineType
    }
    get LevelPlayType()
    {
        return this.bpi
    }
    get LevelPlayTypeNumber()
    {
        return this.bpi ? LevelPlayDefine_1.levelPlayTypeToNumber[this.bpi] : -1
    }
    get nsl()
    {
        return this.Wl0 || (this.Wl0 = new RangeCheck_1.RangeCheck);
        this.Wl0
    }
    get RangeAbsorbPbDataIds()
    {
        return void 0 === this.xku && (this.xku = new Set);
        this.xku
    }
    get IsOnlyTrackWhenQuestBind()
    {
        return this.pnC
    }
    InitConfig()
    {
        var t = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(this.u1i);
        if (t)
        {
            switch (this.d1i = t.LevelId; this.m1i = t.LevelPlayEntityId; this.C1i = t.InstanceId ?? 0; this.c1i = PublicUtil_1.PublicUtil.GetConfigTextByKey(t.TidName); this.KKm = t.TidName; this.Upi = t.LevelPlayMark; this.Api = t.LevelPlayTrack; this.Rpi = !0; this.E1i = t.LevelPlayOpenActions; this.wpi = t.EnterInRangeActions; this.Bpi = t.OnlineType; this.bpi = t.Type; this.RQ1 = t.CustomIcon ?? 0; this.RangeAbsorbPhantom = t.RangeAbsorbPhantom; this.RewardConfig = t.RewardConfig; this.Children = t.Children; this.pnC = t.IsTrackOnlyWhenQuestBind ?? !1; this.Wl0 = new RangeCheck_1.RangeCheck, t.LevelPlayRewardConfig.Type)
            {
                case "Interact":
                    this.p1i = t.LevelPlayRewardConfig.RewardId;
                    this.Ppi = t.LevelPlayRewardConfig.FirstRewardId ?? 0;
                    this.v1i = t.LevelPlayRewardConfig.RewardEntityId;
                    this.M1i = t.LevelPlayRewardConfig.RewardCompleteActions;
                    this.xpi = t.LevelPlayRewardConfig.FirstCompleteActions;
                    break;
                case "Automatic":
                    this.p1i = t.LevelPlayRewardConfig.RewardId;
                    this.Ppi = t.LevelPlayRewardConfig.FirstRewardId ?? 0
            }
            this.Api && this.ChangeLevelPlayTrackRange(this.Api.TrackRadius)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 18, "创建玩法时找不到玩法配置", ["玩法id";
this.u1i])
    }
    Destroy()
    {
        super.Destroy();
        this.Wl0?.OnClear();
        this.Wl0 = void 0
    }
    UpdateFirstPass(t)
    {
        this.Lpi = t ?? !1
    }
    UpdateState(t)
    {
        this.ac = t ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelPlayStateChange; this.u1i; this.ac)
    }
    UpdateCompleteNumber(t)
    {
        this.pJc = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelPlayCompleteNumberChange; this.u1i; this.ac; this.pJc)
    }
    UpdateRefreshTime(t)
    {
        this.Dpi = Number(MathUtils_1.MathUtils.LongToBigInt(t))
    }
    UpdateCanGetReward(t)
    {
        this.Rpi = t
    }
    UpdateDistanceSquared(t)
    {
        var e = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetEntityConfigPosition(this.LevelPlayEntityId);
        e ? this.CacheDistanceSquared = this.qpi(e, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneGameplay", 18, "配置的玩法追踪坐标为空", ["玩法id";
this.u1i])
    }
    IsInTrackRange()
    {
        return void 0 === this.WBv && this.Api?.RangeEntity ? this.EqC() : this.IqC()
    }
    IqC()
    {
        return !(this.CacheDistanceSquared < 0) && this.CacheDistanceSquared < this.TrackRadiusSquared
    }
    EqC()
    {
        var t = this.Api?.RangeEntity;
        return !!t && (this.nsl?.GetOrAdd(t); this.nsl?.CheckReached(t) ?? !1)
    }
    qpi(t, e)
    {
        return Math.pow(e.X - t.X, 2) + Math.pow(e.Y - t.Y, 2) + Math.pow(e.Z - t.Z, 2)
    }
    GetUiPriority()
    {
        return this.Api ? this.Api.TrackPriority : super.GetUiPriority()
    }
    ChangeLevelPlayTrackRange(t)
    {
        t = t ?? this.Api?.TrackRadius;
        t && (this.TrackRadiusSquared = t * t)
    }
    SetCustomTrackRadius(t)
    {
        this.WBv = t;
        this.ChangeLevelPlayTrackRange(t)
    }
    GetNodeRewardId(t)
    {
        return this.Tree && "ChildQuest" === (t = this.Tree.GetNodeConfig(t))?.Type ? t.RewardId : void 0
    }
    GetTreasureBoxRewardId(t)
    {
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityData(t; this.MapId);
        if (t) return (0, IComponent_1.getComponent)(t.ComponentsData, "RewardComponent")?.RewardId
    }
}
exports.LevelPlayInfo = LevelPlayInfo;
//# sourceMappingURL=LevelPlay.js.map
