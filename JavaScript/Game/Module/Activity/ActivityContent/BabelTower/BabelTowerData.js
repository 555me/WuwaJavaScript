"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
ActivityData_1 = require("../../ActivityData");
MAX_ROLE_COUNT = 3;
class BabelTowerData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.ue1 = [];
        this.YTf = void 0;
        this.lIv = new Map;
        this._Iv = 0;
        this.NormalLevelDataMap = new Map;
        this.HardLevelDataMap = new Map;
        this.NormalQuest = new Map;
        this.DailyQuest = new Map;
        this.BuffUnlock = new Map;
        this.DeTermUnlock = new Map;
        this.RoleLockData = new Map;
        this.CurrentItemCount = 0;
        this.SelfShowNameCache = void 0;
        this.Aav = [];
        this.Uav = void 0
    }
    PhraseEx(t)
    {
        this.HardLevelDataMap.clear();
        this.NormalLevelDataMap.clear();
        this.RoleLockData.clear();
        this.UpdateLevelInfosAndNotify(t.OX_.QX_);
        this.NormalQuest.clear();
        for (const e of t.OX_.E$s) this.NormalQuest.set(e.s5n, e);
        this.DailyQuest.clear();
        for (const r of t.OX_.YX_) this.DailyQuest.set(r.s5n, r);
        this.BuffUnlock.clear();
        for (const i of t.OX_.XX_) this.BuffUnlock.set(i.WX_, i.$X_);
        this.DeTermUnlock.clear();
        for (const a of t.OX_.KX_) this.DeTermUnlock.set(a.HX_, a.$X_);
        this.CurrentItemCount = t.OX_.lbc, UiManager_1.UiManager.IsViewOpen("BabelTowerQuestView") && UiManager_1.UiManager.CloseView("BabelTowerQuestView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateLevelInfosAndNotify(t)
    {
        for (const e of t)(ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e.ELl).IsDifficult ? this.HardLevelDataMap : this.NormalLevelDataMap).set(e.ELl, e);
        this.RoleLockData.set(e.ELl, e.FX_);
        this.UpdateAllLevelRoleIds();
        for (const r of t) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerLevelRedDotUpdate, r.ELl)
    }
    UpdateAllLevelRoleIds()
    {
        const e = e =>
        {
            if (e)
                for (let t = 0; t < e.length; t++) e[t] = this.CheckMainCharacterCorrect(e[t])
        };
        this.NormalLevelDataMap.forEach(t =>
        {
            e(t.VX_), e(t.xt1)
        });
        this.HardLevelDataMap.forEach(t =>
        {
            e(t.VX_), e(t.xt1)
        })
    }
    CheckMainCharacterCorrect(t)
    {
        var e, r, i;
        return t <= 0 ? t : (e = ModelManager_1.ModelManager.RoleModel, t < RoleDefine_1.ROBOT_DATA_MIN_ID ? e.IsMainRole(t) ? e.GetCurSelectMainRoleId() ?? t : t : (i = (r = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t))?.ParentId ?? 0) <= 0 || !e.IsMainRole(i) ? t : ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(r.GroupId)?.Id ?? 0)
    }
    GetNextLevelOpenTimeText()
    {
        var t, e;
        r = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        for ([, t] of this.NormalLevelDataMap)
        {
            var i = MathUtils_1.MathUtils.LongToNumber(t.yzs);
            if (r < i) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((i - r) * TimeUtil_1.TimeUtil.Millisecond).CountDownText
        }
        for ([, e] of this.HardLevelDataMap)
        {
            var a = MathUtils_1.MathUtils.LongToNumber(e.yzs);
            if (r < a) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((a - r) * TimeUtil_1.TimeUtil.Millisecond).CountDownText
        }
    }
    GetNormalLevelPassText()
    {
        var t;
        e = this.NormalLevelDataMap.size;
        let r = 0;
        for ([, t] of this.NormalLevelDataMap) t.dMs && r++;
        return r + "/" + e
    }
    GetHardLevelStarText()
    {
        let t = 0;
        for (var [, e] of this.HardLevelDataMap) t += e.jX_;
        return t + ""
    }
    GetBuffIsLock(t)
    {
        return !this.BuffUnlock.get(t)
    }
    GetBuffIsUse(t)
    {
        for (var [e, r] of this.HardLevelDataMap)
            if (r.Dt1.includes(t)) return e;
        return -1
    }
    GetDeTermIsLock(t)
    {
        return !this.DeTermUnlock.get(t)
    }
    GetDeTermIsUse(t, e)
    {
        t = this.NormalLevelDataMap.get(t) ?? this.HardLevelDataMap.get(t);
        return !!t && t.GX_.includes(e)
    }
    GetLevelInfo(t)
    {
        return this.NormalLevelDataMap.get(t) ?? this.HardLevelDataMap.get(t)
    }
    GetQuestAnyRedDot()
    {
        for (var [, t] of this.DailyQuest)
            if (t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        for (var [, e] of this.NormalQuest)
            if (e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    GetDifficultyNewLevelRedDot(t)
    {
        var e = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        if (0 === t)
            for (var [r, i] of this.NormalLevelDataMap)
            {
                i = MathUtils_1.MathUtils.LongToNumber(i.yzs);
                if (i <= e)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(r) ?? !1)) return !0
            }
        else
            for (var [a, o] of this.HardLevelDataMap)
            {
                o = MathUtils_1.MathUtils.LongToNumber(o.yzs);
                if (o <= e)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(a) ?? !1)) return !0
            }
        return !1
    }
    GetNewLevelRedDot(t)
    {
        var e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t).IsDifficult;
        let r = !1;
        var i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        return (r = e ? MathUtils_1.MathUtils.LongToNumber(this.HardLevelDataMap.get(t).yzs) <= i : MathUtils_1.MathUtils.LongToNumber(this.NormalLevelDataMap.get(t).yzs) <= i) && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(t) ?? !1)
    }
    GetNewLevel()
    {
        let t = 0;
        var e, r, i, a;
        o = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        let s = 0;
        for ([e, r] of this.NormalLevelDataMap)
        {
            var n = MathUtils_1.MathUtils.LongToNumber(r.yzs);
            n <= o && t < n && (s = e; t = n)
        }
        for ([i, a] of this.HardLevelDataMap)
        {
            var l = MathUtils_1.MathUtils.LongToNumber(a.yzs);
            l <= o && t < l && (s = i; t = l)
        }
        return s
    }
    GetQuestTabRedDot(t)
    {
        for (var [e, r] of this.NormalQuest)
        {
            e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerNormalQuest(e);
            e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e.LevelId);
            if (e.IsDifficult && 1 === t)
            {
                if (r.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
            }
            else if (!e.IsDifficult && 0 === t && r.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
        }
        return !1
    }
    GetDailyDeTerm()
    {
        var t, e, r;
        i = [];
        for ([t, e] of this.DailyQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(t), i.push(...r.ShowDeTerm));
        return i
    }
    GetDailyLevel()
    {
        var t, e, r;
        i = [];
        for ([t, e] of this.DailyQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(t), i.push(r.JumpToLevelId));
        return i
    }
    GetExDataRedPointShowState()
    {
        return this.GetQuestAnyRedDot() || this.GetDifficultyNewLevelRedDot(0) || this.GetDifficultyNewLevelRedDot(1)
    }
    GetExDataFinishShowState()
    {
        if (this.NormalQuest.size <= 0 && this.DailyQuest.size <= 0) return !1;
        for (const t of this.NormalQuest.values())
            if (t.H6n !== Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken) return !1;
        for (const e of this.DailyQuest.values())
            if (e.H6n !== Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken) return !1;
        return !0
    }
    GetNormalQuestCount()
    {
        let t = 0;
        for (var [, e] of this.NormalQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken && t++;
        return [t;
this.NormalQuest.size]
    }
    GetFinishedTaskIds()
    {
        var t, e;
        r = [];
        for ([t, e] of this.NormalQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish && r.push(t);
        return r
    }
    SetRawFriendData(t)
    {
        this.Aav = t
    }
    GetRawFriendData()
    {
        return this.Aav
    }
    SetRawSelfData(t)
    {
        this.Uav = t
    }
    GetRawSelfData()
    {
        return this.Uav
    }
    GetSelfShowName()
    {
        return this.Uav ? this.Uav.lnc ?? !0 : this.SelfShowNameCache ?? !0
    }
    SetSelfShowName(t)
    {
        this.SelfShowNameCache = t;
        this.Uav && (this.Uav.lnc = t)
    }
    GetAllRankLevelIds()
    {
        var t = [-1];
        for (const e of ConfigManager_1.ConfigManager.BabelTowerConfig.GetAllBabelTowerDifficultLevel(this.Id)) t.push(e.Id);
        return t.sort((t, e) => t - e), t
    }
    PatchSelfDataWithLocalLevelData()
    {
        if (this.Uav)
            for (const [r, i] of this.HardLevelDataMap)
                if (i.dMs)
                {
                    var e = this.Uav.mPc ?? [];
                    let t = e.find(t => t.e8n === r);
                    t || (t = {
                        e8n: r,
                        rxs: 0,
                        Y2s: 0,
                        Eh0: []
                    }, e.push(t));
                    t.rxs = i.jX_ ?? 0;
                    t.Y2s = i.eRv ?? 0;
                    t.Eh0 = (i.xt1 ?? []).map(t => (
                    {
                        Q6n: t,
                        Ebs: 0
                    }));
                    this.Uav.mPc = e
                }
    }
    GetLevelPassTime(e)
    {
        var t = this.Uav;
        return t?.mPc ? t.mPc.find(t => t.e8n === e)?.Y2s ?? 0 : 0
    }
    SetRankDataList(t)
    {
        this.ue1 = t
    }
    SetMyRankData(t)
    {
        this.YTf = t
    }
    GetRankDataList()
    {
        return this.ue1
    }
    GetMyRankData()
    {
        return this.YTf
    }
    ClearRankData()
    {
        this.ue1 = [];
        this.YTf = void 0;
        this.Aav = [];
        this.Uav = void 0
    }
    SaveOldRankData(t, e, r)
    {
        this.lIv.set(t, e);
        this._Iv = r
    }
    GetOldLevelRank(t)
    {
        return this.lIv.get(t) ?? 0
    }
    GetOldTotalRank()
    {
        return this._Iv
    }
    IsRankImproved(t)
    {
        var e = this.GetOldLevelRank(t);
        t = this.CalcMyRankFromRawData(!0, t);
        return 0 < t && (0 === e || t < e)
    }
    CalcMyRankFromRawData(o, s)
    {
        var t = this.Aav;
        const e = this.Uav;
        var r = [];
        for (const i of t) r.push(
        {
            Proto: i,
            IsSelf: !1
        });
        e && r.push(
        {
            Proto: e,
            IsSelf: !0
        });
        const n = (() =>
        {
            var t = this.HardLevelDataMap.get(s);
            if (t && t.dMs) return [t.jX_ ?? 0, t.eRv ?? Number.MAX_SAFE_INTEGER];
            if (e)
            {
                t = (e.mPc ?? []).find(t => t.e8n === s);
                if (t) return [t.rxs ?? 0, t.Y2s ?? Number.MAX_SAFE_INTEGER]
            }
            return [0, 0]
        })();
        a = t =>
        {
            if (t.IsSelf) return n;
            var e;
            t = t.Proto.mPc ?? [];
            if (o) return (e = t.find(t => t.e8n === s)) ? [e.rxs ?? 0, e.Y2s ?? Number.MAX_SAFE_INTEGER] : [0, 0];
            let r = 0;
            i = 0;
            for (const a of t) ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(a.e8n)?.IsDifficult && (r += a.rxs ?? 0, i += a.Y2s ?? 0);
            return [r, i]
        };
        r.sort((t, e) =>
        {
            var [t, r] = a(t), [e, i] = a(e);
            return t !== e ? e - t : r - i
        });
        t = r.findIndex(t => t.IsSelf);
        return t < 0 || a(r[t])[0] <= 0 ? 0 : t + 1
    }
    GetSelfHeadId()
    {
        return ModelManager_1.ModelManager.PersonalModel?.GetHeadPhotoId() ?? this.Uav?.dSs ?? 0
    }
    GetSelfTitleInfo()
    {
        var t = ModelManager_1.ModelManager.PersonalModel;
        if (t)
        {
            var e = t.GetDressedPlayerTitleId();
            if (0 < e) return {
                TitleId: e,
                TitleStarLevel: t.GetDressedPlayerTitleLevel()
            }
        }
        return {
            TitleId: this.Uav?.w8d ?? 0,
            TitleStarLevel: this.Uav?.L8d ?? 0
        }
    }
    GetSelfRankDataFromLocalLevelData(t)
    {
        let r = 0;
        i = 0;
        const a = new Set;
        var e, o;
        s = t =>
        {
            if (t.dMs)
            {
                r += t.jX_ ?? 0, i += t.eRv ?? 0;
                for (const e of t.xt1 ?? []) 0 < e && a.add(e)
            }
        };
        if (-1 === t)
            for (var [, n] of this.HardLevelDataMap) s(n);
        else
        {
            var l = this.HardLevelDataMap.get(t) ?? this.NormalLevelDataMap.get(t);
            l && s(l)
        }
        if (!(r <= 0)) return e = (l = Array.from(a).slice(0, MAX_ROLE_COUNT)).map(t =>
        {
            return (ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t))?.GetLevelData().GetLevel() ?? 0
        });
        o = this.GetSelfTitleInfo(),
        {
            Ranking: 0,
            Name: ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerName() ?? "",
            ShowName: this.GetSelfShowName(),
            HeadId: this.GetSelfHeadId(),
            TowerLevel: -1 === t ? 0 : t,
            PassStar: r,
            PassTime: i,
            RoleIdList: l,
            RoleLevelList: e,
            IsMyRank: !0,
            HasData: !0,
            TitleId: o.TitleId,
            TitleStarLevel: o.TitleStarLevel,
            PlayerId: ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0
        }
    }
}
exports.BabelTowerData = BabelTowerData;
//# sourceMappingURL=BabelTowerData.js.map
