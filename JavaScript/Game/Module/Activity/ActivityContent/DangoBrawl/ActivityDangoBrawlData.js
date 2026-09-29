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
        this.nQv = void 0;
        this.cMM = 1e4;
        this.dMM = 10;
        this.ELS = new Set;
        this.InstBase = void 0;
        this.ILS = new Map;
        this.rEM = new Map;
        this.TLS = new DangoBrawlServerData_1.DangoBrawlBackPackServerData;
        this.RLS = new DangoBrawlServerData_1.DangoBrawlBenchServerData;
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
        this.nQv = new DangoBrawlOutGameData_1.DangoBrawlOutGameData
    }
    PhraseEx(t)
    {
        t = t.Puv;
        void 0 !== t && (this.nQv?.PhraseEx(this.Id, t); this.EnsureUnlockReadInitialized())
    }
    GetExDataFinishShowState()
    {
        return void 0 !== this.nQv && this.nQv.IsAllLimitRewardClaimed() && this.nQv.IsAllShopGoodsSoldOut()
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
        return this.nQv
    }
    mMM(t)
    {
        return t < this.cMM ? t * this.dMM : t % this.cMM
    }
    wLS(t, a)
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, 0; this.mMM(a)) === ActivityDangoBrawlData.LLS
    }
    PLS(t, a)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, 0; this.mMM(a), ActivityDangoBrawlData.bLS)
    }
    DLS(t, a)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, 0; this.mMM(a), ActivityDangoBrawlData.LLS)
    }
    ALS()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.UnlockReadInitialized, 0, 0) === ActivityDangoBrawlData.bLS
    }
    EnsureUnlockReadInitialized()
    {
        if (void 0 !== this.nQv && !this.ALS())
        {
            for (const t of this.nQv.GetAllLevelDataList()) t.IsLocked || t.IsPassed || this.PLS(EDangoBrawlStorageKey.NewLevelRead, t.Id);
            for (const a of this.nQv.GetUnlockedRoleIds()) this.PLS(EDangoBrawlStorageKey.NewRoleRead, a);
            for (const e of this.nQv.GetUnlockedItemIds()) this.PLS(EDangoBrawlStorageKey.NewItemRead, e);
            ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.UnlockReadInitialized, 0, 0, ActivityDangoBrawlData.bLS)
        }
    }
    OnNewRolesUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.DLS(EDangoBrawlStorageKey.NewRoleRead, a)
    }
    OnNewItemsUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.DLS(EDangoBrawlStorageKey.NewItemRead, a)
    }
    OnNewLevelsUnlocked(t)
    {
        this.EnsureUnlockReadInitialized();
        for (const a of t) this.DLS(EDangoBrawlStorageKey.NewLevelRead, a)
    }
    HasFirstOpenPageRedDot()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.FirstOpenPage, 0, 0) === ActivityDangoBrawlData.LLS
    }
    SetFirstOpenPageRedDot(t)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.FirstOpenPage, 0, 0, t ? ActivityDangoBrawlData.LLS : ActivityDangoBrawlData.bLS), t || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasNewLevelRedDot(t = void 0)
    {
        if (void 0 !== this.nQv)
        {
            var a;
            if ("number" == typeof t) return void 0 !== (a = this.nQv.GetLevelData(t)) && !a.IsLocked && !a.IsPassed && this.wLS(EDangoBrawlStorageKey.NewLevelRead, t);
            for (const e of void 0 !== t ? this.nQv.GetLevelDataList(t) : this.nQv.GetAllLevelDataList())
                if (!e.IsLocked && !e.IsPassed && this.wLS(EDangoBrawlStorageKey.NewLevelRead, e.Id)) return !0
        }
        return !1
    }
    MarkNewLevelRead(t = void 0; a = void 0)
    {
        if (void 0 !== this.nQv)
        {
            if (void 0 !== t) this.PLS(EDangoBrawlStorageKey.NewLevelRead, t);
            else
                for (const e of void 0 !== a ? this.nQv.GetLevelDataList(a) : this.nQv.GetAllLevelDataList()) e.IsLocked || e.IsPassed || this.PLS(EDangoBrawlStorageKey.NewLevelRead, e.Id);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasNewRoleRedDot(t)
    {
        if (void 0 !== this.nQv)
        {
            if (void 0 !== t) return this.nQv.IsRoleUnlocked(t) && this.wLS(EDangoBrawlStorageKey.NewRoleRead, t);
            for (const t of this.nQv.GetUnlockedRoleIds())
                if (this.wLS(EDangoBrawlStorageKey.NewRoleRead, t)) return !0
        }
        return !1
    }
    MarkNewRoleRead(t = void 0)
    {
        if (void 0 !== this.nQv)
        {
            if (void 0 !== t)
            {
                this.PLS(EDangoBrawlStorageKey.NewRoleRead, t);
                t = this.nQv.GetOppositePlayerRoleId(t);
                0 < t && this.PLS(EDangoBrawlStorageKey.NewRoleRead, t)
            }
            else
                for (const a of this.nQv.GetUnlockedRoleIds()) this.PLS(EDangoBrawlStorageKey.NewRoleRead, a);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasNewItemRedDot(t = void 0)
    {
        if (void 0 !== this.nQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.nQv.GetUnlockedItemIds())
                if (this.wLS(EDangoBrawlStorageKey.NewItemRead, e))
                {
                    if (void 0 === a) return !0;
                    if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type === a) return !0
                }
        }
        return !1
    }
    HasNewItemUnlockAnim(t)
    {
        return this.ELS.has(t)
    }
    RemoveNewItemUnlockAnim(t)
    {
        return this.ELS.delete(t)
    }
    CollectNewItemRedDotOnTabOpen(t = void 0)
    {
        if (this.ELS.clear(), void 0 !== this.nQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.nQv.GetUnlockedItemIds())
                if (this.wLS(EDangoBrawlStorageKey.NewItemRead, e))
                {
                    if (void 0 !== a)
                        if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type !== a) continue;
                    this.ELS.add(e);
                    this.PLS(EDangoBrawlStorageKey.NewItemRead, e)
                } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    MarkNewItemRead(t = void 0)
    {
        if (void 0 !== this.nQv)
        {
            var a = void 0 === t || 0 === t ? void 0 : t;
            for (const e of this.nQv.GetUnlockedItemIds())
            {
                if (void 0 !== a)
                    if (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e)?.Type !== a) continue;
                this.PLS(EDangoBrawlStorageKey.NewItemRead, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    HasShopRedDot()
    {
        return this.YlM() || this.zlM()
    }
    YlM()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, EDangoBrawlStorageKey.FirstOpenShop, 0, 0) === ActivityDangoBrawlData.LLS
    }
    zlM()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.Id);
        return void 0 !== t && !((t = t.ShopId) <= 0) && ModelManager_1.ModelManager.PayShopModel.CheckShopItemCheckFlag(t)
    }
    SetShopRedDot(t)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, EDangoBrawlStorageKey.FirstOpenShop, 0, 0, t ? ActivityDangoBrawlData.LLS : ActivityDangoBrawlData.bLS), t || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    MarkShopRead()
    {
        this.YlM() && this.SetShopRedDot(!1)
    }
    HasLimitRewardRedDot()
    {
        return !0 === this.nQv?.IsTaskHasRedDot() || !0 === this.nQv?.IsScoreRewardHasRedDot()
    }
    GetSettleRewardedItems()
    {
        return this.ILS
    }
    ProtoInstBaseNotify(t)
    {
        ModelManager_1.ModelManager.DangoBrawlModel.InitBattleManager();
        this.InstBase = t;
        this.ShopServerData.Init(t.flu);
        this.FightersServerData.Init(t.Nz0);
        this.TLS.MyInfoList = [...t.lz0.cz0];
        this.OpponentBackPackServerData.MyInfoList = [...t.h_v];
        this.RLS.MyInfoList = [...t.lz0.dz0];
        t.SZ0 === Protocol_1.Aki.Protocol.Tnv.Proto_EventSelect && (this.EventSelectServerData.CurrentEventSelectInfo = t.mlu);
        this.BagpackData = new DangoBrawlBackpackData_1.DangoBrawlBackpackData;
        this.BagpackData.Init(this.Id; this.TLS);
        this.BenchData = new DangoBrawlBenchData_1.DangoBrawlBenchData;
        this.BenchData.Init(this.Id; this.RLS);
        this.BackpackViewData = new DangoBrawlBackpackViewData_1.DangoBrawlBackpackViewData, ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.OnBaseNotify(t)
    }
    ProtoInstPrepareNotify(t)
    {}
    ProtoInstEventSelectNotify(t)
    {}
    ProtoRoundSwitchNotify(t)
    {
        this.rEM.clear(), void 0 !== this.InstBase && (this.InstBase.sz0 = t.sz0; this.InstBase.nz0 = t.nz0; this.InstBase.Zg1 = t.Zg1; this.InstBase.az0 = t.az0; this.InstBase.hz0.length = 0; this.InstBase.hz0.push(...t.hz0));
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
            this.TLS.MyInfoList = [...a.cz0];
            this.RLS.MyInfoList = [...a.dz0];
            this.BagpackData = new DangoBrawlBackpackData_1.DangoBrawlBackpackData;
            this.BagpackData.Init(this.Id; this.TLS);
            var e, i, o;
            r = new Map;
            if (void 0 !== this.BenchData)
                for (const n of this.BenchData.GetItemList()) r.set(n.MyUid, [n.MyDropLguiPos, n.MyRotation]);
            this.BenchData = new DangoBrawlBenchData_1.DangoBrawlBenchData;
            this.BenchData.Init(this.Id; this.RLS);
            for ([e, [i, o]] of r) void 0 !== this.BenchData.GetItem(e) && this.BenchData.MoveItem(e, i, o)
        }
        void 0 !== t.flu && this.ShopServerData.UpdateShopInfo(t.flu), void 0 !== this.BackpackViewData && (this.BackpackViewData.PendingBenchDropLguiPos = void 0)
    }
    ProtoSettleNotify(t)
    {
        var a, e;
        i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== i && (i.FinalWin = t.nD1), void 0 !== this.InstBase && (this.InstBase.sz0 = t.sz0; this.InstBase.nz0 = t.nz0);
        this.ILS.clear();
        for ([a, e] of Object.entries(t.MOy)) this.ILS.set(Number(a), e)
    }
    OnDangoBrawlItemGiveCoinNotify(t)
    {
        void 0 !== this.InstBase && (this.InstBase.az0 = t.az0);
        for (const a of t.OUs) a.L4d <= 0 || this.rEM.set(a.L4d, (this.rEM.get(a.L4d) ?? 0) + a.SeS)
    }
    ConsumeRoundGiveCoinDelta(t)
    {
        var a = this.rEM.get(t) ?? 0;
        return a <= 0 ? 0 : (this.rEM.delete(t), a)
    }
    OnDangoBrawlLoseCountChange(t)
    {
        void 0 !== this.InstBase && (this.InstBase.nz0 = t.nz0)
    }
    OnDangoBrawlFighterAttrChange(t)
    {
        this.FightersServerData.GetFighter(t.uE1)?.SetFinalAttrs(t.Az0);
        this.ULS(t.uE1, t.Az0)
    }
    ULS(t, a)
    {
        t = this.FightersServerData.GetFighter(t);
        if (void 0 !== t)
        {
            var t = t.Camp === Protocol_1.Aki.Protocol.Rnv.Proto_Player;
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
}(exports.ActivityDangoBrawlData = ActivityDangoBrawlData).LLS = 0;
ActivityDangoBrawlData.bLS = 1;
//# sourceMappingURL=ActivityDangoBrawlData.js.map
