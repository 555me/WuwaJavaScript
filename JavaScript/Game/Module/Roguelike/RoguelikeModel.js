"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
StateRef_1 = require("../../../Core/Utils/Audio/StateRef");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityRogueController_1 = require("../Activity/ActivityContent/RougeActivity/ActivityRogueController");
DreamLinkController_1 = require("../DreamLink/DreamLinkController");
RoguelikeChooseData_1 = require("./Define/RoguelikeChooseData");
RoguelikeDefine_1 = require("./Define/RoguelikeDefine");
RoguelikeEntranceViewModel_1 = require("./View/Entrance/RoguelikeEntranceViewModel");
RoguelikeTalentTreeViewModel_1 = require("./View/TalentTree/RoguelikeTalentTreeViewModel");
class RoguelikeModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.Rao = void 0;
        this.RogueModeType = void 0;
        this.Uao = 0;
        this.Aao = void 0;
        this.Pao = 0;
        this.xao = 0;
        this.wao = void 0;
        this.Bao = new StateRef_1.StateRef("game_rogue_room_type", "none");
        this.bao = void 0;
        this.qao = new Map;
        this.Gao = new Map;
        this.Nao = new Map;
        this.TempCountdown = void 0;
        this.ShowRewardList = void 0;
        this.CurDungeonId = void 0;
        this.Oao = 0;
        this.SelectRoleViewShowRoleList = [];
        this.SelectRoleViewRecommendRoleList = [];
        this.CurRoomId = void 0;
        this.CurRoomTypeId = void 0;
        this.jBC = void 0;
        this.$BC = void 0
    }
    OnInit()
    {

        return !0
    }
    OnClear()
    {

        return this.qao.clear(), !(this.Rao = void 0)
    }
    get EditFormationRoleList()
    {

        return this.bao
    }
    set EditFormationRoleList(e)
    {

        this.bao = e
    }
    get CurIndex()
    {

        return this.Uao
    }
    set CurIndex(e)
    {

        this.Uao = e
    }
    get CurrentRogueGainEntry()
    {

        return this.Aao
    }
    set CurrentRogueGainEntry(e)
    {

        this.Aao = e
    }
    get RogueInfo()
    {

        return this.Rao
    }
    set RogueInfo(e)
    {

        this.Rao = e
    }
    get CurRoomCount()
    {

        return this.Pao
    }
    set CurRoomCount(e)
    {

        this.Pao = e
    }
    get TotalRoomCount()
    {

        return this.xao
    }
    set TotalRoomCount(e)
    {

        this.xao = e
    }
    get CurRoomType()
    {

        return this.wao
    }
    set CurRoomType(e)
    {

        this.wao = e
    }
    get CurRoomMusicState()
    {

        return this.Bao.State
    }
    set CurRoomMusicState(e)
    {

        this.Bao.State = e ?? "none"
    }
    get RoguelikeCurrencyDictMap()
    {

        return this.Nao
    }
    GetRoguelikeRoleData(e)
    {

        var t;
        e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(e);
        if (void 0 !== e) return t = e.RoleId;
        e = e.TrialRoleId, void 0 !== (t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t)) ? t : 0 !== e && void 0 !== (t = ModelManager_1.ModelManager.RoleModel.GetRoleRobotData(e)) ? t : void 0
    }
    SetRoguelikeCurrency(e, t)
    {

        this.Nao.set(e, t)
    }
    UpdateRoguelikeCurrency(e, t)
    {

        var o = this.GetRoguelikeCurrency(e);
        this.Nao.set(e, o + t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerCurrencyChange, e)
    }
    GetRoguelikeCurrency(e)
    {

        return this.Nao.get(e) ?? 0
    }
    GetRoguelikeInventoryCurrency(e)
    {

        return e === RoguelikeDefine_1.INSIDE_CURRENCY_ID && ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? ModelManager_1.ModelManager.WeeklyRogueModel.GetCurrency(e) : this.Nao.get(e) ?? 0
    }
    UpdateDescModel(e)
    {

        this.Oao = e ? 0 : 1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeDataUpdate)
    }
    GetDescModel()
    {

        return this.Oao
    }
    GetEntranceViewModel()
    {

        return void 0 === this.jBC && (this.jBC = new RoguelikeEntranceViewModel_1.RoguelikeEntranceViewModel);
        this.jBC
    }
    ClearEntranceViewModel()
    {

        this.jBC = void 0
    }
    SetRoguelikeChooseData(e)
    {

        for (const t of e) this.qao.set(t.c5n, new RoguelikeChooseData_1.RoguelikeChooseData(t))
    }
    GetRoguelikeChooseDataById(e)
    {

        return this.qao.get(e)
    }
    GetSortElementInfoArrayMap(e = void 0)
    {

        var t, o, r;
        i = new Map;
        for ([t, o] of this.RogueInfo.ElementDict) 9 !== t && i.set(t, o);
        if (e)
            for (var [n, a] of e) 9 !== n && (r = i.get(n) ?? 0, i.set(n, r + a));
        var l, s;
        u = new Array;
        g = new Map;
        for ([l, s] of i)
        {

            var h = new RoguelikeDefine_1.ElementInfo(Number(l), s);
            e && (h.IsPreview = 0 < (e.get(l) ?? 0)), u.push(h), g.set(h.ElementId, h)
        }
        return u.sort((e, t) => t.Count - e.Count), [u, g]
    }
    CheckInRoguelike()
    {

        var e = DreamLinkController_1.DreamLinkController.GetCurrentActivityData();
        return !(e && e.IsDreamLinkInst(ModelManager_1.ModelManager.CreatureModel.GetInstanceId()) || 15 !== ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.CreatureModel.GetInstanceId())?.InstSubType) && ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()
    }
    CheckInRoguelikeOnly()
    {

        return 15 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.CreatureModel.GetInstanceId())?.InstSubType && ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()
    }
    CheckIsGuideDungeon()
    {

        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon;
        t = this.GetParamConfigBySeasonId();
        return !(!t || !e || !t.GuideInstArray) && t.GuideInstArray.includes(e.Id)
    }
    GetTalentTreeViewModel()
    {

        return void 0 === this.$BC && (this.$BC = new RoguelikeTalentTreeViewModel_1.RoguelikeTalentTreeViewModel);
        this.$BC
    }
    ClearTalentTreeViewModel()
    {

        this.$BC = void 0
    }
    get RoguelikeSkillDataMap()
    {

        return this.Gao
    }
    SetRoguelikeSkillData(e, t)
    {

        this.Gao.set(e, t);
        this.$BC?.RefreshLineTypeMap()
    }
    CheckHasCanUnlockSkill()
    {

        var e = this.GetParamConfigBySeasonId();
        if (e)
        {

            var t, o;
            r = this.GetRoguelikeCurrency(e.SkillPoint);
            for ([t, o] of this.RoguelikeSkillDataMap)
                if (0 === o)
                    if ((ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTalentTreeById(t)).Consule[0] <= r) return !0
        }
        return !1
    }
    CheckRoguelikeShopRedDot()
    {

        var e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        if (e)
        {

            var t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData();
            if (t)
            {

                e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn);
                if (e)
                {

                    t = t.GetRogueActivityState();
                    if (0 === t)
                        for (const o of this.b_0(e.ShopId))
                            if (!o.IsSoldOut() && !o.IsLocked() && o.IfCanBuy())
                                if (!ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeShopItemChecked; o.GetGoodsId())) return !0
                }
            }
        }
        return !1
    }
    HasBlackFlowerExchanged(e)
    {

        var t = this.GetParamConfigBySeasonId();
        return !!t && t.BlackFlowerInstList.includes(e)
    }
    HasBlackFlowerDrop()
    {

        var e = this.GetParamConfigBySeasonId();
        return !!e && 0 !== e.BlackFlowerDropId
    }
    HasBossChallengeMode()
    {

        return 0 !== this.GetBossChallengeInstId()
    }
    GetBossChallengeInstId()
    {

        var e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        return void 0 === e ? 0 : ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn).ChallengeInstanceId
    }
    b_0(e)
    {

        var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopFirstTabId(e);
        return ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e, t, !1)
    }
    GetMapNoteShowState()
    {

        return !1
    }
    RecordRoguelikeShopRedDot()
    {

        var t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        if (t)
        {

            t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(t.UHn);
            if (t)
            {

                let e = !1;
                for (const o of this.b_0(t.ShopId)) o.IsSoldOut() || o.IsLocked() || !o.IfCanBuy() || ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeShopItemChecked; o.GetGoodsId()) || (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeShopItemChecked; o.GetGoodsId()); e = !0);
                e && (ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeShopItemChecked), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeDataUpdate))
            }
        }
    }
    GetRoguelikeAchievementRedDot()
    {

        var e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        return void 0 !== e && (e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn), !!ModelManager_1.ModelManager.AchievementModel.GetCategoryRedPointState(e.Achievement))
    }
    CheckRogueIsOpen()
    {

        return ModelManager_1.ModelManager.FunctionModel.IsOpen(110056) && void 0 !== ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData() && 2 !== ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData().GetRogueActivityState()
    }
    GetParamConfigBySeasonId(e = void 0)
    {

        return e ? (e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e), ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueParamConfig(e.ParamId)) : (e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData) ? (e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn), ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueParamConfig(e.ParamId)) : ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueParamConfig()
    }
}
exports.RoguelikeModel = RoguelikeModel;
//# sourceMappingURL=RoguelikeModel.js.map
