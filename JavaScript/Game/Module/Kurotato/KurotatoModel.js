"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
KurotatoBattleData_1 = require("./Data/KurotatoBattleData");
class KurotatoModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.RcC = -1;
        this.Lxv = -1;
        this.zh0 = !1;
        this.yxd = 0;
        this.gUp = 0;
        this.j0v = !1;
        this.BattleData = KurotatoBattleData_1.KurotatoBattleData.Create();
        this.bcC = 0;
        this.LcC = !1;
        this.wcC = [];
        this.J10 = 0;
        this.Z10 = 0;
        this.PcC = 0;
        this.AcC = 0;
        this.DcC = 0;
        this.UcC = 0;
        this.TAu = [];
        this.xcC = new Map;
        this.BcC = [];
        this.nD0 = new Map;
        this.Ixv = new Map;
        this.kcC = 0;
        this.dFe = 10001;
        this.AUv = Protocol_1.Aki.Protocol.Hz0.Proto_KurotatoNextWaveTypeDefault;
        this.Txv = 0;
        this.HideShopNotBuyConfirmBox = !1;
        this.HideSellWeaponConfirmBox = !1;
        this.S$p = void 0;
        this.JJp = Protocol_1.Aki.Protocol.tXp.Proto_Undefine;
        this.ZJp = !1;
        this.eZp = [];
        this.Agv = !1;
        this.Ugv = 0;
        this.Dgv = 0
    }
    OnClear()
    {
        return this.ClearInGameData(), !0
    }
    ClearInGameData()
    {
        this.RcC = -1;
        this.Lxv = -1;
        this.zh0 = !1;
        this.yxd = 0;
        this.gUp = 0;
        this.nD0.clear();
        this.Ixv.clear();
        this.BattleData.Clear();
        this.bcC = 0;
        this.LcC = !1;
        this.wcC = [];
        this.J10 = 0;
        this.Z10 = 0;
        this.PcC = 0;
        this.AcC = 0;
        this.DcC = 0;
        this.UcC = 0;
        this.TAu = [];
        this.xcC.clear();
        this.BcC = [];
        this.kcC = 0;
        this.dFe = 10001;
        this.AUv = Protocol_1.Aki.Protocol.Hz0.Proto_KurotatoNextWaveTypeDefault;
        this.Txv = 0;
        this.S$p = void 0
    }
    SetStepData(t)
    {
        this.zh0 = t.g9n;
        let e = this.RcC;
        switch (t._wd && (e = 0), t.fJg && (e = 1), t.gJg && (e = 2), t.CJg && (e = 3), t.pJg && (e = 4), t.xAd && (e = 5), (e = t.UAd ? 6 : e) !== this.RcC && (this.Lxv = this.RcC; this.RcC = e); this.RcC)
        {
            case 0:
                this.bcC = t._wd.SJg;
                this.gUp = this.BattleData.GetRoleLevel();
                this.ClearUpgradeRewardData();
                this.ClearChestRewardData();
                this.ClearShopData();
                break;
            case 1:
                break;
            case 2:
                this.LcC = t.gJg.TJg, t.g9n && this.ClearShopData()
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnStepChanged; this.RcC)
    }
    GetStep()
    {
        return this.RcC
    }
    GetPrevStep()
    {
        return this.Lxv
    }
    GetIsStepStart()
    {
        return this.zh0
    }
    GetBattleMusicStarted()
    {
        return this.j0v
    }
    SetBattleMusicStarted(t)
    {
        this.j0v = t
    }
    SetCurLevelId(t)
    {
        this.yxd = t
    }
    GetCurLevelId()
    {
        return this.yxd
    }
    SetCurWaveStartLevel(t)
    {
        this.gUp = t
    }
    GetCurWaveStartLevel()
    {
        return this.gUp
    }
    GetIsEndlessWave()
    {
        return 2 === this.BattleData.GetBatchType()
    }
    GetIsSpecialWave()
    {
        return 1 === this.BattleData.GetBatchType()
    }
    GetIsCurWaveElite()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveByLevelId(this.yxd) ?? [];
        const e = this.BattleData.GetBatch();
        return t.find(t => t.Wave === e)?.IsPowerWave ?? !1
    }
    GetIsCurWaveBoss()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        e = t.GetWaveByLevelId(this.yxd) ?? [];
        const s = this.BattleData.GetBatch();
        e = e.find(t => t.Wave === s);
        return !!e && t.WaveHasRiskType(e, 3)
    }
    SetNextWaveType(t, e)
    {
        this.AUv = t;
        this.Txv = e
    }
    GetNextWaveNum()
    {
        return this.Txv
    }
    GetIsNextWaveSpecial()
    {
        return this.AUv === Protocol_1.Aki.Protocol.Hz0.Proto_KurotatoNextWaveTypeSpecial
    }
    get CurWaveNum()
    {
        return this.BattleData.GetBatch()
    }
    GetWaveDuration()
    {
        return this.bcC
    }
    GetHasEndlessModeSelection()
    {
        return this.LcC
    }
    GetRefreshCost()
    {
        return this.kcC
    }
    GetRoleId()
    {
        return this.dFe
    }
    GetUpgradeRewardData()
    {
        return this.wcC
    }
    GetUpgradeRewardIndex()
    {
        return this.J10
    }
    GetUpgradeRewardCount()
    {
        return this.Z10
    }
    GetChestItemId()
    {
        return this.PcC
    }
    GetChestSoldPrice()
    {
        return this.AcC
    }
    GetChestRewardIndex()
    {
        return this.DcC
    }
    GetChestRewardCount()
    {
        return this.UcC
    }
    GetShopData()
    {
        return this.TAu
    }
    IsRecommendWeapon(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig;
        s = e.GetCharacterById(this.GetRoleId());
        if (!s || (s.ExcludedRecommendWeaponIds ?? []).includes(t)) return !1;
        t = e.GetWeaponConfigByWeaponId(t);
        const r = (t ? e.GetWeaponGroupById(t.GroupId) : void 0)?.Tags ?? [];
        return (s.RecommendedTags ?? []).some(t => r.includes(t))
    }
    IsRecommendItem(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig;
        s = e.GetCharacterById(this.GetRoleId());
        if (!s || (s.ExcludedRecommendItemIds ?? []).includes(t)) return !1;
        const r = e.GetItemConfigByItemId(t)?.Tags ?? [];
        return (s.RecommendedTags ?? []).some(t => r.includes(t))
    }
    ClearShopData()
    {
        this.TAu = [];
        this.kcC = 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnShopDataChanged)
    }
    ClearUpgradeRewardData()
    {
        this.wcC = [];
        this.J10 = 0;
        this.Z10 = 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged)
    }
    ClearChestRewardData()
    {
        this.PcC = 0;
        this.AcC = 0;
        this.DcC = 0;
        this.UcC = 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged)
    }
    GetHoldItemData()
    {
        return [...this.xcC.keys()].map(t => (
        {
            ItemId: t,
            Count: this.xcC.get(t)
        })).filter(t => 0 < t.Count)
    }
    GetHoldItemCount(t)
    {
        return this.xcC.get(t) ?? 0
    }
    GetHoldWeaponData()
    {
        return this.BcC
    }
    CanComposeWeapon(t)
    {
        const e = ConfigManager_1.ConfigManager.KurotatoConfig;
        s = e.GetWeaponConfigByWeaponId(t);
        return !(!s || (t = e.GetMaxQualityByGroupId(s.GroupId), s.Quality >= t)) && this.BcC.some(t =>
        {
            t = e.GetWeaponConfigByWeaponId(t.WeaponId);
            return t && t.GroupId === s.GroupId && t.Quality === s.Quality
        })
    }
    GetComposeHighlight()
    {
        var t = new Set;
        e = new Set;
        s = new Set;
        r = {
            UpgradeSelectionIds: t,
            ArrowIncIds: e,
            BagPairArrowIncIds: s
        };
        i = ConfigManager_1.ConfigManager.KurotatoConfig;
        a = this.GetShopData();
        n = a.some(t => void 0 !== t.wJg && !t.LJg && this.IsRecommendWeapon(t.wJg.zys));
        if (this.IsWeaponBagFull() && n)
        {
            var h;
            o = new Map;
            for (const d of this.GetHoldWeaponData())
            {
                var u = i.GetWeaponConfigByWeaponId(d.WeaponId);
                if (u && !(u.Quality >= i.GetMaxQualityByGroupId(u.GroupId)))
                {
                    var l = u.GroupId + "_" + u.Quality;
                    let t = o.get(l);
                    t || (t = {
                        Quality: u.Quality,
                        BagIncIds: [],
                        RecommendSelectionIds: []
                    }, o.set(l, t)), t.BagIncIds.push(d.IncId)
                }
            }
            for (const v of a) void 0 === v.wJg || v.LJg || (h = v.wJg.zys; this.IsRecommendWeapon(h) && (h = i.GetWeaponConfigByWeaponId(h)) && o.get(h.GroupId + "_" + h.Quality)?.RecommendSelectionIds.push(v.IJg));
            n = [...o.values()];
            a = n.filter(t => 0 < t.RecommendSelectionIds.length).sort((t, e) => t.Quality - e.Quality);
            n = n.filter(t => 0 === t.RecommendSelectionIds.length && 2 <= t.BagIncIds.length).sort((t, e) => t.Quality - e.Quality);
            for (const S of a)
            {
                if (2 <= e.size) break;
                e.add(S.BagIncIds[0]);
                for (const c of S.RecommendSelectionIds) t.add(c)
            }
            if (!(0 < e.size))
                for (const C of n) 2 - e.size < 2 || (e.add(C.BagIncIds[0]), e.add(C.BagIncIds[1]), s.add(C.BagIncIds[0]), s.add(C.BagIncIds[1]))
        }
        return r
    }
    IsWeaponBagFull()
    {
        var t = this.GetActivityConfig()?.WeaponCount ?? this.BcC.length;
        return this.BcC.length >= t
    }
    GetWeaponDataByIncId(e)
    {
        return this.BcC.find(t => t.IncId === e)
    }
    GetWeaponBuildLevelByBuildId(s)
    {
        const r = ConfigManager_1.ConfigManager.KurotatoConfig;
        return this.BcC.reduce((t, e) =>
        {
            e = r.GetWeaponConfigByWeaponId(e.WeaponId).GroupId;
            return r.GetWeaponGroupById(e).WeaponBuildIds.includes(s) ? t + 1 : t
        }, 0)
    }
    SetRoleId(t)
    {
        this.dFe = t
    }
    SetSystemPropertyValues(t, e)
    {
        this.nD0.clear();
        this.UpdateSystemPropertyValues(t, e)
    }
    UpdateSystemPropertyValues(t, e)
    {
        for (var [s, r] of Object.entries(t)) this.nD0.set(Number(s), r);
        this.Ixv.clear();
        for (var [i, a] of Object.entries(e)) this.Ixv.set(Number(i), a)
    }
    GetSystemPropertyValue(t)
    {
        return this.nD0.get(t) ?? 0
    }
    IsSystemPropertyLocked(t)
    {
        return this.Ixv.has(t)
    }
    GetSystemPropertyLockedValue(t)
    {
        return this.Ixv.get(t) ?? 0
    }
    GetPropertyValue(t)
    {
        return ConfigManager_1.ConfigManager.KurotatoConfig.IsServerCtrlProperty(t) ? this.GetSystemPropertyValue(t) : this.BattleData.GetPlayerPropertyValue(t)
    }
    IsPropertyLocked(t)
    {
        return ConfigManager_1.ConfigManager.KurotatoConfig.IsServerCtrlProperty(t) ? this.IsSystemPropertyLocked(t) : this.BattleData.IsPlayerPropertyLocked(t)
    }
    GetPropertyLockedValue(t)
    {
        return ConfigManager_1.ConfigManager.KurotatoConfig.IsServerCtrlProperty(t) ? this.GetSystemPropertyLockedValue(t) : this.BattleData.GetPlayerPropertyLockedValue(t)
    }
    SetUpgradeRewardData(t)
    {
        this.wcC = t.MJg;
        this.kcC = t.fm1;
        this.J10 = t.I9n;
        this.Z10 = t.EJg, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged)
    }
    SetChestRewardData(t, e, s, r)
    {
        this.PcC = t;
        this.AcC = e;
        this.DcC = s;
        this.UcC = r, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged)
    }
    SetShopData(t)
    {
        this.TAu = t.RJg;
        this.kcC = t.fm1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnShopDataChanged)
    }
    UpdateItem(t, e)
    {
        0 === t.Count ? this.xcC.delete(t.ItemId) : this.xcC.set(t.ItemId, t.Count), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnItemUpdate, t.ItemId, e)
    }
    UpdateItemPanel(t)
    {
        this.xcC.clear();
        for (const e of t?.RJg ?? []) 0 < e.m9n && this.xcC.set(e.L8n, e.m9n);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnItemUpdate, 0, !0)
    }
    UpdateWeapon(t)
    {
        this.BcC = (t?.xJg ?? []).map(t => (
        {
            WeaponId: t.zys,
            IncId: t.w5n,
            SellPrice: t.Lpp,
            PreWaveDealtDamage: t.Rpp
        })), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWeaponUpdate)
    }
    SetSettlementData(t)
    {
        var t = t.ZQp;
        e = t.vJg?.RJg?.map(t => (
        {
            ItemId: t.L8n,
            Count: t.m9n
        })) ?? [];
        s = t.yJg?.xJg?.map(t => (
        {
            WeaponId: t.zys,
            IncId: t.w5n,
            SellPrice: t.Lpp,
            PreWaveDealtDamage: t.Rpp
        })) ?? [];
        r = new Map;
        if (t.oNp)
            for (var [i, a] of Object.entries(t.oNp)) r.set(Number(i), a);
        this.S$p = {
            IsPass: t.JX_,
            CompletionTime: t.pgp,
            ItemPanelData: e,
            WeaponPanelData: s,
            PassWaveCount: t.ygp,
            CumulativeKills: t.Sgp,
            PropertyMap: r,
            UnlockWeapons: t.yEp,
            UnlockItems: t.SEp,
            UnlockRoles: t.dr0
        }
    }
    GetSettlementData()
    {
        return this.S$p
    }
    ClearSettlementData()
    {
        this.S$p = void 0
    }
    MarkNeedShowSaveTip()
    {
        this.Agv = !0
    }
    ConsumeNeedShowSaveTip()
    {
        return !!this.Agv && !(this.Agv = !1)
    }
    SetRoleSaveState(t)
    {
        this.JJp = t
    }
    GetRoleSaveState()
    {
        return this.JJp
    }
    SetRoleSaveIsPopView(t)
    {
        this.ZJp = t
    }
    GetRoleSaveIsPopView()
    {
        return this.ZJp
    }
    SetRoleSaveInstInfos(t)
    {
        this.eZp = t
    }
    GetRoleSaveInstInfos()
    {
        return this.eZp
    }
    SetReChallengeCount(t, e)
    {
        this.Ugv = t;
        this.Dgv = e
    }
    GetMaxReChallengeCount()
    {
        return this.Ugv
    }
    GetUsedReChallengeCount()
    {
        return this.Dgv
    }
    GetRemainReChallengeCount()
    {
        return Math.max(0; this.Ugv - this.Dgv)
    }
    IsReChallengeCountUnlimited()
    {
        return -1 === this.Ugv
    }
    GetRoleDataByKurotatoRoleId(t)
    {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t).TrialRole;
        return (ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData()?.GetKurotatoRoleData(t))?.IsUnLock ? ModelManager_1.ModelManager.RoleModel.GetRoleDataByTrialRoleId(e) : ModelManager_1.ModelManager.RoleModel.GetRoleRobotData(e)
    }
    GetActivityId()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData()?.Id ?? 0
    }
    IsActivityOn()
    {
        return 0 !== this.GetActivityId()
    }
    GetRogueCurrencyItemId()
    {
        return this.GetActivityConfig()?.CurrencyItemId ?? 0
    }
    GetActivityConfig()
    {
        if (this.IsActivityOn()) return ConfigManager_1.ConfigManager.KurotatoConfig.GetActivityConfig(this.GetActivityId())
    }
}
exports.KurotatoModel = KurotatoModel;
//# sourceMappingURL=KurotatoModel.js.map
