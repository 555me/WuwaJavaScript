"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffMainAnalysisCluePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    SheriffMainAnalysisClueItem_1 = require("./SheriffMainAnalysisClueItem");
class SheriffMainAnalysisCluePanel extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.ClueState = 0, this.Proxy = void 0, this.ClueItemList = [], this
            .QuestionAnalysisConfig = void 0, this.DialogPanel = void 0, this.TalkList = [], this.CurTalkIndex =
            0, this.Olf = () => {
                var i;
                this.CurTalkIndex < this.TalkList.length ? (this.DialogPanel.RefreshDialogText(this.TalkList[
                    this.CurTalkIndex]), this.CurTalkIndex++) : 1 === this.ClueState ? (this.ClueState = 2,
                    this.MT0(this.QuestionAnalysisConfig.ResultDesc), this.CurTalkIndex = 0, this
                    .DialogPanel.RefreshNextBtnText(void 0 !== this.QuestionAnalysisConfig?.EndingId), this
                    .DialogPanel.RefreshDialogPanel(2), i = this.Proxy.GetCurQuestionIndex(), i = this.Proxy
                    .GetQuestionIdByIndex(i), this.DialogPanel.RefreshTitleText(
                        `ReasoningQuestion_${i}_QuestionDesc`), this.Proxy.SetConclusionKey(this.TalkList[
                        this.CurTalkIndex]), this.DialogPanel.RefreshDialogText(this.TalkList[this
                        .CurTalkIndex])) : this.ClueState
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Proxy = this.ExtraParams;
        var i = new SheriffMainAnalysisClueItem_1.SheriffMainAnalysisClueItem,
            e = new SheriffMainAnalysisClueItem_1.SheriffMainAnalysisClueItem,
            s = new SheriffMainAnalysisClueItem_1.SheriffMainAnalysisClueItem,
            t = (this.ClueItemList.push(i, e, s), []);
        t.push(i.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), t.push(e.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), t.push(s.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), this.DialogPanel = new SheriffMainAnalysisClueDialogPanel(this.Proxy), this
            .DialogPanel.RefreshDialogCallback = this.Olf, t.push(this.DialogPanel.CreateThenShowByActorAsync(
                this.GetItem(3)
                .GetOwner())), await Promise.all(t)
    }
    OnBeforeShow() {
        var i = this.Proxy.GetCurQuestionIndex(),
            e = this.Proxy.GetClueRecords(i);
        for (let i = 0; i < e.length; i++) this.ClueItemList[i].Refresh(e[i]);
        for (let i = e.length; i < 3; i++) this.ClueItemList[i].Refresh(void 0);
        this.RefreshClueState(), this.RefreshDialogPanel(), this.Olf(), this.LogReport()
    }
    LogReport() {
        var i = new LogReportDefine_1.SheriffReasoningCompleteEvent,
            e = (i.i_quest_id = this.Proxy.GetAnomalyInfo()
                .AnomalyId, this.Proxy.GetCurQuestionIndex()),
            e = (i.i_question_id = this.Proxy.GetQuestionIdByIndex(e), i.i_result_id = 1 === this.ClueState ?
                0 : 1, this.Proxy.GetClueRecords(e));
        i.o_clue_id = e, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
    RefreshClueState() {
        this.QuestionAnalysisConfig = void 0;
        var i = this.Proxy.GetCurQuestionIndex(),
            e = this.Proxy.GetQuestionIdByIndex(i),
            s = this.Proxy.GetQuestionConfig(e);
        const t = this.Proxy.GetClueRecords(i);
        for (const h of s.ResultConfigs)
            if (h.ClueCombination.every(i => t.includes(i))) {
                this.QuestionAnalysisConfig = h;
                break
            } this.QuestionAnalysisConfig ? (this.ClueState = 1, this.MT0(this.QuestionAnalysisConfig
            .ReasoningStateId), (this.QuestionAnalysisConfig.NextQuestionId || this
            .QuestionAnalysisConfig.EndingId) && this.DialogPanel.SetNextQuestionIdOrEnding(this
            .QuestionAnalysisConfig)) : (this.ClueState = 0, this.Proxy.SetFailureCount(), i =
            ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(e), this.MT0(i.FailResultDesc))
    }
    MT0(i) {
        this.CurTalkIndex = 0, this.TalkList.length = 0;
        for (const e of ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i[0], Number(i[1]), Number(
                i[2])))
            if ("ShowTalk" === e.Name)
                for (const s of e.Params.TalkItems) this.TalkList.push(s.TidTalk ?? "")
    }
    RefreshDialogPanel() {
        var i;
        1 !== this.ClueState && (i = this.Proxy.GetCurQuestionIndex(), i = this.Proxy.GetQuestionIdByIndex(i),
                this.DialogPanel.RefreshTitleText(`ReasoningQuestion_${i}_QuestionDesc`)), this.DialogPanel
            .RefreshDialogPanel(this.ClueState)
    }
}
exports.SheriffMainAnalysisCluePanel = SheriffMainAnalysisCluePanel;
class SheriffMainAnalysisClueDialogPanel extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Proxy = i, this.RefreshDialogCallback = void 0, this.NextBtn = void 0, this
            .QuestionConfig = void 0, this.LevelSequencePlayer = void 0, this.Ko1 = () => {
                this.Proxy.DoAfterAnalysisClueLogic(!0)
            }, this.Xo1 = () => {
                this.Proxy.DoAfterAnalysisClueLogic(!1, this.QuestionConfig)
            }, this.ET0 = () => {
                this.RefreshDialogCallback?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UISprite]
        ], this.BtnBindInfo = [
            [6, this.Ko1],
            [1, this.ET0]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.NextBtn =
            new ButtonItem_1.ButtonItem(this.GetItem(7)), this.NextBtn.SetFunction(this.Xo1);
        var i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        2 !== i && (i = 1 === i ? "T_SkyEyeRoleMale" : "T_SkyEyeRoleFemale", i = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(i), this.SetTextureByPath(i, this.GetTexture(0)))
    }
    RefreshTitleText(i) {
        this.GetText(3)
            .ShowTextNew(i)
    }
    RefreshDialogText(i) {
        this.GetText(4)
            .ShowTextNew(i)
    }
    RefreshDialogPanel(i) {
        this.GetSprite(8)
            .SetUIActive(1 === i), this.GetItem(2)
            .SetUIActive(1 !== i), this.GetItem(5)
            .SetUIActive(1 !== i), this.NextBtn?.SetUiActive(2 === i), 2 === i ? UiManager_1.UiManager.OpenView(
                "SheriffAnalysisResultPop", !0) : this.LevelSequencePlayer.PlayLevelSequenceByName("Start")
    }
    RefreshNextBtnText(i) {
        this.NextBtn.SetLocalTextNew(i ? "Inference_Desc_21" : "Inference_Desc_12")
    }
    SetNextQuestionIdOrEnding(i) {
        this.QuestionConfig = i
    }
}
//# sourceMappingURL=SheriffMainAnalysisCluePanel.js.map
