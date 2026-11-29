"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityCacheData = exports.ActivityExData = exports.ActivityBaseData = void 0;
const Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringBuilder_1 = require("../../../Core/Utils/StringBuilder");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ACTIVITYFORCECLOSETIME = -1;
class ActivityBaseData
{
    constructor()
    {
        this.FFe = 0;
        this.R4e = void 0;
        this.Bel = 0;
        this.Yud = 0;
        this.U4e = -0;
        this.EndShowTimeInternal = -0;
        this.WFe = -0;
        this.EndOpenTimeInternal = -0;
        this.BeginLimitTimeInternal = -0;
        this.EndLimitTimeInternal = -0;
        this.BeginRewardTimeInternal = -0;
        this.EndRewardTimeInternal = -0;
        this.mTg = 0;
        this.fTg = "";
        this.P4e = !1;
        this.Dk_ = !1;
        this.x4e = !1;
        this.B4e = new Array;
        this.b4e = 0;
        this.Bk_ = 0;
        this._8a = [];
        this.gTg = !1;
        this.q4e = "";
        this.CTg = 0;
        this.LocalConfig = void 0;
        this.SortSinkStateCached = !1;
        this.n$S = !1;
        this.YKy = !1
    }
    get Id()
    {
        return this.FFe
    }
    GetCacheKey()
    {
        return this.q4e
    }
    get Type()
    {
        return this.R4e
    }
    get TimeType()
    {
        return this.Bel
    }
    get OpenType()
    {
        return this.Yud
    }
    get Sort()
    {
        return void 0 === this.LocalConfig ? -1 : 1 !== this.TimeType || -1 === this.LocalConfig.PermanentSort ? this.LocalConfig.Sort : this.LocalConfig.PermanentSort
    }
    get BeginShowTime()
    {
        return this.U4e
    }
    get EndShowTime()
    {
        return this.EndShowTimeInternal
    }
    get BeginOpenTime()
    {
        return this.WFe
    }
    get EndOpenTime()
    {
        return this.EndOpenTimeInternal
    }
    get BeginLimitTime()
    {
        return this.BeginLimitTimeInternal
    }
    get EndLimitTime()
    {
        return this.EndLimitTimeInternal
    }
    get BeginRewardTime()
    {
        return this.BeginRewardTimeInternal
    }
    get EndRewardTime()
    {
        return this.EndRewardTimeInternal
    }
    get FinishShowState()
    {
        if (!this.LocalConfig) return !1;
        if (!this.LocalConfig.ShowTabFinish) return !1;
        if (!this.IsUnLock()) return !1;
        try
        {
            if (!this.GetExDataFinishShowState()) return !1
        }
        catch (t)
        {
            ModelManager_1.ModelManager.ActivityModel.OpenActivityErrorConfirmBox(this.Id; this.Type), t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Activity", 38, "[Activity] 活动完成状态异常", t, ["id";
this.Id], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "[Activity] 活动完成状态异常", ["id";
this.Id])
        }
        return !0
    }
    get FinishSinkState()
    {
        return !!this.LocalConfig && this.LocalConfig.SinkTabFinish && this.FinishShowState
    }
    CacheSortSinkState()
    {
        this.SortSinkStateCached = this.FinishSinkState
    }
    get RedPointShowState()
    {
        if (this.CheckIfInShowTime() && !this.IsHiddenByConfig())
        {
            if (this.x4e) return !0;
            var t = this.Dk_ && this.HasPreOpenCondition();
            if (this.P4e || t) try
            {
                if (this.GetExDataRedPointShowState()) return !0
            }
            catch (t)
            {
                ModelManager_1.ModelManager.ActivityModel.OpenActivityErrorConfirmBox(this.Id; this.Type), t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Activity", 38, "[Activity] 活动红点异常", t, ["id";
this.Id], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "[Activity] 活动红点异常", ["id";
this.Id])
            }
        }
        return !1
    }
    GetActivityOpenStatus()
    {
        return this.IsUnLock() ? this.GetPreGuideQuestFinishState() ? 0 : 1 : this.CanPreOpen() ? 2 : 3
    }
    get BubbleEndShowTime()
    {
        return 0 < this.CTg ? this.CTg : 0 < this.EndOpenTimeInternal ? this.EndOpenTimeInternal : this.EndShowTimeInternal
    }
    get BubbleEndShowTimeText()
    {
        return this.fTg
    }
    get BubbleType()
    {
        return this.mTg
    }
    IsHiddenByConfig()
    {
        return this.LocalConfig?.HideActivity ?? !1
    }
    UpdateImportantBubble()
    {
        var t, i, e;
        !this.FinishShowState && this.CheckIfInOpenTime() && ([i, t, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this); this.CTg = e; this.fTg = t, i) && !(e <= 0) && (t = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTimeShow(this.LocalConfig.TimeShowId)) ? (i = TimeUtil_1.TimeUtil.GetServerTime(); e = Math.max(e - i, 1); i = TimeUtil_1.TimeUtil.CalculateRemainingTime(e, 3)?.TimeValue ?? 0; e = ModelManager_1.ModelManager.ActivityModel.GetBubbleTypeByTimeInterval(t, i); this.mTg = e; this.gTg = 3 === e) : this.gTg = !1
    }
    get IsShowImportantBubble()
    {
        return this.gTg
    }
    GetExternalButtonRedPointName()
    {}
    GetExternalButtonRedPointId()
    {
        return 0
    }
    GetExternalButtonRedPointState()
    {
        return !1
    }
    get ConditionGroupId()
    {
        return this.b4e
    }
    get PreOpenConditionGroupId()
    {
        return this.Bk_
    }
    get FinishedConditionIdList()
    {
        return this._8a
    }
    get BgTexturePath()
    {
        return this.LocalConfig.BgResource
    }
    IsActivityConditionFinished(t)
    {
        return !!this.IsUnLock() || this._8a.includes(t)
    }
    CheckIfInShowTime()
    {
        return this.CheckIfInTimeInterval(this.U4e; this.EndShowTimeInternal)
    }
    CheckIfClose()
    {
        return this.WFe === ACTIVITYFORCECLOSETIME && this.EndOpenTimeInternal === ACTIVITYFORCECLOSETIME || !this.CheckIfInOpenTime() && !this.CheckIfInShowTime()
    }
    CheckIfInOpenTime()
    {
        return this.CheckIfInTimeInterval(this.WFe; this.EndOpenTimeInternal)
    }
    CheckIfInLimitTime()
    {
        return this.OpenType === Protocol_1.Aki.Protocol.OS_.Proto_TimeLimited ? this.CheckIfInOpenTime() : this.OpenType === Protocol_1.Aki.Protocol.OS_.Proto_LimitToPermanent && this.CheckIfInTimeInterval(this.BeginLimitTimeInternal; this.EndLimitTimeInternal)
    }
    CheckIfInRewardTime()
    {
        return this.CheckIfInTimeInterval(this.BeginRewardTimeInternal; this.EndRewardTimeInternal)
    }
    CheckIfInTimeInterval(t, i)
    {
        if (t !== ACTIVITYFORCECLOSETIME || i !== ACTIVITYFORCECLOSETIME)
        {
            if (0 === t && 0 === i) return !0;
            var e = TimeUtil_1.TimeUtil.GetServerTime();
            if (t <= e)
            {
                if (0 === i) return !0;
                if (e <= i) return !0
            }
        }
        return !1
    }
    zud(t)
    {
        switch (t)
        {
            case Protocol_1.Aki.Protocol.OS_.Proto_TimeLimited:
                this.Bel = 0;
                break;
            case Protocol_1.Aki.Protocol.OS_.Proto_Permanent:
                this.Bel = 1;
                break;
            case Protocol_1.Aki.Protocol.OS_.Proto_LimitToPermanent:
                this.Bel = this.CheckIfInLimitTime() ? 0 : 1;
                break;
            default:
                this.Bel = 0
        }
    }
    GetPreviewReward(t)
    {
        var i = [];
        let e = t ?? 0;
        if (0 !== (e = void 0 === t ? 1 === this.TimeType ? this.LocalConfig.PermanentPreviewDrop : this.LocalConfig.PreviewDrop : e))
        {
            t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e)?.DropPreview;
            if (t)
                for (var [s, r] of t)
                {
                    s = [
                    {
                        IncId: 0,
                        ItemId: s
                    }, r];
                    i.push(s)
                }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 28, "找不到奖励配置", ["id", e])
        }
        return i
    }
    GetTitle()
    {
        return void 0 === this.LocalConfig ? "" : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.LocalConfig.Title) ?? ""
    }
    GetTitleTextId()
    {
        return void 0 === this.LocalConfig ? "" : this.LocalConfig.Title
    }
    GetHelpId()
    {
        return this.LocalConfig.HelpId
    }
    IsUnLock()
    {
        return !!this.P4e
    }
    CanPreOpen()
    {
        return !!this.IsUnLock() || this.Dk_
    }
    HasPreOpenCondition()
    {
        return 0 < this.Bk_
    }
    GetPreGuideQuestFinishState()
    {
        var i = this.B4e;
        e = i.length;
        for (let t = 0; t < e; t++)
            if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i[t]) < Protocol_1.Aki.Protocol.hTs.a3_) return !1;
        return !!this.P4e
    }
    GetUnFinishPreGuideQuestId()
    {
        var i = this.B4e;
        e = i.length;
        for (let t = 0; t < e; t++)
            if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i[t]) < Protocol_1.Aki.Protocol.hTs.a3_) return i[t];
        return 0
    }
    GetPreShowGuideQuestName()
    {
        var i = new StringBuilder_1.StringBuilder;
        e = new Array;
        s = this.B4e;
        let r = s.length;
        for (let t = 0; t < r; t++) ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(s[0]) || e.push(s[t]);
        r = e.length;
        for (let t = 0; t < r; t++)
        {
            var h = PublicUtil_1.PublicUtil.GetConfigTextByKey(ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e[t]).TidName);
            i.Append(h), t !== r - 1 && i.Append(",")
        }
        return i.ToString()
    }
    GetPreGuideQuestIds()
    {
        return this.B4e
    }
    SetIfFirstOpen(t)
    {
        this.x4e = t
    }
    GetIfFirstOpen()
    {
        return this.x4e
    }
    SetFirstOpenFalse()
    {
        this.x4e && (this.OnSetFirstOpenFalse(); this.x4e = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.FFe))
    }
    CheckIfShowTabTime()
    {
        return this.OpenType !== Protocol_1.Aki.Protocol.OS_.Proto_Permanent && this.OpenType !== Protocol_1.Aki.Protocol.OS_.Proto_LimitToPermanent && !!this.CheckIfInOpenTime() && this.LocalConfig.ShowTabTime
    }
    OnSetFirstOpenFalse()
    {}
    GetExDataFinishShowState()
    {
        return !1
    }
    GetExDataRedPointShowState()
    {
        return !1
    }
    ForceClose()
    {
        this.WFe = ACTIVITYFORCECLOSETIME;
        this.EndOpenTimeInternal = ACTIVITYFORCECLOSETIME;
        this.U4e = ACTIVITYFORCECLOSETIME;
        this.EndShowTimeInternal = ACTIVITYFORCECLOSETIME, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.FFe)
    }
    ActivityClose()
    {
        this.OnActivityClose()
    }
    OnActivityClose()
    {}
    RegisterEvents()
    {
        this.n$S || (this.n$S = !0; this.OnAddEvents())
    }
    UnRegisterEvents()
    {
        this.n$S && (this.n$S = !1; this.OnRemoveEvents())
    }
    Init(t)
    {
        this.FFe = t.s5n;
        this.R4e = t.h5n;
        this.LocalConfig = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(this.FFe);
        this.LocalConfig && (this.b4e = this.LocalConfig.PreConditionGroupId; this.Bk_ = this.LocalConfig.PreOpenCondition; this.B4e = this.LocalConfig.PreShowGuideQuest), ModelManager_1.ModelManager.QuestNewModel.SetActivityQuestData(this.FFe; this.B4e ?? []);
        this.U4e = Number(MathUtils_1.MathUtils.LongToBigInt(t.wps));
        this.EndShowTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.xps));
        this.WFe = Number(MathUtils_1.MathUtils.LongToBigInt(t.Pps));
        this.EndOpenTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.Ups));
        this.BeginLimitTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.CPs));
        this.EndLimitTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.gPs));
        this.BeginRewardTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.umd));
        this.EndRewardTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.cmd));
        this.P4e = t.K6n;
        this.Dk_ = t.lk_;
        this.x4e = t.qps;
        this._8a = t.qS_;
        this.Yud = t.OS_;
        this.zud(t.OS_);
        this.OnInit(t);
        this.RegisterEvents()
    }
    Phrase(t)
    {
        this.U4e = Number(MathUtils_1.MathUtils.LongToBigInt(t.wps));
        this.EndShowTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.xps));
        this.WFe = Number(MathUtils_1.MathUtils.LongToBigInt(t.Pps));
        this.EndOpenTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.Ups));
        this.BeginLimitTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.CPs));
        this.EndLimitTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.gPs));
        this.BeginRewardTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.umd));
        this.EndRewardTimeInternal = Number(MathUtils_1.MathUtils.LongToBigInt(t.cmd));
        this.P4e = t.K6n;
        this.Dk_ = t.lk_;
        this.x4e = t.qps;
        this._8a = t.qS_;
        this.Yud = t.OS_;
        this.zud(t.OS_);
        var i = new StringBuilder_1.StringBuilder;
        i.Append(t.s5n), i.Append("_"), i.Append(this.WFe);
        this.q4e = i.ToString();
        this.CheckIfInShowTime() && this.RegisterEvents();
        this.PhraseEx(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 38, "活动数据刷新", ["Id";
this.FFe], ["Type";
this.R4e], ["IsUnlock";
this.P4e], ["ShowTime", [this.U4e;
this.EndShowTimeInternal]], ["OpenTime", [this.WFe;
this.EndOpenTimeInternal]], ["HasRedDot";
this.RedPointShowState]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.FFe);
        this.zKy()
    }
    zKy()
    {
        var t = this.FinishSinkState;
        t && !this.YKy && ModelManager_1.ModelManager.ActivityModel?.SendActivityFinishSinkLogData(this);
        this.YKy = t
    }
    OnAddEvents()
    {}
    OnRemoveEvents()
    {}
    OnInit(t)
    {}
    PhraseEx(t)
    {}
    NeedSelfControlFirstRedPoint()
    {
        return !1
    }
}
exports.ActivityBaseData = ActivityBaseData;
class ActivityExData
{
    constructor(t)
    {
        this.ActivityId = 0;
        this.ActivityId = t
    }
    GetActivityId()
    {
        return this.ActivityId
    }
    RefreshActivityRedPoint()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
}
exports.ActivityExData = ActivityExData;
class ActivityCacheData
{
    constructor()
    {
        this.Key = 0;
        this.Value = 0
    }
}
exports.ActivityCacheData = ActivityCacheData;
//# sourceMappingURL=ActivityData.js.map
