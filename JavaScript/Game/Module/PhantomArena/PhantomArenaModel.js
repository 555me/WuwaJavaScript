"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DropPackageById_1 = require("../../../Core/Define/ConfigQuery/DropPackageById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData"),
    PhantomCardData_1 = require("./Battle/Model/PhantomCardData"),
    CardDetailFactorDescItem_1 = require("./Common/CardDetail/CardDetailFactorDescItem"),
    PhantomArenaDefine_1 = require("./PhantomArenaDefine"),
    DeckInfo_1 = require("./Prepare/DeckBuilder/DeckInfo");
class PhantomArenaModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.RoleUnlockQueue = [], this.BadgeUnlockQueue = [], this.CardUnlockQueue = [],
            this.CardOutlookUnlockQueue = [], this.EntranceOpenQueue = !1, this.Lsf = void 0, this.itu = (e,
            t) => {
                e = e.ElementId, t = t.ElementId;
                return 0 === e && 0 !== t ? 1 : 0 === t && 0 !== e ? -1 : e - t
            }, this.Bvg = (e, t) => {
                var r = e.Element,
                    a = t.Element;
                return 0 === r && 0 !== a ? 1 : 0 === a && 0 !== r ? -1 : r === a ? t.Cost - e.Cost : r - a
            }, this.XOu = (e, t) => {
                e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeById(e), t =
                    ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeById(t);
                return e.SortIndex - t.SortIndex
            }
    }
    GetPermanentPhantomArenaActivityData() {
        if (!this.Lsf)
            for (const e of ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap()
                    .values())
                if (e.Type === Protocol_1.Aki.Protocol.uks.Proto_PhantomBattleRecord) {
                    this.Lsf = ModelManager_1.ModelManager.PhantomArenaModel.GetPhantomArenaActivityData(e.Id);
                    break
                } return this.Lsf
    }
    GetPhantomArenaActivityData(e) {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)
    }
    GetActivityUnlock(e) {
        return !(e <= 0) && this.GetPhantomArenaActivityData(e)
            .IsUnLock()
    }
    IsNewPhantomArenaActivity(e) {
        return this.GetPhantomArenaActivityData(e)
            .Type === Protocol_1.Aki.Protocol.uks.Proto_PhantomBattleRecord
    }
    CanCardUnlock(e) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        if (!e.EnableBuy) return !1;
        for (const t of e.UnlockConsumeItems)
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.ItemId) < t.Count) return !
            1;
        return !0
    }
    IsCardUnlock(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .IsCardUnlock(e)
    }
    IsCardOutlookUnlock(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .IsCardOutlookUnlock(e)
    }
    IsBadgeUnlock(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeById(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .IsBadgeUnlock(e)
    }
    OnCardOutlookUnlock(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .OnCardOutlookUnlock(e)
    }
    AddCardListByNotify(e) {
        var e = e.gg1,
            t = e[0].wg1,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .AddCardListByNotify(e)
    }
    GetActivityIdByRoleId(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(e)
            .ActivityId
    }
    AddRoleByNotify(e) {
        var e = e.pg1,
            t = this.GetActivityIdByRoleId(e[0].xg1),
            r = this.GetPhantomArenaActivityData(t);
        for (const a of e) r.AddRoleInfo(a)
    }
    OnRoleReward(e) {
        var t = this.GetActivityIdByRoleId(e);
        this.GetPhantomArenaActivityData(t)
            .OnRoleReward(e)
    }
    UpdateDeckList(e, t) {
        this.GetPhantomArenaActivityData(t)
            .UpdateProtocolDeckInfoList(e)
    }
    AddProtocolDeckInfo(e, t) {
        this.GetPhantomArenaActivityData(t)
            .AddProtocolDeckInfo(e)
    }
    UpdateProtocolDeckInfo(e, t) {
        this.GetPhantomArenaActivityData(t)
            .UpdateProtocolDeckInfo(e)
    }
    GetDustItemId(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(e)
            .DustItemId
    }
    GetExpItemId(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(e)
            .ExpItemId
    }
    GetPointsItemId(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(e)
            .Integration
    }
    GetRewardItemId(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(e)
            .RewardItemId
    }
    FilterCardList(e, t) {
        var r, a = [],
            n = t.CostFilter,
            o = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardFilter(n)
            .CostList;
        for (const i of e) !t.IncludeLocked && i.IsLocked || (0 === (r = t.ElementFilter) ||
            PhantomArenaDefine_1.cardTabTypeToFilterElementList[r].includes(i.Element)) && o.includes(i
            .Cost) && a.push(i);
        return a
    }
    SortCardSlotList(e, r) {
        const a = PhantomArenaDefine_1.cardSlotSortTypeToSortFunc[r.SortType];
        e.sort((e, t) => this.CompareCardSlot(e, t, a, r.IsAscending))
    }
    CompareCardSlot(e, t, r, a) {
        let n = r(e, t);
        return (n = 0 === n ? (0, PhantomArenaDefine_1.cardSlotDefaultSortFunc)(e, t) : n) * (a ? 1 : -1)
    }
    GetCardFaceType(e) {
        return this.IsCardOutlookUnlock(e) && this.CheckCardSpineConfigValid(e) ? 1 : 0
    }
    CheckCardSpineConfigValid(e) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        return !StringUtils_1.StringUtils.IsEmpty(e.SpineAtlas) && !StringUtils_1.StringUtils.IsEmpty(e
            .SpineSkeleton)
    }
    CreateCardSpineData(e) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        return {
            CardSpineAtlasPath: e.SpineAtlas,
            CardSpineSkeletonPath: e.SpineSkeleton,
            AnimationName: "idle",
            IsLoop: !0
        }
    }
    GetChallengeData(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .GetChallengeInfoById(e)
    }
    GetPermanentChallengeData(e) {
        return this.GetPermanentPhantomArenaActivityData()
            ?.GetChallengeInfoById(e)
    }
    GetLastUsedCardRoleId(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetLastUsedCardRoleId()
    }
    SetLastUsedCardDeckServerId(e, t) {
        this.GetPhantomArenaActivityData(t)
            .SetLastUsedDeckServerId(e)
    }
    GetLastUsedCardDeckServerId(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetLastUsedDeckServerId()
    }
    GetDeckByDeckId(e, t) {
        return this.GetPhantomArenaActivityData(t)
            .GetClientDeckInfo(e)
    }
    CreateEditableDeckListFromProtocolData(e) {
        return this.GetPhantomArenaActivityData(e)
            .CreateDeckInfoListFromProtocol()
    }
    CreateDeckInfoFromDeckConfigId(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetCardListByDeckConfigId(e),
            r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetDeckConfigInfo(e),
            a = new DeckInfo_1.DeckInfo,
            n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r.Name);
        a.SetDeckName(n), a.SetDeckConfigId(e), a.SetElementCountLimit(r.ElementCountLimit), a
            .SetCoreCardCountLimit(r.CoreCardCountLimit), a.SetFieldCardCountLimit(r.FieldCardCountLimit), a
            .SetItemCardCountLimit(r.ItemCardCountLimit), a.SetNormalCardCountLimit(r.NormalCardCountLimit), a
            .SetCoreCost(ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomArenaCardCoreCost());
        for (const s of t) {
            var o = s.CardId,
                i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(o),
                i = {
                    CardId: o,
                    Cost: i.Cost,
                    Element: i.Element,
                    MaxCount: i.CardGroupNum,
                    AddCount: s.Num,
                    CardType: i.Type
                },
                i = a.AddCard(i);
            0 !== i && Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43, "从配置表中创建卡组时，添加卡牌失败", [
                "deckConfigId", e
            ], ["cardId", o], ["result", i])
        }
        return a
    }
    CreateEmptyTempDeckInfo(e) {
        var e = this.GetPhantomArenaActivityData(e)
            .CreateClientDeckInfo(),
            t = (e.SetDeckServerId(PhantomArenaDefine_1.DECK_ID_EMPTY_TEMP), MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew("PhantomBattle_1038"));
        return e.SetDeckName(t), e
    }
    GetUnlockCardCountInDeck(e) {
        let t = 0;
        for (const a of e.GetCardSlotList()) {
            var r = a.CardId;
            this.IsCardUnlock(r) && (t += a.Count)
        }
        return t
    }
    GetPhantomBattleGymLevelList(e, t) {
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleGymConfig(e),
            r = new Array;
        for (const a of e) t && a.IfRepeat || r.push(a.Level);
        return r
    }
    GetPhantomBattleGymConfigByLevel(e, t) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleGymConfigByLevel(t, e)
    }
    GetChallengeStateById(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e)
            .ActivityId,
            t = this.GetPhantomArenaActivityData(t)
            .GetChallengeInfoById(e);
        return !t || !t.K6n || ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(
                e)
            .IsReChallenge && !this.GetRepeatChallengeOpen(e) ? 0 : t.Sg1 ? 2 : 1
    }
    GetPermanentChallengeStateById(e) {
        e = this.GetPermanentPhantomArenaActivityData()
            ?.GetChallengeInfoById(e);
        return e && e.K6n ? e.Sg1 ? 2 : 1 : 0
    }
    UpdateChallengeInfoByNotify(e) {
        var t = e.ug1[0].yg1,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(t)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateChallengeInfoList(e.ug1)
    }
    UpdateChallengeInfoBySettleResult(e, t, r, a) {
        var n = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e)
            .ActivityId;
        this.GetPhantomArenaActivityData(n)
            .UpdateChallengeInfoById(e, t, r, a)
    }
    IsChallengeLock(e) {
        return 0 === this.GetChallengeStateById(e)
    }
    IsGymLock(e, t) {
        return 0 === (this.GetChallengeStateListByGymLevel(e, t)[0]?.State ?? 0)
    }
    IsGymUnlockChecked(e, t) {
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaEntranceGymCheck);
        return r && r.has(t) ? r.get(t)
            .includes(e) : ((r = new Map)
                .set(t, []), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PhantomArenaEntranceGymCheck, r), !1)
    }
    SetGymUnlockChecked(e, t) {
        var r, a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaEntranceGymCheck);
        a && a.has(t) ? (r = a.get(t))
            .includes(e) || (r.push(e), a.set(t, r), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.PhantomArenaEntranceGymCheck, a)) : ((r = new Map)
                .set(t, [e]), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PhantomArenaEntranceGymCheck, r))
    }
    UpdateMasterInfoByNotify(e) {
        e.dg1 && this.GetPhantomArenaActivityData(e.w6n)
            .UpdateMasterInfo(e.dg1)
    }
    GetMasterLevel(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetMasterLevel()
    }
    GetMasterTitleId(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetMasterTitleId()
    }
    GetMasterTitleIdByLevel(e, t) {
        return this.GetMasterLevelConfig(e, t)
            .TitleId
    }
    GetMasterLevelConfig(e, t) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleMasterLevelConfigByLevel(t, e)
    }
    GetMasterLevelRewardIfTaken(e, t) {
        return !(t <= 0) && (e = this.GetMasterLevelConfig(e, t), this.GetPhantomArenaActivityData(t)
            .GetMasterLevelRewardIfTaken(e.Id))
    }
    GetMasterLevelRewardCanTake(e, t) {
        var r = this.GetMasterLevelConfig(e, t)
            .ExpNeed,
            a = this.GetMasterExpNow(t);
        return !(0 === this.GetMasterLevelRewardList(e, t)
            .length) && r <= a && !this.GetMasterLevelRewardIfTaken(e, t)
    }
    GetMasterLevelRewardList(e, t) {
        e = this.GetMasterLevelConfig(e, t)
            .NormalDropId;
        return e <= 0 ? [] : ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)
    }
    GetPhantomBattleMasterLevelConfigList(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleMasterLevelConfigByActivityId(e)
    }
    GetMasterExpNextNeed(e) {
        var t = this.GetMasterLevel(e),
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleMasterLevelConfigByLevel(e, t);
        return e.ExpNeed + e.ExpNext
    }
    GetMasterExpNow(e, t) {
        var r = this.GetPhantomArenaActivityData(e)
            .GetMasterExp();
        return !t && (t = this.GetMasterLevelMax(e), (t = this.GetMasterLevelConfig(t, e)
            .ExpNeed) <= r) ? t : r
    }
    GetMasterExpWeek(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetMasterExpWeek()
    }
    t_u(e, t) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeIdListByGymId(t, e)
    }
    GetChallengeStateListByGymLevel(e, t) {
        var r = this.t_u(e, t),
            a = (this.GetPhantomBattleGymConfigByLevel(e, t)
                .IfRepeat && r.length !== PhantomArenaDefine_1.REPEAT_GYM_MAX_DIFFICULTY && Log_1.Log
                .CheckError() && Log_1.Log.Error("PhantomArena", 75, "错误的复刷道馆难度数量", ["配置数量", r.length]), []);
        for (let e = 0; e < r.length; e++) {
            var n = r[e],
                n = {
                    Id: n,
                    State: this.GetChallengeStateById(n),
                    IsLast: e === r.length - 1
                };
            a.push(n)
        }
        return a
    }
    GetFinishedChallengeCount(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetFinishedChallengeCount()
    }
    GetPermanentFinishedChallengeCount(e) {
        e = this.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(e);
        if (void 0 === e) return 0;
        let t = 0;
        for (const r of e.values())
            for (const a of r) 2 === this.GetPermanentChallengeStateById(a) && t++;
        return t
    }
    GetPermanentAllChallengeCount(e) {
        e = this.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(e);
        if (void 0 === e) return 0;
        let t = 0;
        for (const r of e.values()) t += r.length;
        return t
    }
    GetMapUnlock(e) {
        e = this.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(e);
        if (!e) return !1;
        let t = !1;
        for (const r of e.values())
            for (const a of r)
                if (0 !== this.GetPermanentChallengeStateById(a)) {
                    t = !0;
                    break
                } return t
    }
    GetRepeatChallengeOpen(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e);
        return !!t.IsReChallenge && (!t.EnableCheckReChallengeFunc || (void 0 === (t = ConfigManager_1
                .ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(t.ActivityId)
                .FuncOpenChallenge.get(e)) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena",
                87, "复刷挑战未配置功能开关", ["ChallengeId", e]), !1) : ModelManager_1.ModelManager.FunctionModel
            .IsOpen(t)))
    }
    GetFirstRewardListByChallengeId(e) {
        var t, r, a = [],
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e)
            .FirstPassDropId;
        for ([t, r] of DropPackageById_1.configDropPackageById.GetConfig(e)
            .DropPreview) {
            var n = [{
                ItemId: t,
                IncId: 0
            }, r];
            a.push(n)
        }
        return a
    }
    GetRewardListByChallengeId(e) {
        var t = [],
            r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e),
            e = this.GetChallengeStateById(e);
        if (r.IsReChallenge || 2 === e)
            for (var [a, n] of r.PassDropId) {
                a = [{
                    ItemId: a,
                    IncId: 0
                }, n];
                t.push(a)
            } else {
                var o, i, e = r.FirstPassDropId;
                for ([o, i] of DropPackageById_1.configDropPackageById.GetConfig(e)
                    ?.DropPreview ?? new Map) {
                    var s = [{
                        ItemId: o,
                        IncId: 0
                    }, i];
                    t.push(s)
                }
            }
        return t
    }
    GetPermanentRewardListByChallengeId(e) {
        var t = [],
            r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e),
            e = this.GetPermanentChallengeStateById(e);
        if (r.IsReChallenge && 2 === e)
            for (var [a, n] of r.PassDropId) {
                a = [{
                    ItemId: a,
                    IncId: 0
                }, n];
                t.push(a)
            } else {
                var o, i, e = r.FirstPassDropId;
                for ([o, i] of DropPackageById_1.configDropPackageById.GetConfig(e)
                    ?.DropPreview ?? new Map) {
                    var s = [{
                        ItemId: o,
                        IncId: 0
                    }, i];
                    t.push(s)
                }
            }
        return t
    }
    GetMasterLevelData(e) {
        var t = this.GetMasterLevelMax(e),
            r = [];
        for (const n of this.GetPhantomBattleMasterLevelConfigList(e)) {
            var a = {
                Level: n.Level,
                ExpLevel: n.ExpNeed,
                ExpNext: n.ExpNext,
                IsMax: n.Level >= t
            };
            r.push(a)
        }
        return r
    }
    GetMasterLevelDescData(e, t) {
        var r = this.GetMasterLevelConfig(e, t)
            .Desc,
            a = this.GetMasterLevel(t),
            n = [];
        for (const i of r) {
            var o = {
                Level: e,
                StringId: i,
                IsDone: e <= a
            };
            n.push(o)
        }
        return n
    }
    GetMasterLevelMax(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleMasterLevelConfigByActivityId(e)
            .length
    }
    UpdateMasterLevelByConfigIds(e, t) {
        const r = this.GetPhantomArenaActivityData(t);
        e.forEach(e => {
            r.UpdateMasterLevelByConfigId(e)
        })
    }
    GetCardItemIdInBattleResult(e) {
        var t = [];
        for (const r of e.DS_) 60009 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(r.L8n)
            ?.ItemType && t.push(r.L8n);
        return t
    }
    GetRewardItemDataInBattleResult(e, t) {
        var r, a = [];
        if (e)
            for (const n of e.DS_) this.Mwu(n.L8n, t) || (r = new RewardItemData_1.RewardItemData(n.L8n, n.m9n),
                a.push(r));
        return a
    }
    Mwu(e, t) {
        var r = this.GetExpItemId(t),
            t = this.GetPointsItemId(t);
        return e === r || e === t
    }
    GetPermanentIsDifficultCompleted(e, t) {
        e = this.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(e)
            ?.get(t);
        if (!e) return !1;
        for (const r of e)
            if (2 !== this.GetPermanentChallengeStateById(r)) return !1;
        return !0
    }
    GetPermanentDefaultChallengeIdAndMarkId(t) {
        if (void 0 !== t) return this.hPg(t);
        t = ModelManager_1.ModelManager.WorldMapModel?.WorldMapId;
        if (t) {
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamByMapId(t);
            if (t)
                for (const e of t) {
                    const a = this.hPg(e.Id);
                    if (a) return a
                }
        }
        t = this.GetPermanentPhantomArenaActivityData()
            ?.GetAllChallengeIds();
        if (t) {
            let e = void 0;
            for (const n of t) {
                e = {
                    ChallengeId: n,
                    MarkId: ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(n)
                        .MarkId
                };
                var r = this.GetPermanentChallengeStateById(n);
                if (1 === r || 0 === r) return e
            }
            return e
        }
    }
    hPg(e) {
        let t = void 0;
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMapId(e);
        if (e) {
            for (const a of e) {
                var r = a.MarkId,
                    r = (t = {
                        ChallengeId: a.Id,
                        MarkId: r
                    }, this.GetPermanentChallengeStateById(a.Id));
                if (0 === r || 1 === r) break
            }
            return t
        }
    }
    GetPermanentSortedDifficultList(e) {
        var e = this.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(e);
        if (e) return (e = Array.from(e.keys()))
            .sort((e, t) => e - t), e
    }
    GetCollectTabDataList(e) {
        e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(e);
        const t = [];
        return e.forEach(e => {
            ModelManager_1.ModelManager.FunctionModel.IsOpen(e.FunctionId) && t.push(e)
        }), t
    }
    GetDetailViewCardData(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e),
            r = this.IsCardUnlock(e),
            a = this.IsCardOutlookUnlock(e),
            n = t.InitAttack;
        return {
            IsLock: !r,
            CardId: e,
            Cost: t.Cost,
            Attack: n.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
            Life: n.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0,
            Element: t.Element,
            CardFaceType: this.GetCardFaceType(e),
            CardFaceTexturePath: t.CardFaceTexture,
            CardSpineData: this.CreateCardSpineData(e),
            OutlookUnlocked: a,
            CardType: t.Type
        }
    }
    GetCollectCardDataListByIdList(e) {
        var t = [];
        for (const o of e) {
            var r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(o),
                a = r.InitAttack,
                n = this.IsCardOutlookUnlock(o),
                a = {
                    CardId: o,
                    CardFaceTexturePath: r.CardFaceTexture,
                    Cost: r.Cost,
                    Element: r.Element,
                    Attack: a.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
                    Life: a.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0,
                    IsLocked: !this.IsCardUnlock(o),
                    OutlookUnlocked: n,
                    CardFaceType: this.GetCardFaceType(o),
                    CardSpineData: this.CreateCardSpineData(o),
                    CardType: r.Type
                };
            t.push(a)
        }
        return t
    }
    GetCollectCardDataList(e, t = -1, r = !1) {
        var a, n, o, i = [];
        for (const s of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardByActivityId(e)) s
            .ActivityId !== e || s.IsNpcCard && !r || -1 !== t && s.Element !== t || (a = s.Id, o = s
                .InitAttack, n = this.IsCardOutlookUnlock(a), o = {
                    CardId: a,
                    CardFaceTexturePath: s.CardFaceTexture,
                    Cost: s.Cost,
                    Element: s.Element,
                    Attack: o.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
                    Life: o.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0,
                    IsLocked: !this.IsCardUnlock(a),
                    CardSpineData: this.CreateCardSpineData(a),
                    CardFaceType: this.GetCardFaceType(a),
                    OutlookUnlocked: n,
                    CardType: s.Type
                }, i.push(o));
        return i.sort(this.Bvg), i
    }
    GetCollectCardElementCount(e) {
        var e = this.GetCollectCardDataList(e),
            t = new Map;
        for (const n of e) {
            var r = t.get(n.Element) ?? [0, 0],
                a = this.IsCardUnlock(n.CardId);
            t.set(n.Element, [r[0] + (a ? 1 : 0), r[1] + 1])
        }
        return t
    }
    GetCollectCardElementDataList(e) {
        var t, r, a, n = this.GetCollectCardElementCount(e),
            o = [],
            i = this.IsNewPhantomArenaActivity(e);
        let s = void 0;
        i && (s = {
            ElementId: -1,
            Count: 0,
            All: 0
        });
        for ([t, r] of n)(0 !== t || i) && (a = {
            ElementId: t,
            Count: r[0],
            All: r[1]
        }, o.push(a), s) && (s.Count += r[0], s.All += r[1]);
        return o.sort(this.itu), s && o.unshift(s), o
    }
    GetCollectBadgeIdList(e) {
        var t, r = [];
        for (const a of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetAllPhantomBattleBadge()) a
            .ActivityId === e && (t = a.Id, r.push(t));
        return r
    }
    GetCollectBadgeGroupMap(e) {
        const t = this.GetCollectBadgeIdList(e);
        var r = new Map;
        for (const o of t) {
            var a = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeById(o)
                .GroupId,
                n = r.get(a) ?? [];
            n.push(o), r.set(a, n)
        }
        for (const [, t] of r) t.sort(this.XOu);
        return r
    }
    GetCollectBadgeGroupDataList(e) {
        var t, r, a = [];
        for ([t, r] of this.GetCollectBadgeGroupMap(e)) {
            var n = {
                GroupId: t,
                BadgeIdList: r
            };
            a.push(n)
        }
        return a
    }
    GetCardUnlockCount(e) {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardByActivityId(e)) r
            .ActivityId === e && !r.IsNpcCard && this.IsCardUnlock(r.Id) && (t += 1);
        return t
    }
    GetCardAllCount(e) {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardByActivityId(e)) r
            .ActivityId !== e || r.IsNpcCard || (t += 1);
        return t
    }
    GetBadgeUnlockCount(e) {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetAllPhantomBattleBadge()) this
            .IsBadgeUnlock(r.Id) && r.ActivityId === e && (t += 1);
        return t
    }
    GetBadgeAllCount(e) {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetAllPhantomBattleBadge()) r
            .ActivityId === e && (t += 1);
        return t
    }
    GetCardRewardStateById(e) {
        var t = this.GetCardRewardInfoById(e),
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardById(e)
            .ActivityId;
        return t && this.GetCardUnlockCount(e) >= t.bg1 ? t.Rg1 ? 3 : 2 : 1
    }
    GetCardRewardNeedCountById(e) {
        return this.GetCardRewardInfoById(e)
            .bg1
    }
    GetCardRewardProgress(e) {
        var t = [];
        for (const a of this.GetCardRewardConfigList(e)) {
            var r = this.GetCardRewardNeedCountById(a);
            t.push(r)
        }
        e = this.GetCardUnlockCount(e);
        return this.ufu(t, e)
    }
    GetCardRewardPopupTupleData(e) {
        var t, r, a = [],
            n = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardById(e)
            .DropId,
            n = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(n)
            .DropPreview,
            o = this.GetCardRewardInfoById(e)
            .Rg1;
        for ([t, r] of n) {
            var i = {
                Id: t,
                Num: r,
                Taken: o
            };
            a.push(i)
        }
        return a
    }
    GetBadgeRewardNeedCountById(e) {
        return this.GetBadgeRewardInfoById(e)
            .bg1
    }
    GetBadgeRewardStateById(e) {
        var t = this.GetBadgeRewardInfoById(e),
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardById(e)
            .ActivityId;
        return t && this.GetBadgeUnlockCount(e) >= t.bg1 ? t.Rg1 ? 3 : 2 : 1
    }
    ufu(t, r) {
        var e, a;
        if (t.length <= 0 || 0 === r) return 0;
        let n = 0;
        for (let e = 0; e < t.length; e++) {
            if (!(t[e] <= r)) break;
            n = e + 1
        }
        return n >= t.length ? 1 : (e = t[n], a = 0 < n ? t[n - 1] : 0, 1 / t.length * (n + (r - a) / (e - a)))
    }
    GetBadgeRewardProgress(e) {
        var t = [];
        for (const a of this.GetBadgeRewardConfigList(e)) {
            var r = this.GetBadgeRewardNeedCountById(a);
            t.push(r)
        }
        e = this.GetBadgeUnlockCount(e);
        return this.ufu(t, e)
    }
    GetBadgeRewardPopupTupleData(e) {
        var t, r, a = [],
            n = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardById(e)
            .DropId,
            n = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(n)
            .DropPreview,
            o = this.GetBadgeRewardInfoById(e)
            .Rg1;
        for ([t, r] of n) {
            var i = {
                Id: t,
                Num: r,
                Taken: o
            };
            a.push(i)
        }
        return a
    }
    GetDetailViewTabDataList() {
        return [{
            Index: 0,
            NameId: "PhantomBattle_1013"
        }, {
            Index: 1,
            NameId: "PhantomBattle_1014"
        }]
    }
    GetDetailViewDetailItemData(e, t) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        return 3 === e.Type ? this.GetFieldCardDetailItemData(e, t) : this.GetNormalCardDetailItemData(e)
    }
    j4m(e) {
        if (0 < e.DurableSkillId) return {
            Desc: e.DurableSkillDescription,
            Params: e.DurableSkillDescriptionParams
        }
    }
    GetFieldCardDetailItemData(e, t) {
        var r = t?.GetFieldCardSlot()
            ?.CardId === e.Id,
            a = r ? t?.GetFieldCardConditionCurNum() : 0,
            r = r ? t?.GetFieldCardConditionTargetNum() : 0,
            t = r <= a && 0 !== r ? e.FieldConditionDesc : e.FieldUnlockConditionDesc,
            a = {
                CurrentProgress: a,
                MaxProgress: r,
                Icon: e.FieldConditionIcon,
                ConditionDesc: t
            },
            r = e.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_MaxEffectCount) ?? 0,
            t = 0 < e.CountSkill ? {
                CurrentEffectCount: 0,
                TotalEffectCount: r
            } : void 0,
            r = {
                Desc: 0 < e.CountSkill ? e.CountSkillDescription : e.CardEffectDescription,
                Params: 0 < e.CountSkill ? e.CountSkillDescriptionParams : e.CardEffectDescriptionParams,
                FieldData: {
                    OutData: a
                },
                EffectCountData: t
            },
            a = this.j4m(e);
        return {
            Name: e.Name,
            ActiveSkillData: 0 < e.DurableSkillId ? a : void 0,
            PassiveSkillData: r
        }
    }
    $4m(e) {
        var t;
        if (0 < e.CountSkill) return t = e.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_MaxEffectCount) ??
            0, {
                Desc: e.CountSkillDescription,
                Params: e.CountSkillDescriptionParams,
                EffectCountData: {
                    CurrentEffectCount: 0,
                    TotalEffectCount: t
                }
            }
    }
    V4m(e) {
        e = e.InitAttack.get(Protocol_1.Aki.Protocol.GC1.Proto_DurableMax) ?? 0;
        if (0 < e) return {
            DurationDesc: e + "/" + e
        }
    }
    GetNormalCardDetailItemData(e) {
        var t = e.InitAttack,
            r = [];
        for (const l of e.CardFactorId) {
            var a = new CardDetailFactorDescItem_1.CardDetailFactorDescItemData;
            a.FactorConfigId = l, a.IsActive = !1, r.push(a)
        }
        var t = {
                Cost: e.Cost,
                Attack: t.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
                Life: t.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0
            },
            n = {
                Description: e.CardEffectDescription,
                DescriptionParams: e.CardEffectDescriptionParams
            },
            o = this.V4m(e),
            i = this.j4m(e),
            s = this.$4m(e),
            f = 2 === e.Type;
        return {
            Name: e.Name,
            AttributeData: f ? void 0 : t,
            CardDescriptionData: f ? void 0 : n,
            FactorDataList: r,
            DurationData: o,
            ActiveSkillData: i,
            PassiveSkillData: s
        }
    }
    GetDetailViewEntryData(e) {
        var t = [],
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e),
            e = (t.push(...e.EntryIdList), e.CardFactorId);
        for (const a of e) {
            var r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleFactorConfig(a)
                .EntryId;
            0 < r && !t.includes(r) && t.push(r)
        }
        return t
    }
    UpdateCardRewardByNotify(e) {
        var e = e.Cg1,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardById(e[0].Pg1)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateCardReward(e)
    }
    UpdateCardRewardByIds(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardById(e[0])
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateCardRewardByIds(e)
    }
    AddBadgeListByNotify(e) {
        var e = e.mg1,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeById(e[0].Ig1)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .AddBadgeListByNotify(e)
    }
    UpdateBadgeRewardByNotify(e) {
        var e = e.fg1,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardById(e[0].Tg1)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateBadgeReward(e)
    }
    UpdateBadgeRewardByIds(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardById(e[0])
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateBadgeRewardByIds(e)
    }
    GetCardRewardConfigList(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardIdList(e)
    }
    GetBadgeRewardConfigList(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardIdList(e)
    }
    GetCardRewardInfoById(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRewardById(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .GetCardRewardInfoById(e)
    }
    GetBadgeRewardInfoById(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeRewardById(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .GetBadgeRewardInfoById(e)
    }
    GetBadgeSkillByGroupId(e) {
        var t = [];
        for (const a of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeGroupById(e)
                .PhantomBattleSkillId) {
            var r = {
                GroupId: e,
                SkillId: a
            };
            t.push(r)
        }
        return t
    }
    GetBadgeCollectCountByGroupId(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeGroupById(e)
            .ActivityId,
            t = this.GetCollectBadgeGroupMap(t)
            .get(e) ?? [],
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleBadgeGroupById(e);
        let r = 0;
        for (const a of t) this.IsBadgeUnlock(a) && (r += 1);
        return {
            Now: r,
            Need: e.Num,
            All: t.length
        }
    }
    UpdateTaskInfo(e) {
        var e = e.E$s,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskConfigById(e[0].s5n)
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateTaskInfo(e)
    }
    UpdateTaskByIds(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskConfigById(e[0])
            .ActivityId;
        this.GetPhantomArenaActivityData(t)
            .UpdateTaskByIdList(e)
    }
    GetTaskTabList(e) {
        var t = [];
        for (const r of this.GetPhantomArenaActivityData(e)
                .GetTaskTabMap()) 0 < r[1].length && t.push(r[0]);
        return t.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskTabConfigById(e);
            return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskTabConfigById(t)
                .Order - e.Order
        }), t
    }
    GetTaskDataByTabId(e, t) {
        var r = this.GetPhantomArenaActivityData(t)
            .GetTaskTabMap(),
            a = this.GetPhantomArenaActivityData(t)
            .GetTaskMap();
        if (!r.get(e)) return [];
        var r = r.get(e) ?? [],
            n = [],
            o = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(t)
            .ShopItemId;
        for (const l of r) {
            var i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetTaskConfigById(l),
                s = i.NormalDropId,
                s = this.GetPhantomArenaActivityData(t)
                .GetPreviewReward(s);
            if (this.IsInLimitTime(t)[0]) {
                let e = !1;
                for (const d of s) d[0].ItemId === o && (e = !0, d[1] += i.LimitShopItemNum);
                e || (f = [{
                    IncId: 0,
                    ItemId: o
                }, i.LimitShopItemNum], s.unshift(f))
            }
            var f = {
                TaskConfig: a.get(l),
                Reward: s
            };
            n.push(f)
        }
        return n
    }
    GetSpecialTask(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetSpecialTask()
    }
    GetAllCanReceiveTaskIdsByTabId(e, t) {
        return this.GetPhantomArenaActivityData(e)
            .GetAllCanReceiveTaskIdsByTabId(t)
    }
    GetAllTaskProgress(e) {
        var e = this.GetPhantomArenaActivityData(e)
            .GetTaskMap(),
            t = {
                Current: 0,
                Target: e.size
            };
        for (const r of e.values()) r.H6n >= Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish && (t
            .Current += 1);
        return t
    }
    GetAllTaskSecondCurrencyNum(e) {
        var e = this.GetPhantomArenaActivityData(e)
            .GetTaskMap(),
            t = ConfigManager_1.ConfigManager.GachaConfig?.SecondCurrency();
        let r = 0;
        for (const i of e.keys()) {
            var a = (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetTaskConfigById(i))
                ?.NormalDropId;
            if (void 0 !== a) {
                a = ConfigManager_1.ConfigManager.RewardConfig?.GetDropPackage(a)
                    ?.DropPreview;
                if (a)
                    for (var [n, o] of a)
                        if (n === t) {
                            r += o;
                            break
                        }
            }
        }
        return r
    }
    GetCacheShopOpen(e) {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaEntranceShopRefresh) ?? "";
        return e.length < t.length ? (this.SetCacheShopOpen(e), !0) : t === e
    }
    SetCacheShopOpen(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaEntranceShopRefresh, e)
    }
    GetCurrencyId(e) {
        return this.GetPhantomArenaActivityData(e)
            .GetCurrencyId()
    }
    GetShopList(e) {
        e = this.GetPhantomArenaActivityData(e)
            .GetShopId();
        return e ? ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e) : []
    }
    OnShopViewOpen(e) {
        var e = this.GetPhantomArenaActivityData(e)
            .GetShopId();
        e && (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e), e = this.GetCurUnlockShopData(
            e), this.SetCacheShopOpen(e.toString()), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnPhantomArenaShopOpen))
    }
    IsInLimitTime(e, t) {
        return this.GetPhantomArenaActivityData(e)
            .GetIsInLimitTime(t)
    }
    IsRoleUnlock(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(e)
            .ActivityId;
        return this.GetPhantomArenaActivityData(t)
            .IsRoleUnlock(e)
    }
    IsRoleReward(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(e)
            .ActivityId,
            r = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(t);
        if (r.MainRoleList.includes(e))
            for (const a of r.MainRoleList)
                if (this.GetPhantomArenaActivityData(t)
                    .IsRoleReward(a)) return !0;
        return this.GetPhantomArenaActivityData(t)
            .IsRoleReward(e)
    }
    IsMainRole(e) {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(e)
            .ActivityId;
        return ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleActivityConfig(t)
            .MainRoleList.includes(e)
    }
    GetCardRoleList(e) {
        var t = [],
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRoleByActivityId(e),
            r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const a of e) a.IsTrail || (0 === a.Type || 2 === a.Type && 0 === r || 1 === a.Type && 1 === r) &&
            t.push(a.Id);
        return t
    }
    CreateCardDataList(e) {
        var t = [];
        for (const a of e) {
            var r = new PhantomCardData_1.PhantomCardData;
            r.InitData(a), t.push(r)
        }
        return t
    }
    GetPhantomArenaActivityRedDot(e) {
        return this.GetMasterLevelRewardRedDot(e) || this.CheckTaskRedDot(e) || this.CheckShopRedDot(e) || this
            .GetRoleRewardRedDot(e) || this.GetCardRewardRedDot(e) || this.GetBadgeRewardRedDot(e) || this
            .GetGymRedDot(e)
    }
    GetPermanentPhantomArenaActivityRedDot(e) {
        var t = this.CheckTaskRedDot(e),
            r = this.GetRoleRewardRedDot(e),
            e = this.GetCardRewardRedDot(e),
            a = t || r || e;
        return a && Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 87, "常驻BVB活动存在红点", ["hasTaskRedDot",
            t
        ], ["hasRoleRewardRedDot", r], ["hasCardRewardRedDot", e]), a
    }
    GetChallengeUnlockRedDot(e) {
        if (this.GetActivityUnlock(e)) {
            e = this.GetPermanentPhantomArenaActivityData()
                ?.GetAllChallengeIds();
            if (e)
                for (const t of e)
                    if (this.GetChallengeUnlockRedDotById(t)) return !0
        }
        return !1
    }
    GetChallengeUnlockRedDotById(e) {
        var t;
        return 0 !== this.GetPermanentChallengeStateById(e) && !(!(t = LocalStorage_1.LocalStorage.GetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomArenaChallengeUnlockRedDotCheck)) || !t
            .has(e) || t.get(e))
    }
    GetMapUnlockRedDot() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaMapUnlockRedDotCheck);
        if (e)
            for (const t of e.values())
                if (t) return !0;
        return !1
    }
    GetMapUnlockRedDotById(e) {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .PhantomArenaMapUnlockRedDotCheck)
            ?.get(e) ?? !1
    }
    SaveChallengeUnlockRedDotById(e, t) {
        let r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaChallengeUnlockRedDotCheck);
        (r = r || new Map)
        .set(e, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaChallengeUnlockRedDotCheck, r)
    }
    SaveMapUnlockRedDotById(e, t) {
        var r;
        1 !== e && (r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .PhantomArenaMapUnlockRedDotCheck) ?? new Map, t ? r.has(e) || (r.set(e, !0), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnPhantomArenaMapUnlockUpdate, e)) : r?.has(e) &&
            (r.set(e, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPhantomArenaMapUnlockUpdate, e)), LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomArenaMapUnlockRedDotCheck, r))
    }
    R8u(e) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e)
    }
    GetPhantomArenaButtonRedDot(e) {
        return this.R8u(e), this.GetRoleRewardRedDot(e) || this.GetCardRewardRedDot(e) || this
            .GetBadgeRewardRedDot(e) || this.GetGymRedDot(e)
    }
    GetGymRedDot(e) {
        if (this.GetActivityUnlock(e))
            for (const t of this.GetPhantomBattleGymLevelList(e))
                if (this.GetGymRedDotById(t, e)) return !0;
        return !1
    }
    GetGymRedDotById(e, t) {
        var r;
        return !this.IsGymLock(e, t) && ((r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.PhantomArenaEntranceGymRedDotCheck)) && r.has(t) ? !r.get(t)
            .includes(e) : ((r = new Map)
                .set(t, []), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.PhantomArenaEntranceGymRedDotCheck, r), !1))
    }
    SetGymRedDotChecked(e, t) {
        var r, a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .PhantomArenaEntranceGymRedDotCheck);
        a && a.has(t) ? (r = a.get(t))
            .includes(e) || (r.push(e), a.set(t, r), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.PhantomArenaEntranceGymRedDotCheck, a)) : ((r = new Map)
                .set(t, [e]), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .PhantomArenaEntranceGymRedDotCheck, r)), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.OnPhantomArenaChallengeUpdate)
    }
    GetRoleRewardRedDot(e) {
        if (this.GetActivityUnlock(e))
            for (const a of ModelManager_1.ModelManager.PhantomArenaModel.GetCardRoleList(e)) {
                var t = this.GetPhantomArenaActivityData(e)
                    .IsRoleUnlock(a),
                    r = this.GetPhantomArenaActivityData(e)
                    .IsRoleReward(a);
                if (t && !r) return !0
            }
        return !1
    }
    GetMasterLevelRewardRedDot(e) {
        if (this.GetActivityUnlock(e) && 0 !== this.GetMasterExpNow(e))
            for (const r of this.GetPhantomBattleMasterLevelConfigList(e)) {
                var t = r.Level;
                if (this.GetMasterLevelRewardCanTake(t, e)) return !0
            }
        return !1
    }
    CheckTaskRedDot(e) {
        var t = this.GetPhantomArenaActivityData(e);
        if (t && (this.IsInLimitTime(e)[0] || 1 === t.TimeType)) {
            var r = this.GetPhantomArenaActivityData(e)
                .GetTaskMap();
            for (const a of this.GetPhantomArenaActivityData(e)
                    .GetTaskTabMap())
                for (const n of a[1])
                    if (r.get(n)
                        .H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
        }
        return !1
    }
    CheckTaskRedDotByTab(e, t) {
        var r = this.GetPhantomArenaActivityData(t)
            .GetTaskMap(),
            t = this.GetPhantomArenaActivityData(t)
            .GetTaskTabMap();
        if (t.has(e))
            for (const a of t.get(e))
                if (r.get(a)
                    .H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    CheckShopRedDot(e) {
        var t;
        return !!this.GetActivityUnlock(e) && !(!this.IsInLimitTime(e)[0] || !(t = (e = this
                .GetPhantomArenaActivityData(e))
            ?.GetShopId() ?? void 0) || !e?.IsUnLock() || (e = ModelManager_1.ModelManager.PayShopModel
            .GetPayShopTabData(t), t = this.GetCurUnlockShopData(e), this.GetCacheShopOpen(t.toString())
            ))
    }
    GetCurUnlockShopData(e) {
        var t = [];
        for (const a of e) {
            var r = a.GetGoodsData();
            r.GetIfCanBuy() && (0 === r.BuyLimit || r.BoughtCount < r.BuyLimit) && t.push(r.Id)
        }
        return t
    }
    GetCardRewardRedDot(e) {
        if (this.GetActivityUnlock(e)) {
            var t = this.GetCardRewardConfigList(e),
                r = this.GetCardUnlockCount(e);
            for (const n of t) {
                var a = this.GetPhantomArenaActivityData(e)
                    .GetCardRewardInfoById(n);
                if (a && r >= a.bg1 && !a.Rg1) return !0
            }
        }
        return !1
    }
    GetBadgeRewardRedDot(e) {
        if (this.GetActivityUnlock(e)) {
            var t = this.GetBadgeRewardConfigList(e),
                r = this.GetBadgeUnlockCount(e);
            for (const n of t) {
                var a = this.GetPhantomArenaActivityData(e)
                    .GetBadgeRewardInfoById(n);
                if (a && r >= a.bg1 && !a.Rg1) return !0
            }
        }
        return !1
    }
}
exports.PhantomArenaModel = PhantomArenaModel;
//# sourceMappingURL=PhantomArenaModel.js.map
