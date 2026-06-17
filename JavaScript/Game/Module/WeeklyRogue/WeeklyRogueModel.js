"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StateRef_1 = require("../../../Core/Utils/Audio/StateRef"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WeeklyRogueController_1 = require("./WeeklyRogueController"),
    WeeklyRogueData_1 = require("./WeeklyRogueData");
class WeeklyRogueModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.BuffList = [], this.I2u = new Map, this.ModifierIdInForce = 0, this
            .OptionMap = new Map, this.B80 = new Map, this.CurrentLayer = 0, this.MaxLayer = 0, this
            .CurrentBindId = 0, this.CurrentRoomTypeId = "", this.CurrentRoomId = 0, this.CurrentRoomType = 0,
            this.CurrentScore = 0, this.DescMode = 0, this.SelectRoleIdList = [], this.SelectEntry = void 0,
            this.CurrentActivityId = 0, this.IsOpenedViewByWorld = !1, this.lec = new StateRef_1.StateRef(
                "game_rogue_room_type", "none")
    }
    get CurrencyDictMap() {
        return this.B80
    }
    SetCurrency(e, t) {
        this.B80.set(e, t)
    }
    GetCurrency(e) {
        return this.B80.get(e) ?? 0
    }
    get CycleId() {
        return this.ActivityDataNew?.CycleId ?? 0
    }
    get CurrentRoomMusicState() {
        return this.lec.State
    }
    set CurrentRoomMusicState(e) {
        this.lec.State = e ?? "none"
    }
    get ActivityDataNew() {
        if (0 !== this.CurrentActivityId) {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.CurrentActivityId);
            if (e.CheckIfInShowTime()) return e
        }
    }
    get ActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.CurrentActivityId);
        return e || (Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 37, "周常肉鸽数据未创建,请检查调用时机", ["Id",
            this.CurrentActivityId
        ]), new WeeklyRogueData_1.WeeklyRogueData)
    }
    HasLastInfo() {
        var e = this.ActivityDataNew?.LastInstInfo;
        return !(!e || 0 === e.r6n)
    }
    ChangeDescMode() {
        this.DescMode = 0 === this.DescMode ? 1 : 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .WeeklyRogueDescModeChange)
    }
    GetCurrentOption() {
        return this.GetOptionByBindId(this.CurrentBindId)
    }
    GetOptionByBindId(e) {
        return this.OptionMap.get(e)
    }
    UpdateInstInfo(e) {
        this.I2u.clear(), this.BuffList = e.PN_, this.ModifierIdInForce = e.v9n;
        for (const r of e.PN_) {
            var t = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(r);
            if (t) {
                let e = this.I2u.get(t.BuffType);
                e || (e = new Array, this.I2u.set(t.BuffType, e)), e.push(r)
            }
        }
        this.OptionMap.clear();
        for (const o of Object.keys(e.xN_)) this.OptionMap.set(Number(o), e.xN_[o])
    }
    GetBuffIdListByType(e) {
        e = this.I2u.get(e);
        return e ? [...e] : []
    }
    GetArtifactBuffId() {
        var e = this.I2u.get(1);
        return e ? e[0] : 0
    }
    GetCoreTokenIdListByArtifactId(e) {
        return ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPoolByRelatedArtifactId(e)
            ?.map(e => e.Id) ?? []
    }
    GetRogueWeeklyBuffTagIdList(e) {
        var t, r = [],
            e = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e);
        return e && (1 === e.BuffType && 0 !== this.ModifierIdInForce ? 0 !== (t = ConfigManager_1.ConfigManager
                .WeeklyRogueConfig.GetRogueWeeklyBuffPool(this.ModifierIdInForce))
            ?.BuffTriggerTagId && r.push(t.BuffTriggerTagId) : 0 !== e.BuffTriggerTagId && r.push(e
                .BuffTriggerTagId), r.push(...e.BuffTagId)), r
    }
    GetRogueWeeklyBuffDescParam(t) {
        var r = [],
            o = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(t);
        if (o)
            if (t === this.GetArtifactBuffId()) {
                let e = o.BuffTriggerTagId;
                0 !== this.ModifierIdInForce && (t = ConfigManager_1.ConfigManager.WeeklyRogueConfig
                    .GetRogueWeeklyBuffPool(this.ModifierIdInForce), e = t.BuffTriggerTagId);
                t = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeekTagConfig(e);
                r.push(t.Name)
            } else r.push(...o.BuffDescParam);
        return r
    }
    CheckIsInWeeklyRogue() {
        return 29 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
                .CreatureModel.GetInstanceId())
            ?.InstSubType && ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()
    }
    IsWeeklyRogueOpen() {
        var e = ModelManager_1.ModelManager.EditBattleTeamModel.GetInstanceDungeonId;
        return !!e && !!(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) && 29 === e
            .InstSubType
    }
    CheckIsRecommendRole(e) {
        var t = this.ActivityDataNew?.GetCycleConfig();
        return !!t && t.RecommendedRole.includes(e)
    }
    GetAllRecommendRole() {
        var e = this.ActivityDataNew?.GetCycleConfig();
        return e ? e.RecommendedRole : []
    }
    GetScoreRewardData() {
        const i = [];
        var e = {
                TabName: MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "Text_WeeklyRogue_ScoreReward_Title"),
                DataList: i
            },
            e = (this.ActivityDataNew?.AwardsInfoList?.forEach(e => {
                var t, r, o = ConfigManager_1.ConfigManager.WeeklyRogueConfig
                    .GetRogueWeeklyRewardConfig(e.v9n);
                o && (t = ConfigManager_1.ConfigManager.ExchangeRewardConfig
                    .GetExchangeRewardPreviewRewardList(o.TargetReward, this.ActivityData
                        .WorldLevel), r = this.ActivityData.GetScoreRewardStateById(e.v9n), o = {
                        Id: e = e.v9n,
                        NameText: "",
                        NameTextId: "Text_WeeklyRogue_ScoreReward_ItemName",
                        NameTextArgs: [o.Score.toString()],
                        RewardList: t,
                        RewardState: this.ActivityData.GetScoreRewardStateById(e),
                        RewardButtonText: this.Vea(r),
                        RewardButtonRedDot: 1 === r,
                        ClickFunction: () => {
                            WeeklyRogueController_1.WeeklyRogueController.Instance
                                ?.MultiRogueWeeklyRewardRequest()
                        }
                    }, i.push(o))
            }), {
                DataPageList: [e],
                Source: "WeeklyRogue"
            });
        return e
    }
    Vea(e) {
        switch (e) {
            case 2:
            case 1:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("TowerDefence_Getbt1") ?? "";
            case 0:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("TowerDefence_Getbt3") ?? "";
            default:
                return ""
        }
    }
    GetMapNoteShowState() {
        var e = this.ActivityDataNew;
        return !!e && !!e.IsUnLock() && !e.IsScoreRewardAllDone()
    }
    GetRewardIdsByDifficulties(t) {
        if (this.ActivityDataNew?.AwardsInfoList) {
            const r = [];
            return this.ActivityDataNew?.AwardsInfoList.forEach(e => {
                e.zps === (t ? Protocol_1.Aki.Protocol.zps.CMs : Protocol_1.Aki.Protocol.zps.ovs) && r
                    .push(e.v9n)
            }), r
        }
    }
}
exports.WeeklyRogueModel = WeeklyRogueModel;
//# sourceMappingURL=WeeklyRogueModel.js.map
