"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMatchThreeData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityData_1 = require("../../../ActivityData");
MatchThreeDefine_1 = require("../MatchThreeDefine");
ActivityMatchThreeConfig_1 = require("./ActivityMatchThreeConfig");
class ActivityMatchThreeData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.qTg = new Map;
        this.viM = !1;
        this.yiM = void 0
    }
    PhraseEx(e)
    {
        e = e.jky?.$ky;
        if (e)
        {
            this.qTg.clear();
            for (const t of e) this.qTg.set(t.s5n, t);
            this.SiM()
        }
    }
    SiM()
    {
        this.yiM = void 0
    }
    CheckChallengeComplete(e)
    {
        return this.qTg.get(e)?.Ylg ?? !1
    }
    CheckChallengeIsOpen(e)
    {
        e = this.qTg.get(e);
        return !!e && TimeUtil_1.TimeUtil.GetServerTime() >= MathUtils_1.MathUtils.LongToNumber(e.yzs)
    }
    GetLevelInfo(e)
    {
        return this.qTg.get(e)
    }
    GetCompleteChallengeCount()
    {
        let e = 0;
        for (var [t, i] of this.qTg) i.Ylg && this.MiM(t) && e++;
        return e
    }
    GetDisplayChallengeCount()
    {
        let e = 0;
        for (const t of this.qTg.keys()) this.MiM(t) && e++;
        return e
    }
    MiM(e)
    {
        e = this.GetLevelConfig(e);
        return !!e && (!e.EndLess || this.IsEndlessLevelVisible(e))
    }
    GetExDataFinishShowState()
    {
        var e = this.GetDisplayChallengeCount();
        return 0 < e && this.GetCompleteChallengeCount() === e
    }
    GetExDataRedPointShowState()
    {
        return !!this.GetPreGuideQuestFinishState() && this.GetChapterSelectDataList().some(e => this.CheckChapterRedPointShow(e))
    }
    GetAllLevelIds()
    {
        return [...this.qTg.keys()].sort((e, t) => e - t)
    }
    GetLevelConfig(e)
    {
        return ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelConfig(e)
    }
    GetChapterSelectDataList()
    {
        if (this.viM) return [];
        this.viM = !0;
        try
        {
            return ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetChapterSelectDataList(this.GetAllLevelIds()).filter(e => !e.IsEndless || this.IsEndlessChapterVisible(e))
        }
        finally
        {
            this.viM = !1
        }
    }
    IsRoleUnlocked(e)
    {
        var e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetRoleConfig(e);
        return !!e && (e.PreLevel <= 0 || !!(e = this.GetLevelConfig(e.PreLevel)) && 0 < e.Chapter && this.IsChapterUnlocked(e.Chapter))
    }
    IsChapterUnlocked(t)
    {
        var e;
        return t <= 0 || !!(e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetChapterSelectDataList(this.GetAllLevelIds()).find(e => e.Chapter === t)) && 0 === this.GetChapterLockReason(e)
    }
    ResolvePreferredRoleId(e)
    {
        var e = this.GetLevelConfig(e);
        t = e?.Chapter ?? 0;
        t = this.GetCachedSelectedRoleId(t);
        return 0 < t && this.IsRoleUnlocked(t) || 0 < (t = e?.DefaultRole ?? 0) && this.IsRoleUnlocked(t) ? t : ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetAllRoleConfigs().find(e => this.IsRoleUnlocked(e.Id))?.Id ?? 0
    }
    GetCachedSelectedRoleId(e)
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, MatchThreeDefine_1.MATCH_THREE_SELECTED_ROLE_KEY, e, 0)
    }
    SaveSelectedRoleId(e, t)
    {
        0 < e && 0 < t && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_SELECTED_ROLE_KEY, e, 0, t)
    }
    GetPendingUnlockTipRoleIds()
    {
        return ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetAllRoleConfigs().filter(e => 0 < e.PreLevel && this.IsRoleUnlocked(e.Id) && !this.EiM(e.Id)).map(e => e.Id)
    }
    EiM(e)
    {
        return 0 < ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, MatchThreeDefine_1.MATCH_THREE_ROLE_UNLOCK_TIP_KEY, e, 0)
    }
    MarkRoleUnlockTipShown(e)
    {
        e <= 0 || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_ROLE_UNLOCK_TIP_KEY, e, 0, 1); this.ActivateSelectRoleBtnRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeRoleNewRedDotUpdate))
    }
    HasNewRoleRedDot(e)
    {
        return 0 < e && this.IsRoleUnlocked(e) && this.EiM(e) && ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, MatchThreeDefine_1.MATCH_THREE_ROLE_NEW_RED_DOT_KEY, e, 0) <= 0
    }
    HasAnyNewRoleRedDot()
    {
        return ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetAllRoleConfigs().some(e => this.HasNewRoleRedDot(e.Id))
    }
    MarkNewRoleRedDotClicked(e)
    {
        e <= 0 || !this.HasNewRoleRedDot(e) || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_ROLE_NEW_RED_DOT_KEY, e, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeRoleNewRedDotUpdate))
    }
    HasSelectRoleBtnRedDot()
    {
        return 0 < ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, MatchThreeDefine_1.MATCH_THREE_ROLE_SWITCH_BTN_RED_DOT_KEY, 0, 0)
    }
    ActivateSelectRoleBtnRedDot()
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_ROLE_SWITCH_BTN_RED_DOT_KEY, 0, 0, 1)
    }
    MarkSelectRoleBtnRedDotClicked()
    {
        this.HasSelectRoleBtnRedDot() && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_ROLE_SWITCH_BTN_RED_DOT_KEY, 0, 0, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeRoleNewRedDotUpdate))
    }
    IsEndlessChapterVisible(e)
    {
        return !e.IsEndless || !!(e = this.GetLevelConfig(e.PrimaryLevelId)) && this.IsEndlessLevelVisible(e)
    }
    IsEndlessLevelVisible(e)
    {
        return !e.EndLess || this.AreAllRegularChaptersComplete() && this.CheckChallengeIsOpen(e.Id)
    }
    AreAllRegularChaptersComplete()
    {
        if (void 0 === this.yiM)
        {
            var e = new Set;
            for (const i of this.qTg.keys())
            {
                var t = this.GetLevelConfig(i);
                t && !t.EndLess && 0 < t.Chapter && e.add(t.Chapter)
            }
            this.yiM = 0 < e.size && [...e].every(e => this.CheckChapterNormalComplete(e))
        }
        return this.yiM
    }
    CheckChapterNormalComplete(t)
    {
        var e;
        return t <= 0 || 0 < (e = [...this.qTg.keys()].map(e => this.GetLevelConfig(e)).filter(e => !!e && e.Chapter === t && !e.EndLess).sort((e, t) => e.Difficulty - t.Difficulty)).length && this.CheckChallengeComplete(e[0].Id)
    }
    CheckChapterAllDifficultiesComplete(t)
    {
        var e;
        return t <= 0 || 0 < (e = [...this.qTg.keys()].filter(e =>
        {
            e = this.GetLevelConfig(e);
            return !!e && e.Chapter === t && !e.EndLess
        })).length && e.every(e => this.CheckChallengeComplete(e))
    }
    CheckChapterTimeUnlocked(e)
    {
        return e.LevelIds.some(e => this.CheckChallengeIsOpen(e))
    }
    CheckChapterPreUnlocked(e)
    {
        var t = this.GetLevelConfig(e.PrimaryLevelId);
        return this.CheckChapterNormalComplete(t?.PreChapter ?? Math.max(e.Chapter - 1, 0))
    }
    CheckPreChallengeComplete(e)
    {
        var t;
        e = this.GetLevelConfig(e);
        return !!e && (t = 0 < e.PreChapter ? e.PreChapter : Math.max(e.Chapter - 1, 0), !!this.CheckChapterNormalComplete(t)) && (e.Difficulty <= 0 || e.EndLess || this.CheckChapterNormalComplete(e.Chapter))
    }
    GetChapterLockReason(e)
    {
        return this.CheckChapterTimeUnlocked(e) ? this.CheckChapterPreUnlocked(e) ? 0 : 2 : 1
    }
    GetChapterState(e)
    {
        var t = this.GetChapterLockReason(e);
        return 0 !== t ? 1 === t ? 1 : 2 : this.IsChapterFullyComplete(e) ? 4 : 3
    }
    IsChapterFullyComplete(e)
    {
        return 0 < e.LevelIds.length && e.LevelIds.every(e => this.CheckChallengeComplete(e))
    }
    GetChapterProgress(e)
    {
        return [e.LevelIds.filter(e => this.CheckChallengeComplete(e)).length, e.LevelIds.length]
    }
    GetEndlessBestScore(e)
    {
        return "number" == typeof e ? this.qTg.get(e)?.SMs ?? 0 : !e.IsEndless || void 0 === (e = e.LevelIds.find(e => this.qTg.has(e))) ? 0 : this.GetEndlessBestScore(e)
    }
    GetUnlockDesc(e)
    {
        var t;
        e = this.qTg.get(e);
        return e && (t = TimeUtil_1.TimeUtil.GetServerTime(), !((e = MathUtils_1.MathUtils.LongToNumber(e.yzs)) <= t)) && (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e - t).CountDownText) ? (t = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.ResolveDisplayText(MatchThreeDefine_1.LOCK_TIME_TEXT_ID)) ? StringUtils_1.StringUtils.Format(t, e) : e : ""
    }
    CheckChapterRedPointShow(e)
    {
        var t = this.GetChapterState(e);
        return 1 !== t && 2 !== t && !this.IsChapterFullyComplete(e) && !this.CheckChapterClicked(e.Chapter)
    }
    CheckChapterClicked(e)
    {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, MatchThreeDefine_1.MATCH_THREE_LEVEL_CLICKED_KEY, e, 0)
    }
    MarkChapterClicked(e)
    {
        e <= 0 || this.CheckChapterClicked(e) || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, MatchThreeDefine_1.MATCH_THREE_LEVEL_CLICKED_KEY, e, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    GetAutoFocusChapterIndex(e)
    {
        var t, i;
        return 0 === e.length ? 0 : 0 <= (i = this.IiM(e)) ? i : (i = this.TiM(e); t = this.RiM(e); this.AreAllRegularChaptersComplete() ? 0 <= i && !this.CheckChallengeComplete(e[i].PrimaryLevelId) ? i : 0 <= t ? t : 0 <= i ? i : e.length - 1 : 0 <= t ? t : 0 <= (i = this.wiM(e)) ? i : e.length - 1)
    }
    IiM(e)
    {
        return e.findIndex(e => !e.IsEndless && 0 === this.GetChapterLockReason(e) && 0 < e.NormalLevelId && !this.CheckChallengeComplete(e.NormalLevelId))
    }
    RiM(e)
    {
        return e.findIndex(e => !e.IsEndless && 0 === this.GetChapterLockReason(e) && (e.NormalLevelId <= 0 || this.CheckChallengeComplete(e.NormalLevelId)) && 0 < e.HardLevelId && !this.CheckChallengeComplete(e.HardLevelId))
    }
    TiM(e)
    {
        return e.findIndex(e => e.IsEndless && 0 === this.GetChapterLockReason(e))
    }
    wiM(t)
    {
        for (let e = t.length - 1; 0 <= e; e--)
            if (0 === this.GetChapterLockReason(t[e])) return e;
        return -1
    }
    UpdateChallengeFirstPass(e, t)
    {
        var i = this.qTg.get(e);
        i && (i.Ylg = t; this.SiM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate, e))
    }
    UpdateEndlessScore(e, t)
    {
        var i = this.qTg.get(e);
        i && (i.SMs = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate, e))
    }
    GmUnlockAllLevels()
    {
        for (const e of this.qTg.values()) e.yzs = 0;
        e.Ylg = !0;
        return this.SiM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id);
        this.qTg.size
    }
    GmUnlockLevel(e)
    {
        if (e <= 0) return !1;
        let t = this.qTg.get(e);
        if (t) t.yzs = 0;
        t.Ylg = !0;
        else
        {
            if (!this.GetLevelConfig(e)) return !1;
            t = Protocol_1.Aki.Protocol.Qky.create(
            {
                s5n: e,
                yzs: 0,
                Ylg: !0,
                SMs: 0,
                Xky: void 0
            });
            this.qTg.set(e, t)
        }
        return this.SiM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), !0
    }
}
exports.ActivityMatchThreeData = ActivityMatchThreeData;
//# sourceMappingURL=ActivityMatchThreeData.js.map
