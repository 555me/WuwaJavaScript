"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivitySpringManorTaskData = exports.SpringManorData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../ActivityCommonDefine");
ActivityData_1 = require("../../ActivityData");
SpringManorGameHandleDefine_1 = require("./GameHandle/Base/SpringManorGameHandleDefine");
SpringManorDefine_1 = require("./SpringManorDefine");
class SpringManorData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.tkg = new Map;
        this.D0g = new Set;
        this.rwg = 0;
        this.U0g = new Map;
        this.owg = 0;
        this.nwg = 0;
        this.V5f = new Set;
        this.$5f = new Set;
        this.iTg = new Map;
        this.LAg = new Map;
        this.byg = new Map;
        this.Ryg = []
    }
    PhraseEx(e)
    {

        ModelManager_1.ModelManager.SpringManorModel?.SetActivityId(this.Id);
        var t;
        e = e.tsf;
        e && (this.swg(e); this.ParseSkipEntryList(e.TBg); this.k0g(e.Cfg); this.q0g(e.nAu); this.O0g(e.pfg); this.ParseGuessJokerGameData(e.gfg); this.wAg(e.Klg); t = ConfigManager_1.ConfigManager.SpringManorConfig.GetMapIdByActivityId(this.Id), ControllerHolder_1.ControllerHolder.FurnitureController.UpdateData(this.Id, t, e.Ijf, e.osf); this.ParseBrochureInfos(e.iug))
    }
    ParseSkipEntryList(e)
    {

        this.tkg.clear(), e.forEach(e =>
        {

            this.tkg.set(e.s5n, e)
        })
    }
    OnSkipEntryUpdateNotify(e)
    {

        this.tkg.set(e.s5n, e)
    }
    IsSkipEntryUnLock(e)
    {

        return this.tkg.get(e)?.MT_ ?? !0
    }
    IsSkipEntryFinish(e)
    {

        return this.tkg.get(e)?.a3_ ?? !1
    }
    O0g(e)
    {

        e.forEach(e =>
        {

            this.D0g.add(e)
        })
    }
    OnScoreRewardClaimed(e)
    {

        e.forEach(e =>
        {

            this.D0g.add(e)
        })
    }
    GetCurrentMilestone()
    {

        var e;
        return 0 === this.rwg && (e = ModelManager_1.ModelManager.SpringManorModel.GetActivityConfig(); this.rwg = e.ScoreItemId ?? 0), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.rwg)
    }
    IsScoreRewardReceived(e)
    {

        return this.D0g.has(e)
    }
    IsScoreRewardCanReceived(e)
    {

        return !this.IsScoreRewardReceived(e) && (e = ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigById(e); this.GetCurrentMilestone() >= e.Score)
    }
    GetCanClaimedScoreRewardList()
    {

        var e = [];
        for (const t of ConfigManager_1.ConfigManager.SpringManorConfig.GetScoreRewardConfigListByActivityId(this.Id)) this.IsScoreRewardCanReceived(t.Id) && e.push(t.Id);
        return e
    }
    HasAnyScoreRewardCanClaim()
    {

        return 0 < this.GetCanClaimedScoreRewardList().length
    }
    q0g(e)
    {

        this.U0g.clear(), e.forEach(e =>
        {

            var t = new ActivitySpringManorTaskData;
            t.Refresh(e);
            this.U0g.set(t.Id, t)
        })
    }
    OnTaskUpdateNotify(e)
    {

        var t = this.GetRewardTaskData(e.s5n);
        t ? t.Refresh(e) : ((t = new ActivitySpringManorTaskData).Refresh(e); this.U0g.set(t.Id, t))
    }
    OnRewardTaskClaimed(e)
    {

        for (const r of e)
        {

            var t = this.GetRewardTaskData(r);
            t && (t.Status = 2)
        }
    }
    GetRewardTaskData(e)
    {

        return this.U0g.get(e)
    }
    IsTaskCanClaim(e)
    {

        e = this.U0g.get(e);
        return !!e && 0 === e.Status
    }
    GetTabCanClaimableTaskId(e)
    {

        var t = [];
        for (const r of this.GetRewardTaskListByTabId(e)) this.IsTaskCanClaim(r) && t.push(r);
        return t
    }
    IsTabHasAnyClaimable(e)
    {

        for (const t of this.GetRewardTaskListByTabId(e))
            if (this.IsTaskCanClaim(t)) return !0;
        return !1
    }
    HasAnyClaimable()
    {

        for (const e of ModelManager_1.ModelManager.SpringManorModel.GetRewardTaskTabList())
            if (this.IsTabHasAnyClaimable(e)) return !0;
        return !1
    }
    GetRewardTaskListByTabId(r)
    {

        const a = [];
        return this.U0g.forEach(e =>
        {

            var t = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTaskConfigById(e.Id);
            t && t.TabId === r && a.push(e.Id)
        }), a
    }
    GetTotalRewardTaskProgress()
    {

        let t = 0;
        return ModelManager_1.ModelManager.SpringManorModel.GetRewardTaskTabList().forEach(e =>
        {

            e = this.GetRewardTaskListByTabId(e);
            t += e.length
        }), t
    }
    GetCurrentRewardTaskProgress()
    {

        let t = 0;
        return ModelManager_1.ModelManager.SpringManorModel.GetRewardTaskTabList().forEach(e =>
        {

            this.GetRewardTaskListByTabId(e).forEach(e =>
            {

                e = this.GetRewardTaskData(e);
                e && 2 === e.Status && t++
            })
        }), t
    }
    GetAtmosphere()
    {

        return this.owg
    }
    GetAtmosphereLevel()
    {

        return this.nwg
    }
    OnAtmosphereUpdateNotify(e, t)
    {

        this.owg = e, t > this.nwg && (this.nwg = t)
    }
    swg(e)
    {

        e.vfg.forEach(e =>
        {

            this.V5f.add(e)
        });
        this.nwg = e.JIg;
        this.owg = e.nsf
    }
    OnAtmosphereLevelRewardUpdateNotify(e)
    {

        e.forEach(e =>
        {

            this.V5f.add(e)
        })
    }
    IsLevelRewardClaimed(e)
    {

        return this.V5f.has(e)
    }
    IsLevelCanReceive(e)
    {

        var t;
        return !this.IsLevelRewardClaimed(e) && !(!(t = ModelManager_1.ModelManager.SpringManorModel.GetLevelConfig(e)?.DropId) || 0 === t) && e <= this.GetAtmosphereLevel()
    }
    HasAnyLevelCanReceive()
    {

        var t = ModelManager_1.ModelManager.SpringManorModel.GetMaxLevel();
        for (let e = 1; e <= t; e++)
            if (this.IsLevelCanReceive(e)) return !0;
        return !1
    }
    k0g(e)
    {

        this.$5f.clear(), e.forEach(e =>
        {

            this.$5f.add(e)
        })
    }
    OnFunctionUpdateNotify(e)
    {

        this.$5f.add(e)
    }
    IsFunctionUnlocked(e)
    {

        return 0 === e ? this.HasAnyGameUnlocked() : this.$5f.has(e)
    }
    HasAnyGameUnlocked()
    {

        for (const e of SpringManorDefine_1.gameTypeList)
            if (this.IsFunctionUnlocked(e)) return !0;
        return !1
    }
    ParseGuessJokerGameData(e)
    {

        this.iTg.clear(), e.forEach(e =>
        {

            var t = {

                LevelId: e.gG_,
                Unlock: e.MT_,
                FirstPass: e.nA_,
                RewardGet: e.B4g,
                PlayerWin: e.J9g
            };
            this.iTg.set(e.gG_, t)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuessJokerRedDotNotify)
    }
    UpdateGuessJokerGameData(e)
    {

        let a = !1;
        i = !1;
        e.forEach(e =>
        {

            var t;
            r = this.iTg.get(e.gG_);
            r ? (!r.Unlock && e.MT_ && (a = !0), r.FirstPass || !e.nA_ || e.B4g || (i = !0, (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GuessJokerFirstFinishAnim) ?? new Set).add(e.gG_), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GuessJokerFirstFinishAnim, t)); r.Unlock = e.MT_; r.RewardGet = e.B4g; r.FirstPass = e.nA_; r.PlayerWin = e.J9g) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, `UpdateGuessJokerGameData.${

e.gG_
}失败，因为：数据不存在`)
        }), (a || i) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuessJokerRedDotNotify)
    }
    GetGuessJokerGameData(e)
    {

        var t = this.iTg.get(e);
        if (t) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, `GetGuessJokerGameData.${

e
}失败，因为：数据不存在`)
    }
    GetGuessJokerCurrentProgress()
    {

        let t = 0;
        return this.iTg.forEach(e =>
        {

            e.RewardGet && t++
        }), t
    }
    GetGuessJokerTotalProgress()
    {

        return this.iTg.size
    }
    UpdateLevelGetReward(e)
    {

        e = this.GetGuessJokerGameData(e);
        e && (e.RewardGet = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuessJokerRedDotNotify))
    }
    wAg(e)
    {

        e?.Xlg.forEach(e =>
        {

            var t = {

                RoleId: e.Q6n,
                FirstPass: e.Ylg,
                MaxLike: e.zlg,
                RewardGet: e.B4g
            };
            this.LAg.set(e.Q6n, t)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDrinksUnlockClickedNotify)
    }
    GetDrinksCurrentProgress()
    {

        let t = 0;
        return this.LAg.forEach(e =>
        {

            e.RewardGet && t++
        }), t
    }
    GetDrinksTotalProgress()
    {

        return ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite().length
    }
    GetDrinksProgressMap()
    {

        return this.LAg
    }
    ParseBrochureInfos(e)
    {

        if (this.InitTargetTypeBookItemData(0); this.InitTargetTypeBookItemData(1); this.InitTargetTypeBookItemData(2), e)
        {

            for (const r of e)
            {

                var t = r.oug;
                this.Ryg?.push(t);
                for (const a of r.nug) this.byg.set(a.sug, a)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate)
        }
    }
    InitTargetTypeBookItemData(e)
    {

        e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(this.Id, e);
        if (e)
            for (const r of e.BookItemIds)
            {

                var t = {

                    sug: r,
                    aug: Protocol_1.Aki.Protocol.aug.Proto_BookItemLock
                };
                this.byg.set(r, t)
            }
    }
    AddUnlockBrochureId(e)
    {

        this.Ryg && this.Ryg?.push(e)
    }
    SetBookItemDataById(e, t)
    {

        t && this.byg.set(e, t)
    }
    GetBookItemDataById(e)
    {

        if (this.byg.has(e)) return this.byg.get(e)
    }
    SetTargetBookItemState(e, t)
    {

        e = this.GetBookItemDataById(e);
        e && (e.aug = t)
    }
    GetBookItemStateById(e)
    {

        e = this.GetBookItemDataById(e);
        return e ? this.SwitchBookItemState(e.aug) : -1
    }
    SwitchBookItemState(e)
    {

        switch (e)
        {

            case Protocol_1.Aki.Protocol.aug.Proto_BookItemLock:
                return 0;
            case Protocol_1.Aki.Protocol.aug.Proto_BookItemUnlock:
                return 1;
            case Protocol_1.Aki.Protocol.aug.Proto_BookItemRewarded:
                return 2
        }
        return -1
    }
    GetNextLockBookItemId(t)
    {

        var r = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(this.Id, 2);
        if (!r) return 0;
        let a = 0;
        for (let e = r.BookItemIds.length - 1; 0 <= e; e--)
        {

            var i = r.BookItemIds[e];
            if (i === t && 0 < a) break;
            0 === this.GetBookItemStateById(i) && (a = i)
        }
        return a
    }
    ReadFirstOpenRedDot()
    {

        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 0, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    HasActivityRedDot()
    {

        return !ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 0, 0, 0, 0) || !!(this.HasRewardRedDot() || this.HasAtmosphereRedDot() || this.HasAnySubQuestRedDot() || ModelManager_1.ModelManager.DrinksModel.CheckRedDot() || ModelManager_1.ModelManager.GuessJokerGamePlayModel.CheckRedDot() || ModelManager_1.ModelManager.FurnitureModel.CheckFurnitureEntranceRedDot() || ModelManager_1.ModelManager.SpringManorModel.CheckAnyBookItemRedDot())
    }
    HasRewardRedDot()
    {

        return !!this.HasAnyClaimable() || this.HasAnyScoreRewardCanClaim()
    }
    HasAtmosphereRedDot()
    {

        return this.HasAnyLevelCanReceive()
    }
    HasAnySubQuestRedDot()
    {

        for (const e of ModelManager_1.ModelManager.SpringManorModel.GetSubQuestList())
            if (this.HasSubQuestRedDot(e)) return !0;
        return !1
    }
    HasSubQuestRedDot(e)
    {

        return 1 !== ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 0, 1, e, 0)
    }
    ReadSubQuestRedDot(e)
    {

        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, 1, e, 0, 1)
    }
    GetExDataRedPointShowState()
    {

        return this.HasActivityRedDot()
    }
    GetExDataFinishShowState()
    {

        for (const a of SpringManorDefine_1.gameTypeList)
        {

            var e = SpringManorGameHandleDefine_1.springManorGameHandleDefine.get(a);
            if (e.GetCurrentProgress() < e.GetTotalProgress()) return !1
        }
        for (var [, t] of this.U0g)
            if (2 !== t.Status) return !1;
        var r;
        return !(ModelManager_1.ModelManager.SpringManorModel.GetScoreRewardConfigList().length > this.D0g.size || (r = ModelManager_1.ModelManager.SpringManorModel.GetMaxLevel(); this.V5f.size < r))
    }
}
exports.SpringManorData = SpringManorData;
class ActivitySpringManorTaskData
{

    constructor()
    {

        this.Id = 0;
        this.Status = 1;
        this.Current = 0;
        this.Target = 0;
        this.Sort = 0
    }
    Refresh(e)
    {

        this.Status = ActivityCommonDefine_1.taskStateResolver[e.H6n];
        this.Current = e.lMs;
        this.Target = e.j6n;
        this.Id !== e.s5n && (this.Sort = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTaskConfigById(e.s5n)?.Sort ?? 1);
        this.Id = e.s5n
    }
}
exports.ActivitySpringManorTaskData = ActivitySpringManorTaskData;
//# sourceMappingURL=SpringManorData.js.map
