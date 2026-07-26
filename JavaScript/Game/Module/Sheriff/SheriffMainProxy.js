"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainProxy = void 0;
const Log_1 = require("../../../Core/Common/Log");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
class SheriffMainProxy
{
    constructor(t)
    {
        this.GameplayId = t;
        this.OnClueRecordsCallback = void 0;
        this.OnAnalysisClueEndCallback = void 0;
        this.OnBackFromDetailClueCallback = void 0;
        this.OnCheckClueDetailCallback = void 0;
        this.OnConclusionInfoCallback = void 0;
        this.OnGameplayAllEndCallback = void 0;
        this.OnClueHintStateChangeCallback = void 0;
        this.OnClickedReplayDialog = void 0;
        this.OnRefreshHintButton = void 0;
        this.CurrentClickedClueIndex = 0;
        this.BackFromDetailClue = !1;
        this.CurQuestionIndex = 0;
        this.QuestionCount = 0;
        this.NeedRemainHoverItem = !1;
        this.GamepadHoverIndex = -1;
        this.ConfirmClueIndex = -1;
        this.QuestionIds = [];
        this.QuestionConfigRecord = new Map;
        this.ClueRecordsMap = new Map;
        this.AnomalyInfo = void 0;
        this.ConclusionKeyMap = new Map;
        this.FirstQuestionId = 0;
        this.EndingConfigCache = void 0;
        this.FailureCountMap = new Map;
        this.NeedHintToggle = !1;
        t = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigByQuestionId(this.GameplayId);
        this.AnomalyInfo = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(t.Id)
    }
    InitData()
    {
        this.InitQuestionConfig()
    }
    InitGameDataOnBegin()
    {
        this.QuestionIds.length = 0;
        this.QuestionIds.push(this.FirstQuestionId);
        this.CurQuestionIndex = 0;
        this.ClueRecordsMap.clear();
        this.EndingConfigCache = void 0;
        this.BackFromDetailClue = !1;
        this.NeedHintToggle = !1
    }
    InitQuestionConfig()
    {
        var i = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionMainById(this.GameplayId);
        if (0 !== i.QuestionConfigs.length)
        {
            let t = 0;
            for (const s of JSON.parse(i.QuestionConfigs)) this.QuestionConfigRecord.set(s.QuestionId, s);
            0 === this.FirstQuestionId && (this.FirstQuestionId = s.QuestionId);
            0 === t && (t = s.QuestionId);
            for (; 0 !== t && this.QuestionCount < 10;)
            {
                var e = this.QuestionConfigRecord.get(t);
                if (!e)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 78, "SheriffQuestion questionConfig Error", ["id", t]);
                    break
                }
                if (this.QuestionCount++; 0 === e.ResultConfigs.length)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 78, "SheriffQuestion ResultConfigs Error", ["id", e.QuestionId]);
                    break
                }
                t = e.ResultConfigs[0].NextQuestionId ?? 0
            }
            10 < this.QuestionCount && Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 78, "SheriffQuestion Config Error, QuestionCount > 10")
        }
    }
    GetCurQuestionIndex()
    {
        return this.CurQuestionIndex
    }
    GetQuestionIdByIndex(t)
    {
        return this.QuestionIds[t]
    }
    GetQuestionDataLength()
    {
        return this.QuestionCount
    }
    GetClueRecords(t)
    {
        return this.ClueRecordsMap.get(t) ?? []
    }
    SetClueRecords(t, i)
    {
        this.ClueRecordsMap.set(t, i);
        this.OnClueRecordsCallback?.()
    }
    GetQuestionList()
    {
        return this.QuestionIds
    }
    ClickClueDetail(t)
    {
        this.NeedRemainHoverItem = !0;
        this.ConfirmClueIndex = this.GamepadHoverIndex;
        this.CurrentClickedClueIndex = t;
        this.OnCheckClueDetailCallback?.()
    }
    OnHoverClue(t)
    {
        this.GamepadHoverIndex = t
    }
    CloseClueDetail()
    {
        this.BackFromDetailClue = !0;
        this.OnBackFromDetailClueCallback?.()
    }
    GetAnomalyInfo()
    {
        return this.AnomalyInfo
    }
    GetCurrentClueLength()
    {
        var t = this.QuestionIds[this.CurQuestionIndex];
        return ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(t).NeedClueCount
    }
    SetConclusionKey(t)
    {
        var i = this.GetQuestionIdByIndex(this.CurQuestionIndex);
        this.ConclusionKeyMap.set(i, t)
    }
    GetConclusionKey(t)
    {
        return this.ConclusionKeyMap.get(t) ?? ""
    }
    GetQuestionConfig(t)
    {
        return this.QuestionConfigRecord.get(t)
    }
    GetBeforeDialogStateId()
    {
        var t = this.GetQuestionIdByIndex(this.CurQuestionIndex);
        return ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(t).EnterFlowStateId
    }
    DoAfterAnalysisClueLogic(t, i)
    {
        this.SetNeedHintToggle(!1), t ? (this.NeedRemainHoverItem = !0; this.ConfirmClueIndex = this.GamepadHoverIndex; this.ClueRecordsMap.delete(this.GetCurQuestionIndex()); this.OnAnalysisClueEndCallback?.(!1)) : void 0 !== i?.EndingId ? (this.EndingConfigCache = i; this.OnConclusionInfoCallback?.()) : (this.QuestionIds.push(i.NextQuestionId); this.CurQuestionIndex++; this.OnAnalysisClueEndCallback?.(!0))
    }
    RestartGameplay()
    {
        this.InitGameDataOnBegin();
        this.OnAnalysisClueEndCallback?.(!0)
    }
    CloseGameplay()
    {
        this.OnGameplayAllEndCallback?.()
    }
    ReplaySelectClueDialog()
    {
        this.OnClickedReplayDialog?.()
    }
    async RequestConfirm()
    {
        var t = this.EndingConfigCache.EndingId;
        i = this.EndingConfigCache.CaseProgressId;
        return await ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OnUiGameplayFinish(this.GameplayId, i, t)
    }
    CheckNeedHintButton()
    {
        var t = this.GetQuestionIdByIndex(this.GetCurQuestionIndex());
        i = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(t);
        t = (this.FailureCountMap.get(t) ?? 0) >= i.SoftPityCount;
        let e = !0;
        for (const s of i.SoftPityClueIds)
            if (!this.AnomalyInfo.ClueIds.includes(s))
            {
                e = !1;
                break
            } return t && e
    }
    SetFailureCount()
    {
        var t = this.GetQuestionIdByIndex(this.GetCurQuestionIndex());
        i = this.FailureCountMap.get(t) ?? 0;
        this.FailureCountMap.set(t, i + 1)
    }
    CheckNeedHintToggle()
    {
        return this.NeedHintToggle
    }
    SetNeedHintToggle(t)
    {
        this.NeedHintToggle = t
    }
    CheckIsHinting(t)
    {
        var i;
        return !(t <= 0 || !this.CheckNeedHintToggle()) && (i = this.GetQuestionIdByIndex(this.GetCurQuestionIndex()), ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(i).SoftPityClueIds.includes(t))
    }
    RefreshHintToggleState()
    {
        this.OnClueHintStateChangeCallback?.()
    }
    RefreshHintButtonEnable(t)
    {
        this.OnRefreshHintButton?.(t)
    }
}
exports.SheriffMainProxy = SheriffMainProxy;
//# sourceMappingURL=SheriffMainProxy.js.map
