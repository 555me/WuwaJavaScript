"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDangoBrawlData = exports.EDangoBrawlStorageKey = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoBrawlInterface_1 = require("./DangoBrawlInterface");
DangoBrawlServerData_1 = require("./DangoBrawlServerData");
DangoBrawlBackpackData_1 = require("./Datas/DangoBrawlBackpackData");
DangoBrawlBackpackItemData_1 = require("./Datas/DangoBrawlBackpackItemData");
DangoBrawlBackpackViewData_1 = require("./Datas/DangoBrawlBackpackViewData");
DangoBrawlBenchData_1 = require("./Datas/DangoBrawlBenchData");
DangoBrawlOutGameData_1 = require("./Datas/DangoBrawlOutGameData");
DangoAttributeComponent_1 = require("./Entity/Component/DangoAttributeComponent");
var EDangoBrawlStorageKey;
! function (t)
{
    t[t.FirstOpenPage = 0] = "FirstOpenPage";
    t[t.NewLevelRead = 1] = "NewLevelRead";
    t[t.NewRoleRead = 2] = "NewRoleRead";
    t[t.NewItemRead = 3] = "NewItemRead";
    t[t.UnlockReadInitialized = 4] = "UnlockReadInitialized";
    t[t.FirstOpenShop = 5] = "FirstOpenShop"
}(EDangoBrawlStorageKey = exports.EDangoBrawlStorageKey || (exports.EDangoBrawlStorageKey = {}));
class ActivityDangoBrawlData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.oQv = void 0;
        this.HeE = 1e4;
        this.jeE = 10;
        this.eeM = new Set;
        this.InstBase = void 0;
        this.teM = new Map;
        this.OiE = new Map;
        this.ieM = new DangoBrawlServerData_1.DangoBrawlBackPackServerData;
        this.reM = new DangoBrawlServerData_1.DangoBrawlBenchServerData;
        this.ShopServerData = new DangoBrawlServerData_1.DangoBrawlShopServerData;
        this.OpponentBackPackServerData = new DangoBrawlServerData_1.DangoBrawlBackPackServerData;
        this.FightersServerData = new DangoBrawlServerData_1.DangoBrawlFightersServerData;
        this.EventSelectServerData = new DangoBrawlServerData_1.DangoBrawlEventSelectServerData;
        this.BagpackData = void 0;
        this.BenchData = void 0;
        this.BackpackViewData = void 0
    }
    OnInit(t)
    {
        this.oQv = new DangoBrawlOutGameData_1.DangoBrawlOutGameData
    }
    PhraseEx(t)
    {
        t = t.Puv;
        void 0 !== t && (this.oQv?.PhraseEx(this.Id, t); this.EnsureUnlockReadInitialized())
    }
    GetExDataFinishShowState()
    {
        return void 0 !== this.oQv && this.oQv.IsAllLimitRewardClaimed() && this.oQv.IsAllShopGoodsSoldOut()
    }
    GetExDataRedPointShowState()
    {
        return this.CheckAllFunctionRedDot()
    }
    CheckAllFunctionRedDot()
    {
        return !!this.IsUnLock() && (this.HasFirstOpenPageRedDot() || this.HasNewLevelRedDot() || this.HasShopRedDot() || this.HasLimitRewardRedDot())
    }
    GetOutGameData()
    {
        return this.oQv
    }
    $eE(t)
    {
        return t < this.HeE ? t * this.jeE : t % this.HeE
    }
    oeM(t, a)
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, 0; this.$eE(a)) === ActivityDangoBrawlData.neM
    }
    seM(t, a)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, 0; this.$eE(a), ActivityDangoBrawlData.aeM)
    }
    heM(t, a)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, 0; this.$eE(a), ActivityDangoBrawlData.neM)
    }
    leM()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.UnlockReadInitialized, 0, 0) === ActivityDangoBrawlData.aeM
    }
    EnsureUnlockReadInitialized()
    {
        if (void 0 !== this.oQv && !this.leM())
        {
            for (const t of this.oQv.GetAllLevelDataList()) t.IsLocked || t.IsPassed || this.seM(EDangoBrawlStorageKey.NewLevelRead, t.Id);
            for (const a of this.oQv.GetUnlockedRoleIds()) this.seM(EDangoBrawlStorageKey.NewRoleRead, a);
            for (const e of this.oQv.GetUnlockedItemIds()) this.seM(EDangoBrawlStorageKey.NewItemRead, e);
            ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.UnlockReadInitialized, 0, 0, ActivityDangoBrawlData.aeM)
        }
    }
    OnNewRolesUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.heM(EDangoBrawlStorageKey.NewRoleRead, a)
    }
    OnNewItemsUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.heM(EDangoBrawlStorageKey.NewItemRead, a)
    }
    OnNewLevelsUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.heM(EDangoBrawlStorageKey.NewLevelRead, a)
    }
    HasFirstOpenPageRedDot()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.FirstOpenPage, 0, 0) === ActivityDangoBrawlData.neM
    }
    SetFirstOpenPageRedDot(t)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.FirstOpenPage, 0, 0, t ? ActivityDangoBrawlData.neM : ActivityDangoBrawlData.aeM), t || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasNewLevelRedDot(t = void 0)
    {
        if (void 0 !== this.oQv)
        {
            var a;
            if ("number" == typeof t) return void 0 !== (a = this.oQv.GetLevelData(t)) && !a.IsLocked && !a.IsPassed && this.oeM(EDangoBrawlStorageKey.NewLevelRead, t);
            for (const e of void 0 !== t ? this.oQv.GetLevelDataList(t) : this.oQv.GetAllLevelDataList())
                if (!e.IsLocked && !e.IsPassed && this.oeM(EDangoBrawlStorageKey.NewLevelRead, e.Id)) return !0
        }
        return !1
    }
    MarkNewLevelRead(t = void 0; a = void 0)
    {
        if (void 0 !== this.oQv)
        {
            if (void 0 !== t) this.seM(EDangoBrawlStorageKey.NewLevelRead, t);
            else
                for (const e of void 0 !== a ? this.oQv.GetLevelDataList(a) : this.oQv.GetAllLevelDataList()) e.IsLocked || e.IsPassed || this.seM(EDangoBrawlStorageKey.NewLevelRead, e.Id);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasNewRoleRedDot(t)
    {
        if (void 0 !== this.oQv)
        {
            if (void 0 !== t) return this.oQv.IsRoleUnlocked(t) && this.oeM(EDangoBrawlStorageKey.NewRoleRead, t);
            for (const t of this.oQv.GetUnlockedRoleIds())
                if (this.oeM(EDangoBrawlStorageKey.NewRoleRead, t)) return !0
        }
        return !1
    }
    MarkNewRoleRead(t = void 0)
    {
        if (void 0 !== this.oQv)
        {
            if (void 0 !== t)
            {
                this.seM(EDangoBrawlStorageKey.NewRoleRead, t);
                t = this.oQv.GetOppositePlayerRoleId(t);
                0 < t && this.seM(EDangoBrawlStorageKey.NewRoleRead, t)
            }
            else
                for (const a of this.oQv.GetUnlockedRoleIds()) this.seM(EDangoBrawlStorageKey.NewRoleRead, a);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasNewItemRedDot(t = void 0)
    {
        if (void 0 !== this.oQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.oQv.GetUnlockedItemIds())
                if (this.oeM(EDangoBrawlStorageKey.NewItemRead, e))
                {
                    if (void 0 === a) return !0;
                    if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type === a) return !0
                }
        }
        return !1
    }
    HasNewItemUnlockAnim(t)
    {
        return this.eeM.has(t)
    }
    RemoveNewItemUnlockAnim(t)
    {
        return this.eeM.delete(t)
    }
    CollectNewItemRedDotOnTabOpen(t = void 0)
    {
        if (this.eeM.clear(), void 0 !== this.oQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.oQv.GetUnlockedItemIds())
                if (this.oeM(EDangoBrawlStorageKey.NewItemRead, e))
                {
                    if (void 0 !== a)
                        if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type !== a) continue;
                    this.eeM.add(e);
                    this.seM(EDangoBrawlStorageKey.NewItemRead, e)
                } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    MarkNewItemRead(t = void 0)
    {
        if (void 0 !== this.oQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.oQv.GetUnlockedItemIds())
            {
                if (void 0 !== a)
                    if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type !== a) continue;
                this.seM(EDangoBrawlStorageKey.NewItemRead, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasShopRedDot()
    {
        return this.m3M() || this.g3M()
    }
    m3M()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.FirstOpenShop, 0, 0) === ActivityDangoBrawlData.neM
    }
    g3M()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.Id);
        return void 0 !== t && !((t = t.ShopId) <= 0) && ModelManager_1.ModelManager.PayShopModel.CheckShopItemCheckFlag(t)
    }
    SetShopRedDot(t)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.FirstOpenShop, 0, 0, t ? ActivityDangoBrawlData.neM : ActivityDangoBrawlData.aeM), t || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    MarkShopRead()
    {
        this.m3M() && this.SetShopRedDot(!1)
    }
    HasLimitRewardRedDot()
    {
        return !0 === this.oQv?.IsTaskHasRedDot() || !0 === this.oQv?.IsScoreRewardHasRedDot()
    }
    GetSettleRewardedItems()
    {
        return this.teM
    }
    ProtoInstBaseNotify(t)
    {
        ModelManager_1.ModelManager.DangoBrawlModel.InitBattleManager();
        this.InstBase = t;
        this.ShopServerData.Init(t.flu);
        this.FightersServerData.Init(t.Nz0);
        this.ieM.MyInfoList = [...t.lz0.cz0];
        this.OpponentBackPackServerData.MyInfoList = [...t.h_v];
        this.reM.MyInfoList = [...t.lz0.dz0];
        t.SZ0 === Protocol_1.Aki.Protocol.Tnv.Proto_EventSelect && (this.EventSelectServerData.CurrentEventSelectInfo = t.mlu);
        this.BagpackData = new DangoBrawlBackpackData_1.DangoBrawlBackpackData;
        this.BagpackData.Init(this.Id; this.ieM);
        this.BenchData = new DangoBrawlBenchData_1.DangoBrawlBenchData;
        this.BenchData.Init(this.Id; this.reM);
        this.BackpackViewData = new DangoBrawlBackpackViewData_1.DangoBrawlBackpackViewData, ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.OnBaseNotify(t)
    }
    ProtoInstPrepareNotify(t)
    {}
    ProtoInstEventSelectNotify(t)
    {}
    ProtoRoundSwitchNotify(t)
    {
        this.OiE.clear(), void 0 !== this.InstBase && (this.InstBase.sz0 = t.sz0; this.InstBase.nz0 = t.nz0; this.InstBase.Zg1 = t.Zg1; this.InstBase.az0 = t.az0; this.InstBase.hz0.length = 0; this.InstBase.hz0.push(...t.hz0));
        this.ShopServerData.UpdateShopInfo(t.flu);
        this.FightersServerData.UpdateFighters(t.Nz0);
        this.OpponentBackPackServerData.MyInfoList = [...t.h_v], void 0 !== t.mlu && (this.EventSelectServerData.CurrentEventSelectInfo = t.mlu);
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        void 0 !== a && (a.CacheRoundSwitch(t); a.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState ? Info_1.Info.IsBuildShipping ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[ProtoRoundSwitchNotify] Shipping 包出现 ShopState→ShopState 非法流程") : ModelManager_1.ModelManager.DangoBrawlModel.CreateViewData(this) : a.IsForceEnterFinalState ? a.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle) : a.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState))
    }
    ProtoCoinUpdateNotify(t)
    {
        void 0 !== this.InstBase && (this.InstBase.az0 = t.az0)
    }
    ProtoBagUpdateNotify(t)
    {
        var a = t.lz0;
        if (void 0 !== a)
        {
            this.ieM.MyInfoList = [...a.cz0];
            this.reM.MyInfoList = [...a.dz0];
            this.BagpackData = new DangoBrawlBackpackData_1.DangoBrawlBackpackData;
            this.BagpackData.Init(this.Id; this.ieM);
            var e, i, o;
            r = new Map;
            if (void 0 !== this.BenchData)
                for (const n of this.BenchData.GetItemList()) r.set(n.MyUid, [n.MyDropLguiPos, n.MyRotation]);
            this.BenchData = new DangoBrawlBenchData_1.DangoBrawlBenchData;
            this.BenchData.Init(this.Id; this.reM);
            for ([e, [i, o]] of r) void 0 !== this.BenchData.GetItem(e) && this.BenchData.MoveItem(e, i, o)
        }
        void 0 !== t.flu && this.ShopServerData.UpdateShopInfo(t.flu), void 0 !== this.BackpackViewData && (this.BackpackViewData.PendingBenchDropLguiPos = void 0)
    }
    ProtoSettleNotify(t)
    {
        var a, e;
        i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== i && (i.FinalWin = t.nD1), void 0 !== this.InstBase && (this.InstBase.sz0 = t.sz0; this.InstBase.nz0 = t.nz0);
        this.teM.clear();
        for ([a, e] of Object.entries(t.b8y)) this.teM.set(Number(a), e)
    }
    OnDangoBrawlItemGiveCoinNotify(t)
    {
        void 0 !== this.InstBase && (this.InstBase.az0 = t.az0);
        for (const a of t.OUs) a.L4d <= 0 || this.OiE.set(a.L4d, (this.OiE.get(a.L4d) ?? 0) + a.fdS)
    }
    ConsumeRoundGiveCoinDelta(t)
    {
        var a = this.OiE.get(t) ?? 0;
        return a <= 0 ? 0 : (this.OiE.delete(t), a)
    }
    OnDangoBrawlLoseCountChange(t)
    {
        void 0 !== this.InstBase && (this.InstBase.nz0 = t.nz0)
    }
    OnDangoBrawlFighterAttrChange(t)
    {
        this.FightersServerData.GetFighter(t.uE1)?.SetFinalAttrs(t.Az0);
        this._eM(t.uE1, t.Az0)
    }
    _eM(t, a)
    {
        t = this.FightersServerData.GetFighter(t);
        if (void 0 !== t)
        {
            var t = t.Camp === Protocol_1.Aki.Protocol.Rnv.X4S;
            e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.GetEntity(t)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent);
            if (void 0 !== e)
                for (var [i, o] of Object.entries(a)) e.SetAttribute(Number(i), o)
        }
    }
    OnStartFightFighters(t)
    {
        this.FightersServerData.UpdateFighters(t)
    }
    OnShopRefreshed(t)
    {
        void 0 !== t && this.ShopServerData.UpdateShopInfo(t)
    }
    OnShopSlotLocked(t, a)
    {
        return this.ShopServerData.SetSlotLocked(t, a)
    }
    OnShopBought(t, a, e, i)
    {
        var o, r, n;
        return a <= 0 ? -1 : (o = this.ShopServerData.RemoveSlot(t), e || void 0 === i ? e && (e = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(t, a); r = (n = this.BackpackViewData)?.PendingBenchDropLguiPos, void 0 !== n && (n.PendingBenchDropLguiPos = void 0); this.BenchData?.AddItemDataToMap(e, r?.LguiPos)) : (n = DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(t, a, new DangoBrawlInterface_1.PanelPos(i.rPs, i.iPs), i.g8n); this.BagpackData?.AddItemData(new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(n))), o)
    }
    OnShopSold(t)
    {
        this.BagpackData?.RemoveItemData(t);
        this.BenchData?.DelItemDataFromMap(t)
    }
    OnShopComposed(a, e, t, i, o, r)
    {
        if (!(i <= 0))
        {
            for (let t = 0; t < a.length; t++)
            {
                var n = a[t];
                t < e.length && e[t] === DangoBrawlDefine_1.EDragSourceKind.Bench ? this.BenchData?.DelItemDataFromMap(n) : this.BagpackData?.RemoveItemData(n)
            }
            var s, h;
            o || void 0 === r ? (o = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(t, i); s = (h = this.BackpackViewData)?.PendingBenchDropLguiPos, void 0 !== h && (h.PendingBenchDropLguiPos = void 0); this.BenchData?.AddItemDataToMap(o, s?.LguiPos)) : (h = DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(t, i, new DangoBrawlInterface_1.PanelPos(r.rPs, r.iPs), r.g8n); this.BagpackData?.AddItemData(new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(h)))
        }
    }
    get ShopRefreshCost()
    {
        return this.ShopServerData.MyShopInfo?.fz0 ?? 0
    }
    get ShopSlots()
    {
        return this.ShopServerData.MyShopInfo?.DEs ?? []
    }
    get ShopCoin()
    {
        return this.InstBase?.az0 ?? 0
    }
    get MyFighterMaxHp()
    {
        return this.FightersServerData.GetSelfFighter()?.MaxHp ?? 0
    }
    GetBagWeight()
    {
        return this.BagpackData?.GetCurrentWeight() ?? 0
    }
    GetShopGoodsSlotIndex(t)
    {
        return this.ShopServerData.GetSlotIndex(t)
    }
    GetShopRound()
    {
        return this.InstBase?.Zg1 ?? 1
    }
    GetShopRoundConfigId()
    {
        var t;
        a = this.InstBase?.e8n ?? 0;
        a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(a);
        return void 0 === a || a.RoundList.length <= 0 ? 0 : (t = MathUtils_1.MathUtils.Clamp(this.GetShopRound() - 1, 0, a.RoundList.length - 1), a.RoundList[t])
    }
    GetRoleId()
    {
        return this.InstBase?.Q6n ?? 0
    }
    GetTaskCanClaimableIdListByTabId(t)
    {
        var a = [];
        e = this.GetOutGameData();
        if (void 0 !== e)
            for (const i of e.GetTaskDataList(t)) 0 === i.Status && a.push(i.ConfigId);
        return a
    }
}(exports.ActivityDangoBrawlData = ActivityDangoBrawlData).neM = 0;
ActivityDangoBrawlData.aeM = 1;
//# sourceMappingURL=ActivityDangoBrawlData.js.map
