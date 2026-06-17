"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
WorldGlobal_1 = require("../../../../World/WorldGlobal");
GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil");
MapDefine_1 = require("../../../Map/MapDefine");
MapUtil_1 = require("../../../Map/MapUtil");
SpringManorGameHandleDefine_1 = require("./GameHandle/Base/SpringManorGameHandleDefine");
SpringManorDefine_1 = require("./SpringManorDefine");
HEALTH_ID = 3;
class SpringManorModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.LOe = 0;
        this.GUe = (e, r, t) =>
        {

            r = r.Entity.GetComponent(0).GetPbDataId();
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.CheckIsGuessJokerEntityId(r) ? (ModelManager_1.ModelManager.GuessJokerGamePlayModel.EnterNpcPokerState(r), ModelManager_1.ModelManager.GuessJokerGamePlayModel.HideGuessJokerNpc(r)) : ModelManager_1.ModelManager.DrinksModel.CheckIsDrinksEntity(r) && ModelManager_1.ModelManager.DrinksModel.HideNpcByEntityId(r)
        };
        this.zpe = (e, r) =>
        {

            r = r.Entity.GetComponent(0).GetPbDataId();
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetAllGuessJokerNpcIds().includes(r) && ModelManager_1.ModelManager.GuessJokerGamePlayModel.ClearHideJokerNpcRecord(r)
        };
        this.G0g = !1;
        this.F0g = 0;
        this.xxg = 0;
        this.jkg = void 0;
        this.ikg = 0;
        this.$kg = void 0;
        this.wOg = void 0;
        this.Hvg = () =>
        {

            var e = this.GetAtmosphereLevel();
            r = this.ActivityData.GetAtmosphere();
            t = this.GetNextLevel();
            return {

                Level: e,
                CurLevelAtmosphere: r,
                CurLevelMaxAtmosphere: this.GetLevelNeedExp(t)
            }
        };
        this.pqg = (e, r, t, i, n) =>
        {

            ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, r, t, i, n)
        };
        this.vqg = (e, r, t, i, n) => ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(e, r, t, i, n);
        this.yqg = () =>
        {

            var e = this.ActivityData;
            return e && e.IsFunctionUnlocked(3)
        };
        this.Sqg = () =>
        {

            var e = this.ActivityData;
            return e && e.IsFunctionUnlocked(4)
        };
        this.Mqg = () =>
        {

            var e = this.ActivityData;
            return e && e.IsFunctionUnlocked(6)
        };
        this.Eqg = () =>
        {

            var e = this.ActivityData;
            return e && e.IsFunctionUnlocked(5)
        }
    }
    OnInit()
    {

        return this.Iqg(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.zpe), !0
    }
    OnClear()
    {

        return this.Tqg(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zpe), !0
    }
    SetActivityId(e)
    {

        this.LOe = e
    }
    get ActivityData()
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)
    }
    CheckInInstance()
    {

        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return 0 !== e && 12 === (e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))?.InstSubType && 2 === e?.WorldDungeonSubType
    }
    GetRewardTaskTabList()
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTabConfigByActivityId(this.LOe).map(e => e.Id)
    }
    GetScoreRewardConfigList()
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigListByActivityId(this.LOe)
    }
    CheckMainQuestIsFinished()
    {

        if (this.G0g) return this.G0g;
        for (const e of ConfigManager_1.ConfigManager.SpringManorConfig.GetAllMainTaskConfig())
            if (!ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e.QuestId)) return !1;
        return this.G0g = !0
    }
    GetFirstUnFinishedMainQuestConfig()
    {

        for (const e of ConfigManager_1.ConfigManager.SpringManorConfig.GetAllMainTaskConfig())
            if (3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e.QuestId)) return e
    }
    GetMainQuestRemainTimeText(e, r)
    {

        e = ConfigManager_1.ConfigManager.SpringManorConfig.GetMainTaskConfigByQuestId(e);
        if (void 0 !== e)
        {

            var t;
            i = this.ActivityData;
            if (i) return i = i.BeginOpenTime;
            t = TimeUtil_1.TimeUtil.GetServerTime(), (i = i + e.OpenDay * TimeUtil_1.TimeUtil.OneDaySeconds - t) <= 0 ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.LockDesc) : (t = this.N0g(i), void 0 !== r && void 0 !== t ? (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r), StringUtils_1.StringUtils.Format(e, t)) : t)
        }
    }
    N0g(e)
    {

        var r = (e = e <= 1 ? 1 : e) >= CommonDefine_1.SECOND_PER_DAY ? 3 : e >= CommonDefine_1.SECOND_PER_HOUR ? 2 : 1;
        t = e >= CommonDefine_1.SECOND_PER_DAY ? 2 : e >= CommonDefine_1.SECOND_PER_HOUR ? 1 : 0;
        return TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e, r, t).CountDownText
    }
    GetMainQuestId()
    {

        var e = this.GetFirstUnFinishedMainQuestConfig();
        if (void 0 !== e) return e.QuestId
    }
    GetMainQuestIdList()
    {

        const r = [];
        return ConfigManager_1.ConfigManager.SpringManorConfig.GetAllMainTaskConfig()?.forEach(e =>
        {

            3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e.QuestId) && r.push(e.QuestId)
        }), r
    }
    GetSubQuestList()
    {

        const r = [];
        return ConfigManager_1.ConfigManager.SpringManorConfig.GetAllSubTaskConfig()?.forEach(e =>
        {

            ModelManager_1.ModelManager.QuestNewModel.GetQuest(e.QuestId) && r.push(e.QuestId)
        }), r
    }
    HasAnyQuest()
    {

        return 0 < this.GetMainQuestIdList().length || 0 < this.GetSubQuestList().length
    }
    IsCurrentTrackQuest(e)
    {

        return this.IsMainQuest(e) ? ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(e) : this.IsTrackingSubQuest(e)
    }
    IsQuestUnlocked(e)
    {

        e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        return !!e && e.Status !== Protocol_1.Aki.Protocol.hTs.Proto_InActive
    }
    IsMainQuest(r)
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetAllMainTaskConfig().some(e => e.QuestId === r)
    }
    IsSubQuest(r)
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetAllSubTaskConfig().some(e => e.QuestId === r)
    }
    IsActivityQuest(e)
    {

        return this.IsMainQuest(e) || this.IsSubQuest(e)
    }
    GetTrackingSubQuestId()
    {

        return this.F0g
    }
    CheckTrackingSubQuest()
    {

        return 0 !== this.F0g
    }
    IsTrackingSubQuest(e)
    {

        return 0 !== e && 0 !== this.F0g && this.F0g === e
    }
    SetTrackingSubQuestId(e)
    {

        this.F0g = e
    }
    ClearTrackingSubQuest()
    {

        this.F0g = 0
    }
    GetCurrentTrackRewardId()
    {

        return this.xxg
    }
    GetCurrentTrackRewardPosition()
    {

        return this.jkg
    }
    SetCurrentTrackRewardId(e, r)
    {

        this.xxg = e;
        this.jkg = r
    }
    ClearCurrentTrackRewardId()
    {

        this.xxg = 0;
        this.jkg = void 0
    }
    GetCurrentTrackGetWayId()
    {

        return this.ikg
    }
    GetCurrentTrackGetWayPosition()
    {

        return this.$kg
    }
    SetCurrentTrackGetWayId(e, r)
    {

        this.ikg = e;
        this.$kg = r
    }
    ClearCurrentTrackGetWayId()
    {

        this.ikg = 0;
        this.$kg = void 0
    }
    HasAnyCanAutoEndTrack()
    {

        return 0 !== this.xxg || 0 !== this.ikg
    }
    CheckPositionIsInAutoEndRange(e)
    {

        var r = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        return !!r && (r = this.pW1(r, e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 90, "" + r), r < SpringManorDefine_1.AUTO_END_TRACK_DISTANCE)
    }
    pW1(e, r)
    {

        return Math.round(Vector_1.Vector.Distance(r, e) * MapDefine_1.FLOAT_0_01)
    }
    GetQuestTrackDistanceText(e)
    {

        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        if (r && r.HasBehaviorTree())
        {

            e = this.GetQuestCurNodeId(e);
            if (e)
                if (ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.IsShowNodeTrackDistance(r.TreeId, e))
                {

                    var t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(r.TreeId);
                    if (t)
                    {

                        var i = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                        i = MapUtil_1.MapUtil.GetDungeonsRelation(i, t.DungeonId);
                        if (3 !== i)
                        {

                            t = r.GetTrackDistance(e);
                            if (!r.IsInTrackRange() && t) return StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_Meter_Text"), t.toString())
                        }
                    }
                }
        }
    }
    GetQuestTrackPosition(e)
    {

        var r = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        if (r && r.HasBehaviorTree())
        {

            e = this.GetQuestCurNodeId(e);
            if (e) return r.GetNodeTrackPosition(e)
        }
    }
    GetQuestCurNodeId(e)
    {

        e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        if (e && e.HasBehaviorTree())
        {

            var r = e.IsSuspend();
            if (!r)
            {

                r = e.GetCurrentActiveChildQuestNode();
                if (r) return r.NodeId
            }
        }
    }
    GetGameplayData(e)
    {

        return SpringManorGameHandleDefine_1.springManorGameHandleDefine.get(e)
    }
    GetAtmosphereLevel()
    {

        return this.ActivityData.GetAtmosphereLevel()
    }
    GetNextLevel()
    {

        var e = this.GetAtmosphereLevel();
        return this.GetLevelNextLevel(e)
    }
    GetLevelNextLevel(e)
    {

        var r = this.GetMaxLevel();
        return e < r ? e + 1 : r
    }
    GetCanClaimedLevelIdList()
    {

        var e = ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigByActivityId(this.LOe);
        r = [];
        t = this.GetAtmosphereLevel();
        for (const i of e) this.ActivityData.IsLevelRewardClaimed(i.Id) || t < i.Id || 0 !== i.DropId && r.push(i.Id);
        return r
    }
    GetAtmosphereLevelStage(e)
    {

        let r = 1;
        for (const t of SpringManorDefine_1.atmosphereLevelList)
        {

            if (e < t) break;
            r++
        }
        return r
    }
    SetAtmosphereStageUpParam(e)
    {

        this.wOg = e
    }
    GetAtmosphereStageUpParam()
    {

        var e;
        if (this.wOg) return e = this.wOg;
        this.wOg = void 0, e
    }
    GetActivityConfig()
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetActivityConfigByActivityId(this.LOe)
    }
    GetTotalLevelData()
    {

        var e = this.GetMaxLevel();
        r = [];
        for (const i of ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigByActivityId(this.LOe))
        {

            var t = {

                Level: i.Level,
                ExpLevel: i.AtmosphereNeed,
                ExpNext: i.AtmosphereNext,
                IsMax: i.Level >= e
            };
            r.push(t)
        }
        return r
    }
    GetMaxLevel()
    {

        return ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigByActivityId(this.LOe).length
    }
    IsMaxLevel(e)
    {

        return e >= this.GetMaxLevel()
    }
    GetLevelNeedExp(e)
    {

        return this.GetLevelConfig(e)?.AtmosphereNeed ?? 0
    }
    GetLevelConfig(e)
    {

        if (!(e < 1))
        {

            var r = ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigByActivityId(this.LOe);
            if (!(e > r.length)) return r[e - 1]
        }
    }
    ScoreToLevel(e)
    {

        var r = ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigByActivityId(this.LOe);
        let t = r.length;
        for (const i of r)
        {

            if (e < i.AtmosphereNeed) return t;
            t = i.Level
        }
        return t
    }
    IsQuestTracking(e)
    {

        return 0 < e && (e = ConfigManager_1.ConfigManager.SpringManorConfig.GetConditionGroupQuestId(e); this.IsCurrentTrackQuest(e))
    }
    async TeleportPlayerToEntity(e)
    {

        var r;
        e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBookItemById(e);
        e && (r = this._Rr(e.TeleportEntityId)) && (e = e.TeleportRotator; e = Rotator_1.Rotator.Create(Number(e[0]), Number(e[1]), Number(e[2])), await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
        {

            ClientReason: "SpringManorModel.TeleportPlayerToEntity",
            TargetPosition: WorldGlobal_1.WorldGlobal.ToUeVector(r),
            TargetRotation: e.ToUeRotator(),
            TeleportMode: 1
        }))
    }
    _Rr(e)
    {

        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (!r) return (e = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e)) && e.Transform && e.Transform.Pos ? Vector_1.Vector.Create(e.Transform.Pos.X ?? 0, e.Transform.Pos.Y ?? 0, e.Transform.Pos.Z ?? 0) : void 0;
        if (r?.IsInit)
        {

            e = r.Entity.GetComponent(1)?.ActorLocationProxy;
            if (!e) return e
        }
        return Vector_1.Vector.Create(r.Entity.GetComponent(0).GetLocation())
    }
    CheckAnyBookItemRedDot()
    {

        return this.CheckBookItemRedDot(2) || this.CheckBookItemRedDot(0) || this.CheckBookItemRedDot(1)
    }
    CheckBookItemRedDot(e)
    {

        var r = this.ActivityData;
        if (r && r.IsFunctionUnlocked(2 === e ? 8 : 7))
        {

            e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(this.LOe, e);
            if (e)
                for (const t of e.BookItemIds)
                    if (1 === r.GetBookItemStateById(t)) return !0
        }
        return !1
    }
    GetFunctionUnlockRemainText(e)
    {

        e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetFunctionConfigById(e);
        if (e)
        {

            var r = this.ActivityData;
            if (r)
            {

                var r = r.BeginOpenTime;
                t = TimeUtil_1.TimeUtil.GetServerTime();
                r = r + e.OpenDay * TimeUtil_1.TimeUtil.OneDaySeconds;
                if (!(r < t)) return this.N0g(r - t)
            }
        }
    }
    IsRoleDead(e)
    {

        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        return !e || e.GetAttributeData().GetAttrValueById(HEALTH_ID) <= 0
    }
    Iqg()
    {

        var e = ModelManager_1.ModelManager.FurnitureModel;
        e.GetAtmosphereLevelDataDelegate = this.Hvg;
        e.SaveLocalDataDelegate = this.pqg;
        e.GetLocalDataDelegate = this.vqg;
        e.GetFurnitureFunctionIsUnlockedDelegate = this.yqg;
        e.GetShopFunctionUnlockedDelegate = this.Sqg;
        e.GetHandBookFunctionUnlockedDelegate = this.Mqg;
        e.GetPresetFunctionUnlockedDelegate = this.Eqg
    }
    Tqg()
    {

        var e = ModelManager_1.ModelManager.FurnitureModel;
        e.GetAtmosphereLevelDataDelegate = void 0;
        e.SaveLocalDataDelegate = void 0;
        e.GetLocalDataDelegate = void 0;
        e.GetFurnitureFunctionIsUnlockedDelegate = void 0;
        e.GetShopFunctionUnlockedDelegate = void 0;
        e.GetHandBookFunctionUnlockedDelegate = void 0;
        e.GetPresetFunctionUnlockedDelegate = void 0
    }
}
exports.SpringManorModel = SpringManorModel;
//# sourceMappingURL=SpringManorModel.js.map
