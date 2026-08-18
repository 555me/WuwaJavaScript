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
class BabelTowerData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.nkv = new Map;
        this.skv = 0;
        this.NormalLevelDataMap = new Map;
        this.HardLevelDataMap = new Map;
        this.NormalQuest = new Map;
        this.DailyQuest = new Map;
        this.BuffUnlock = new Map;
        this.DeTermUnlock = new Map;
        this.RoleLockData = new Map;
        this.CurrentItemCount = 0;
        this.olv = [];
        this.nlv = void 0
    }
    PhraseEx(e)
    {
        this.HardLevelDataMap.clear();
        this.NormalLevelDataMap.clear();
        this.RoleLockData.clear();
        this.UpdateLevelInfosAndNotify(e.OX_.QX_);
        this.NormalQuest.clear();
        for (const t of e.OX_.E$s) this.NormalQuest.set(t.s5n, t);
        this.DailyQuest.clear();
        for (const r of e.OX_.YX_) this.DailyQuest.set(r.s5n, r);
        this.BuffUnlock.clear();
        for (const i of e.OX_.XX_) this.BuffUnlock.set(i.WX_, i.$X_);
        this.DeTermUnlock.clear();
        for (const o of e.OX_.KX_) this.DeTermUnlock.set(o.HX_, o.$X_);
        this.CurrentItemCount = e.OX_.lbc, UiManager_1.UiManager.IsViewOpen("BabelTowerQuestView") && UiManager_1.UiManager.CloseView("BabelTowerQuestView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateLevelInfosAndNotify(e)
    {
        var t = new Set;
        for (const r of e) ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(r.ELl).IsDifficult ? (this.HardLevelDataMap.set(r.ELl, r), t.add(1)) : (this.NormalLevelDataMap.set(r.ELl, r), t.add(0));
        this.RoleLockData.set(r.ELl, r.FX_);
        this.UpdateAllLevelRoleIds();
        for (const i of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerLevelRedDotUpdate, i.ELl);
        for (const o of t) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerDifficultyRedDotUpdate, o)
    }
    UpdateAllLevelRoleIds()
    {
        const t = t =>
        {
            if (t)
                for (let e = 0; e < t.length; e++) t[e] = this.CheckMainCharacterCorrect(t[e])
        };
        this.NormalLevelDataMap.forEach(e =>
        {
            t(e.VX_), t(e.xt1)
        });
        this.HardLevelDataMap.forEach(e =>
        {
            t(e.VX_), t(e.xt1)
        })
    }
    CheckMainCharacterCorrect(e)
    {
        var t, r, i;
        return e <= 0 ? e : (t = ModelManager_1.ModelManager.RoleModel, e < RoleDefine_1.ROBOT_DATA_MIN_ID ? t.IsMainRole(e) ? t.GetCurSelectMainRoleId() ?? e : e : (i = (r = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e))?.ParentId ?? 0) <= 0 || !t.IsMainRole(i) ? e : ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(r.GroupId)?.Id ?? 0)
    }
    GetNextLevelOpenTimeText()
    {
        var e, t;
        r = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        for ([, e] of this.NormalLevelDataMap)
        {
            var i = MathUtils_1.MathUtils.LongToNumber(e.yzs);
            if (r < i) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((i - r) * TimeUtil_1.TimeUtil.Millisecond).CountDownText
        }
        for ([, t] of this.HardLevelDataMap)
        {
            var o = MathUtils_1.MathUtils.LongToNumber(t.yzs);
            if (r < o) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((o - r) * TimeUtil_1.TimeUtil.Millisecond).CountDownText
        }
    }
    GetNormalLevelPassText()
    {
        var e;
        t = this.NormalLevelDataMap.size;
        let r = 0;
        for ([, e] of this.NormalLevelDataMap) e.dMs && r++;
        return r + "/" + t
    }
    GetHardLevelStarText()
    {
        let e = 0;
        for (var [, t] of this.HardLevelDataMap) e += t.jX_;
        return e + ""
    }
    GetBuffIsLock(e)
    {
        return !this.BuffUnlock.get(e)
    }
    GetBuffIsUse(e)
    {
        for (var [t, r] of this.HardLevelDataMap)
            if (r.Dt1.includes(e)) return t;
        return -1
    }
    GetDeTermIsLock(e)
    {
        return !this.DeTermUnlock.get(e)
    }
    GetDeTermIsUse(e, t)
    {
        e = this.NormalLevelDataMap.get(e) ?? this.HardLevelDataMap.get(e);
        return !!e && e.GX_.includes(t)
    }
    GetLevelInfo(e)
    {
        return this.NormalLevelDataMap.get(e) ?? this.HardLevelDataMap.get(e)
    }
    GetQuestAnyRedDot()
    {
        for (var [, e] of this.DailyQuest)
            if (e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        for (var [, t] of this.NormalQuest)
            if (t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    GetDifficultyNewLevelRedDot(e)
    {
        var t = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        if (0 === e)
            for (var [r, i] of this.NormalLevelDataMap)
            {
                i = MathUtils_1.MathUtils.LongToNumber(i.yzs);
                if (i <= t)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(r) ?? !1)) return !0
            }
        else
            for (var [o, a] of this.HardLevelDataMap)
            {
                a = MathUtils_1.MathUtils.LongToNumber(a.yzs);
                if (a <= t)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(o) ?? !1)) return !0
            }
        return !1
    }
    GetNewLevelRedDot(e)
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e).IsDifficult;
        let r = !1;
        var i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        return (r = t ? MathUtils_1.MathUtils.LongToNumber(this.HardLevelDataMap.get(e).yzs) <= i : MathUtils_1.MathUtils.LongToNumber(this.NormalLevelDataMap.get(e).yzs) <= i) && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)?.get(e) ?? !1)
    }
    GetNewLevel()
    {
        let e = 0;
        var t, r, i, o;
        a = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        let s = 0;
        for ([t, r] of this.NormalLevelDataMap)
        {
            var n = MathUtils_1.MathUtils.LongToNumber(r.yzs);
            n <= a && e < n && (s = t; e = n)
        }
        for ([i, o] of this.HardLevelDataMap)
        {
            var f = MathUtils_1.MathUtils.LongToNumber(o.yzs);
            f <= a && e < f && (s = i; e = f)
        }
        return s
    }
    GetQuestTabRedDot(e)
    {
        for (var [t, r] of this.NormalQuest)
        {
            t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerNormalQuest(t);
            t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t.LevelId);
            if (t.IsDifficult && 1 === e)
            {
                if (r.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
            }
            else if (!t.IsDifficult && 0 === e && r.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
        }
        return !1
    }
    GetDailyDeTerm()
    {
        var e, t, r;
        i = [];
        for ([e, t] of this.DailyQuest) t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(e), i.push(...r.ShowDeTerm));
        return i
    }
    GetDailyLevel()
    {
        var e, t, r;
        i = [];
        for ([e, t] of this.DailyQuest) t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(e), i.push(r.JumpToLevelId));
        return i
    }
    GetExDataRedPointShowState()
    {
        return this.GetQuestAnyRedDot() || this.GetDifficultyNewLevelRedDot(0) || this.GetDifficultyNewLevelRedDot(1)
    }
    GetExDataFinishShowState()
    {
        if (this.NormalQuest.size <= 0 && this.DailyQuest.size <= 0) return !1;
        for (const e of this.NormalQuest.values())
            if (e.H6n !== Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken) return !1;
        for (const t of this.DailyQuest.values())
            if (t.H6n !== Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken) return !1;
        return !0
    }
    GetNormalQuestCount()
    {
        let e = 0;
        for (var [, t] of this.NormalQuest) t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken && e++;
        return [e;
this.NormalQuest.size]
    }
    GetFinishedTaskIds()
    {
        var e, t;
        r = [];
        for ([e, t] of this.NormalQuest) t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish && r.push(e);
        return r
    }
    SetRawFriendData(e)
    {
        this.olv = e
    }
    GetRawFriendData()
    {
        return this.olv
    }
    SetRawSelfData(e)
    {
        this.nlv = e
    }
    GetRawSelfData()
    {
        return this.nlv
    }
    GetSelfShowName()
    {
        return this.nlv?.lnc ?? !0
    }
    SetSelfShowName(e)
    {
        this.nlv && (this.nlv.lnc = e)
    }
    GetAllRankLevelIds()
    {
        var e = [-1];
        for (const t of ConfigManager_1.ConfigManager.BabelTowerConfig.GetAllBabelTowerDifficultLevel(this.Id)) e.push(t.Id);
        return e.sort((e, t) => e - t), e
    }
    GetLevelPassTime(t)
    {
        var e = this.nlv;
        return e?.mPc ? e.mPc.find(e => e.e8n === t)?.Y2s ?? 0 : 0
    }
    ClearMyRankData()
    {
        this.nlv = void 0
    }
    SaveOldRankData(e, t, r)
    {
        this.nkv.set(e, t);
        this.skv = r
    }
    CacheAllOldRanks()
    {
        for (const e of this.HardLevelDataMap.keys()) this.nkv.set(e; this.CalcMyRankFromRawData(!0, e));
        this.skv = this.CalcMyRankFromRawData(!1, -1)
    }
    GetOldLevelRank(e)
    {
        return this.nkv.get(e) ?? -1
    }
    GetOldTotalRank()
    {
        return this.skv
    }
    CalcMyRankFromRawData(a, s)
    {
        if (!this.nlv) return -1;
        var e = e =>
        {
            var t;
            e = e.mPc;
            if (a) return (t = e.find(e => e.e8n === s)) ?
            {
                Star: t.rxs,
                Time: t.Y2s
            } :
            {
                Star: 0,
                Time: 0
            };
            let r = 0;
            i = 0;
            for (const o of e) r += o.rxs, i += o.Y2s;
            return {
                Star: r,
                Time: i
            }
        };
        t = e(this.nlv);
        if (t.Time <= 0) return -1;
        var r = this.nlv.W5n;
        let i = 0;
        for (const n of this.olv)
        {
            var o = e(n);
            if (!(o.Time <= 0))
            {
                let e = !1;
                (e = o.Star !== t.Star ? o.Star > t.Star : o.Time !== t.Time ? o.Time < t.Time : n.W5n < r) && i++
            }
        }
        return i + 1
    }
    GetSelfHeadId()
    {
        return ModelManager_1.ModelManager.PersonalModel?.GetHeadPhotoId() ?? this.nlv?.dSs ?? 0
    }
    GetSelfTitleInfo()
    {
        var e = ModelManager_1.ModelManager.PersonalModel;
        if (e)
        {
            var t = e.GetDressedPlayerTitleId();
            if (0 < t) return {
                TitleId: t,
                TitleStarLevel: e.GetDressedPlayerTitleLevel()
            }
        }
        return {
            TitleId: this.nlv?.w8d ?? 0,
            TitleStarLevel: this.nlv?.L8d ?? 0
        }
    }
}
exports.BabelTowerData = BabelTowerData;
//# sourceMappingURL=BabelTowerData.js.map
