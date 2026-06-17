"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryActivityData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityData_1 = require("../../Activity/ActivityData");
HonamiStoryDefine_1 = require("../HonamiStoryDefine");
HonamiStoryAreaData_1 = require("./HonamiStoryAreaData");
HonamiStoryItemCollectionData_1 = require("./HonamiStoryItemCollectionData");
HonamiStoryLimitTaskData_1 = require("./HonamiStoryLimitTaskData");
HonamiStoryMascotData_1 = require("./HonamiStoryMascotData");
HonamiStoryPermanentTaskData_1 = require("./HonamiStoryPermanentTaskData");
HonamiStoryQuestData_1 = require("./HonamiStoryQuestData");
HonamiStoryScoreRewardData_1 = require("./HonamiStoryScoreRewardData");
class HonamiStoryActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.o5d = new Map;
        this.zOl = [];
        this.Xcm = new Map;
        this.n5d = new Map;
        this.s5d = [];
        this.LEu = new Map;
        this.wEu = new Map;
        this.CYd = new Map;
        this.CAm = new Map;
        this.pAm = [];
        this.u5d = new Map;
        this.CurTarget = 0;
        this.CurHonamiLv = 0;
        this.CurTowerLv = 0
    }
    OnInit(t)
    {

        t = t.I$d;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryActivityData初始化 无效activityInfo") : (ModelManager_1.ModelManager.HonamiStoryModel.InitActivityInfo(this.Id, t); this.uQd(); this.cQd(); this.cwm(); this.dQd(); this.pYd(); this.g5d(); this.InitSubQuestTaskDataList(t.C4d); this.UpdateHonamiStoryAreaDataList(t.w$d); this.UpdateHonamiStoryMascotDataList(t.R$d); this.UpdatePermanentTaskDataList(t.nbm); this.UpdateLimitTaskDataList(t.L$d); this.UpdateScoreRewardDataList(t.P$d); this.UpdateItemCollectionDataList(t.b$d); this.RefreshTowerData(t.i1m); this.NZm())
    }
    PhraseEx(t)
    {

        t = t.I$d;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryActivityDataPhrase 无效activityInfo") : (ModelManager_1.ModelManager.HonamiStoryModel.UpdateActivityInfo(this.Id, t); this.UpdateHonamiStoryAreaDataList(t.w$d); this.UpdateHonamiStoryMascotDataList(t.R$d); this.UpdatePermanentTaskDataList(t.nbm); this.UpdateLimitTaskDataList(t.L$d); this.UpdateScoreRewardDataList(t.P$d); this.UpdateItemCollectionDataList(t.b$d); this.UpdateSubQuestTaskDataList(t.C4d); this.RefreshTowerData(t.i1m), ModelManager_1.ModelManager.HonamiStoryModel.SetTotalRevenueInternal(t.sbm))
    }
    GetExDataFinishShowState()
    {

        for (const t of this.LEu.values())
            if (2 !== t.Status) return !1;
        for (const a of this.s5d)
            if (2 !== a.State) return !1;
        for (const r of this.GetHonamiStoryMascotAreaDataList())
            if (2 !== r.CollectMascotState) return !1;
        for (const o of this.u5d.values())
            if (2 !== o.State) return !1;
        return !0
    }
    GetExDataRedPointShowState()
    {

        return this.CheckAllFunctionRedDot()
    }
    CheckAllFunctionRedDot()
    {

        if (this.IsUnLock())
        {

            let t = this.IsLimitTaskHasRedDot() || this.IsPermanentTaskHasRedDot();
            if (t) return t;
            if (ModelManager_1.ModelManager.FunctionModel?.IsOpen(10116) && (t = this.CanMascotCollectGetReward() || this.CanAreaCollectGetReward())) return t;
            if (ModelManager_1.ModelManager.FunctionModel?.IsOpen(10123))
            {

                var a = 0 < (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStoryWeaponUnlockSet) ?? new Set).size;
                if (t = a) return t
            }
        }
        return !1
    }
    uQd()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryAreaConfigList(this.Id))
        {

            var t = new HonamiStoryAreaData_1.HonamiStoryAreaData(a.Id);
            this.o5d.set(a.Id, t);
            this.zOl.push(t)
        }
    }
    UpdateHonamiStoryAreaDataList(t)
    {

        for (const a of t) this.UpdateHonamiStoryAreaData(a)
    }
    UpdateHonamiStoryAreaData(t)
    {

        var a = this.GetHonamiStoryAreaData(t.$$d);
        void 0 !== a && a.UpdateData(t)
    }
    GetHonamiStoryAreaData(t)
    {

        var a = this.o5d.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryAreaData 无效Id", ["Id", t])
    }
    GetHonamiStoryAreaDataList()
    {

        return 0 === this.zOl.length && Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryAreaDataList为空");
        this.zOl
    }
    GetHonamiStoryMascotAreaDataList()
    {

        var t = [];
        for (const a of this.zOl) a.Id !== HonamiStoryDefine_1.HONAMI_DUNGEON_DEFAULT_AREA_ID && 0 !== this.GetHonamiStoryMascotDataListByAreaId(a.Id).length && t.push(a);
        return t
    }
    GetCurrentProgressAreaDataId()
    {

        var t = this.GetHonamiStoryAreaDataList();
        if (t.length <= 0) return 1;
        for (const a of t)
            if (2 !== a.GetAreaState) return a.Id;
        return t[t.length - 1].Id
    }
    IsAllAreaPass()
    {

        var t = this.GetHonamiStoryAreaDataList();
        a = t.length;
        let r = 0;
        for (const o of t)
        {

            if (2 !== o.GetAreaState) break;
            r += 1
        }
        return 0 < a && r === a
    }
    CanAreaCollectGetReward()
    {

        for (const t of this.zOl)
            if (t.IsAreaUnlock && t.IsSecretFinished) return !0;
        return !1
    }
    RefreshTowerData(t)
    {

        for (const a of t) this.Xcm.set(a.G4d, a.J0c)
    }
    GetMaxFloorByDangerLv(t)
    {

        return this.Xcm.get(t) ?? 0
    }
    cQd()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryMascotConfigList(this.Id))
        {

            var t = new HonamiStoryMascotData_1.HonamiStoryMascotData(a.Id);
            this.n5d.set(a.Id, t);
            this.s5d.push(t)
        }
    }
    UpdateHonamiStoryMascotDataList(t)
    {

        for (const a of t) this.UpdateHonamiStoryMascotData(a)
    }
    UpdateHonamiStoryMascotData(t)
    {

        var a = this.GetHonamiStoryMascotData(t.H$d);
        void 0 !== a && a.UpdateState(t.H6n)
    }
    GetHonamiStoryMascotData(t)
    {

        var a = this.n5d.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryMascotData 无效Id", ["Id", t])
    }
    GetHonamiStoryMascotDataListByAreaId(t)
    {

        var a = [];
        for (const r of this.s5d) r.AreaId === t && a.push(r);
        return a
    }
    CanMascotCollectGetReward()
    {

        for (const t of this.s5d)
            if (1 === t.State) return !0;
        return !1
    }
    CheckMascotCollectFinished()
    {

        for (const t of this.s5d)
            if (0 === t.State) return !1;
        return !0
    }
    cwm()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryPermanentTaskConfigList(this.Id))
        {

            var t = new HonamiStoryPermanentTaskData_1.HonamiStoryPermanentTaskData(a.Id);
            this.LEu.set(a.Id, t)
        }
    }
    UpdatePermanentTaskDataList(t)
    {

        for (const a of t) this.UpdatePermanentTaskData(a)
    }
    UpdatePermanentTaskData(t)
    {

        var a = this.GetPermanentTaskData(t.s5n);
        void 0 !== a && a.UpdateData(t)
    }
    GetPermanentTaskData(t)
    {

        var a = this.LEu.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryPermanentTaskData 无效Id", ["Id", t])
    }
    GetPermanentTaskDataList()
    {

        const r = [];
        return this.LEu.forEach((t, a) =>
        {

            r.push(t)
        }), r.sort((t, a) => t.Status !== a.Status ? t.Status - a.Status : t.Id - a.Id), r
    }
    GetPermanentTaskIdsByState(r)
    {

        const o = [];
        return this.LEu.forEach((t, a) =>
        {

            t.Status === r && o.push(a)
        }), o
    }
    GetPermanentTaskTotalNum()
    {

        return this.LEu.size
    }
    IsPermanentTaskHasRedDot()
    {

        for (const t of this.LEu.values())
            if (0 === t.Status) return !0;
        return !1
    }
    dQd()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryLimitTaskConfigList(this.Id))
        {

            var t = new HonamiStoryLimitTaskData_1.HonamiStoryLimitTaskData(a.Id);
            this.wEu.set(a.Id, t)
        }
    }
    UpdateLimitTaskDataList(t)
    {

        for (const a of t) this.UpdateLimitTaskData(a)
    }
    UpdateLimitTaskData(t)
    {

        var a = this.GetLimitTaskData(t.s5n);
        void 0 !== a && a.UpdateData(t)
    }
    GetLimitTaskData(t)
    {

        var a = this.wEu.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryLimitTaskData 无效Id", ["Id", t])
    }
    GetLimitTaskDataList()
    {

        const r = [];
        return this.wEu.forEach((t, a) =>
        {

            r.push(t)
        }), r.sort((t, a) => t.Status !== a.Status ? t.Status - a.Status : t.Id - a.Id), r
    }
    GetFinishedLimitTaskIds()
    {

        const r = [];
        return this.wEu.forEach((t, a) =>
        {

            0 === t.Status && r.push(a)
        }), r
    }
    IsLimitTaskHasRedDot()
    {

        for (const t of this.wEu.values())
            if (0 === t.Status) return !0;
        for (const a of this.CYd.values())
            if (1 === a.State) return !0;
        return !1
    }
    pYd()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryScoreRewardConfigList(this.Id))
        {

            var t = new HonamiStoryScoreRewardData_1.HonamiStoryScoreRewardData(a.Id);
            this.CYd.set(a.Id, t)
        }
    }
    UpdateScoreRewardDataList(t)
    {

        for (const a of t) this.UpdateScoreRewardData(a)
    }
    UpdateScoreRewardData(t)
    {

        var a = this.CYd.get(t.q4d);
        a && a.UpdateState(t.H6n)
    }
    GetScoreRewardData(t)
    {

        return this.CYd.get(t)
    }
    GetScoreRewardDataList()
    {

        const r = [];
        return this.CYd.forEach((t, a) =>
        {

            r.push(t)
        }), r
    }
    GetFinishedScoreRewardIds()
    {

        const r = [];
        return this.CYd.forEach((t, a) =>
        {

            1 === t.State && r.push(a)
        }), r
    }
    GetCurrentScore()
    {

        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.Lo.ScoreItemId)
    }
    GetMaxScore()
    {

        let t = 0;
        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryScoreRewardConfigList(this.Id)) t < a.Score && (t = a.Score);
        return t
    }
    InitSubQuestTaskDataList(t)
    {

        this.CAm.clear();
        this.pAm.length = 0;
        for (const r of t)
        {

            var a = new HonamiStoryQuestData_1.HonamiStorySubQuestData(r.s5n);
            this.CAm.set(r.s5n, a);
            this.pAm.push(a), a.UpdateData(r)
        }
    }
    UpdateSubQuestTaskDataList(t)
    {

        for (const a of t) this.UpdateSubQuestTaskData(a)
    }
    UpdateSubQuestTaskData(t)
    {

        var a = this.GetSubQuestTaskData(t.s5n);
        void 0 !== a && a.UpdateData(t)
    }
    GetSubQuestTaskData(t)
    {

        var a = this.CAm.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryAreaTaskData 无效Id", ["Id", t])
    }
    GetSubQuestTaskDataList()
    {

        return this.pAm
    }
    g5d()
    {

        for (const a of ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItemCollectionConfigList(this.Id))
        {

            var t = new HonamiStoryItemCollectionData_1.HonamiStoryItemCollectionData(a);
            this.u5d.set(a.ItemId, t)
        }
    }
    UpdateItemCollectionDataList(t)
    {

        for (const r of t)
        {

            var a = this.GetItemCollectionData(r.A$d);
            void 0 !== a && a.UpdateData(r)
        }
    }
    GetItemCollectionData(t)
    {

        var a = this.u5d.get(t);
        if (void 0 !== a) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryItemCollectionData 无效Id", ["Id", t])
    }
    GetItemCollectionDataList()
    {

        return Array.from(this.u5d.values())
    }
    IsItemCollectionHasRedDot()
    {

        for (const t of this.u5d.values())
            if (1 === t.State) return !0;
        return !1
    }
    NZm()
    {

        this.CurHonamiLv = this.Lo?.OriAreaDangerLevel ?? 0;
        this.CurTowerLv = this.Lo?.OriTopTowerDangerLevel ?? 0
    }
    IsLevelSelectHasViewRedDot()
    {

        var t;
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10121) ? LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockTogRedDot) ?? !1 : !!((t = this.GetCurrentProgressAreaDataId()) <= this.GetHonamiStoryAreaDataList().length && this.GetHonamiStoryAreaData(t).IsAreaCanEnter)
    }
    get Lo()
    {

        return ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(this.Id)
    }
    get HelpId()
    {

        return this.Lo.HelpId
    }
    get MarkId()
    {

        return this.Lo.MarkId
    }
    get ShopId()
    {

        return this.Lo.ShopId
    }
    get GetActHelpId()
    {

        return this.Lo.HelpId
    }
    get ActivityQuestId()
    {

        return this.Lo.MainQuestId
    }
    get AreaInstId()
    {

        return this.Lo.AreaInstId
    }
    get OutCoinItemId()
    {

        return this.Lo.OutCoinItemId
    }
    get TowerName()
    {

        return this.Lo.TowerName
    }
}
exports.HonamiStoryActivityData = HonamiStoryActivityData;
//# sourceMappingURL=HonamiStoryActivityData.js.map
