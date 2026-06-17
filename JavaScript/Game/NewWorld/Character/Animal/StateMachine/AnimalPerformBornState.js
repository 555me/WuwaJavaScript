"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnimalPerformBornState = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    AnimalPerformStateBase_1 = require("./AnimalPerformStateBase"),
    DEFAULT_BLEND_OUT_TIME = .5;
class AnimalBornMontageInfo {
    constructor() {
        this.Start = void 0, this.Loop = void 0, this.Branch = void 0, this.End = void 0, this.BranchList =
            new Array, this.StartPath = "", this.LoopPath = "", this.EndPath = "", this.BranchPath = "", this
            .BranchLoadedCount = 0, this.BranchPathList = new Array, this.StartReady = !1, this.LoopReady = !1, this
            .BranchReady = !1, this.EndReady = !1
    }
    Init(t) {
        this.StartPath = this.IsPathValid(t.MontageStart) ? t.MontageStart : "", this.LoopPath = this.IsPathValid(t
                .MontageLoop) ? t.MontageLoop : "", this.EndPath = this.IsPathValid(t.MontageEnd) ? t.MontageEnd :
            "", this.IsPathValid(t.MontageBranch1) && this.BranchPathList.push(t.MontageBranch1), this.IsPathValid(t
                .MontageBranch2) && this.BranchPathList.push(t.MontageBranch2), this.IsPathValid(t
            .MontageBranch3) && this.BranchPathList.push(t.MontageBranch3), this.IsPathValid(t.MontageBranch4) &&
            this.BranchPathList.push(t.MontageBranch4)
    }
    IsPathValid(t) {
        return !(!t || "" === t || "None" === t)
    }
    IsAssetReady() {
        return this.StartReady && this.LoopReady && this.BranchReady && this.EndReady
    }
    IsConfigValid() {
        var t = !(!this.StartPath || "" === this.StartPath || "None" === this.StartPath),
            i = !(!this.LoopPath || "" === this.LoopPath || "None" === this.LoopPath);
        return t || i
    }
    GetStartMontage() {
        return this.Start?.IsValid() ? this.Start : this.Loop
    }
}
class AnimalPerformBornState extends AnimalPerformStateBase_1.AnimalPerformStateBase {
    constructor() {
        super(...arguments), this.PerformComp = void 0, this.TagComp = void 0, this.AnimComp = void 0, this
            .CreatureData = void 0, this.BornMontageInfo = void 0, this.BornMontagePhase = 0, this.TimerHandle =
            void 0, this.BornEndMontageCallback = void 0, this.OnStartSectionFinished = (t, i) => {
                this.BornMontageInfo && this.BornMontageInfo.Start === t && this.PerformComp?.Valid && (this
                    .AnimComp?.MainAnimInstance?.OnMontageEnded.Remove(this.OnStartSectionFinished), 1 !==
                    this.BornMontagePhase || (this.TimerHandle && TimerSystem_1.TimerSystem.Remove(this
                        .TimerHandle), this.TimerHandle = void 0, this.TryPlayBornMontageLoop()) || this
                    .FinishBornPerformance())
            }, this.OnLoopSectionFinished = (t, i) => {
                this.BornMontageInfo && this.BornMontageInfo.Loop === t && this.PerformComp?.Valid && (this
                    .AnimComp?.MainAnimInstance?.OnMontageEnded.Remove(this.OnLoopSectionFinished), 2 !==
                    this.BornMontagePhase || (this.TimerHandle && TimerSystem_1.TimerSystem.Remove(this
                        .TimerHandle), this.TimerHandle = void 0, this.TryPlayBornMontageBranch()) || this
                    .FinishBornPerformance())
            }, this.OnBranchSectionFinished = (t, i) => {
                this.BornMontageInfo && this.BornMontageInfo.Branch === t && this.PerformComp?.Valid && (this
                    .AnimComp?.MainAnimInstance?.OnMontageEnded.Remove(this.OnBranchSectionFinished), 3 !==
                    this.BornMontagePhase || (this.TimerHandle && TimerSystem_1.TimerSystem.Remove(this
                        .TimerHandle), this.TimerHandle = void 0, this.TryPlayBornMontageLoop()) || this
                    .FinishBornPerformance())
            }, this.OnEndSectionFinished = (t, i) => {
                this.BornMontageInfo && this.BornMontageInfo.End === t && (this.BornEndMontageCallback?.(), this
                    .PerformComp?.Valid) && (this.AnimComp?.MainAnimInstance?.OnMontageEnded.Remove(this
                    .OnEndSectionFinished), 4 === this.BornMontagePhase) && (this.TimerHandle &&
                    TimerSystem_1.TimerSystem.Remove(this.TimerHandle), this.TimerHandle = void 0, this
                    .FinishBornPerformance())
            }
    }
    OnStart() {
        this.PerformComp = this.Owner?.GetComponent(51), this.TagComp = this.Owner?.GetComponent(221), this
            .AnimComp = this.Owner?.GetComponent(191), this.CreatureData = this.Owner?.GetComponent(0), this
            .PerformComp && this.TagComp && (this.TagComp.AddTag(1713932038), this.InitBornMontageInfo(), this
                .BornMontageInfo || this.FinishBornPerformance())
    }
    OnExit(t) {
        this.TagComp.AddTag(1900394806), this.TagComp.RemoveTag(1713932038), this.AbortBornMontage(), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Animal", 50, "[AnimBornState] 停止播放出生表现", ["PbDataId", this
                .CreatureData?.GetPbDataId()
            ], ["NextState", t])
    }
    InitBornMontageInfo() {
        if (this.TagComp?.HasTag(-252159923)) {
            var t = this.CreatureData?.GetModelConfig()
                ?.蓝图.ToAssetPathName();
            if (t && !(t.length < 2)) {
                t = t.slice(0, -2), t = ConfigManager_1.ConfigManager.AnimalStandbyMontageConfig
                    .GetAnimalStandbyMontageData(t);
                if (t && t.length) {
                    for (const s of t) {
                        var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s.Tag);
                        if (this.TagComp?.HasTag(i)) {
                            i = new AnimalBornMontageInfo;
                            i.Init(s), i.IsConfigValid() && (this.BornMontageInfo = i);
                            break
                        }
                    }
                    this.BornMontageInfo && (this.TryLoadBornMontageAsset(this.BornMontageInfo.StartPath, 1),
                        this.TryLoadBornMontageAsset(this.BornMontageInfo.LoopPath, 2), this
                        .TryLoadBornMontageAsset(this.BornMontageInfo.EndPath, 4), this
                        .TryLoadBornBranchMontageAssets(this.BornMontageInfo.BranchPathList))
                }
            }
        }
    }
    TryLoadBornMontageAsset(t, s) {
        t && "" !== t && "None" !== t ? ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage, (t, i) => {
            this.MarkAssetLoadedComplete(t, s), this.WaitAssetLoadedComplete()
        }) : (this.MarkAssetLoadedComplete(void 0, s), this.WaitAssetLoadedComplete())
    }
    TryLoadBornBranchMontageAssets(s) {
        if (s.length)
            for (const t of s) "" === t || "None" === t ? (this.BornMontageInfo.BranchLoadedCount++, this
                .BornMontageInfo.BranchLoadedCount === s.length && (this.MarkAssetLoadedComplete(void 0, 3),
                    this.WaitAssetLoadedComplete())) : ResourceSystem_1.ResourceSystem.LoadAsync(t, UE
                .AnimMontage, (t, i) => {
                    this.BornMontageInfo && (this.BornMontageInfo.BranchLoadedCount++, t?.IsValid() && this
                        .BornMontageInfo.BranchList.push(t), this.BornMontageInfo.BranchLoadedCount ===
                        s.length) && (this.MarkAssetLoadedComplete(t, 3), this
                    .WaitAssetLoadedComplete())
                })
    }
    MarkAssetLoadedComplete(t, i) {
        switch (i) {
            case 1:
                this.BornMontageInfo.Start = t, this.BornMontageInfo.StartReady = !0;
                break;
            case 2:
                this.BornMontageInfo.Loop = t, this.BornMontageInfo.LoopReady = !0;
                break;
            case 3:
                this.BornMontageInfo.BranchReady = !0;
                break;
            case 4:
                this.BornMontageInfo.End = t, this.BornMontageInfo.EndReady = !0
        }
    }
    WaitAssetLoadedComplete() {
        !this.BornMontageInfo?.IsAssetReady() || this.TryPlayBornMontageStart() || this
        .TryPlayBornMontageLoop() || this.FinishBornPerformance()
    }
    TryPlayBornMontageStart() {
        return 5 !== this.BornMontagePhase && 4 !== this.BornMontagePhase && !!this.BornMontageInfo?.Start
            ?.IsValid() && (this.BornMontagePhase = 1, this.PlayBornMontage(this.BornMontageInfo.Start, 0, this
                .OnStartSectionFinished), !0)
    }
    TryPlayBornMontageLoop() {
        var t, i;
        return 5 !== this.BornMontagePhase && 4 !== this.BornMontagePhase && !!this.BornMontageInfo?.Loop
            ?.IsValid() && (this.BornMontagePhase = 2, !!this.BornMontageInfo?.BranchList.length ? (t = this
                    .BornMontageInfo.Loop.SequenceLength, i = Math.min(1, Math.floor(15 / t)), this
                    .PlayBornMontage(this.BornMontageInfo.Loop, i * t, this.OnLoopSectionFinished)) : this
                .PlayBornMontage(this.BornMontageInfo.Loop, -1, this.OnLoopSectionFinished), !0)
    }
    TryPlayBornMontageBranch() {
        var t;
        return 5 !== this.BornMontagePhase && 4 !== this.BornMontagePhase && !!this.BornMontageInfo?.BranchList
            .length && (t = this.BornMontageInfo.BranchList.length, t = Math.floor(MathUtils_1.MathUtils
                    .GetRandomRange(0, t)), this.BornMontageInfo.Branch = this.BornMontageInfo.BranchList[t], !!
                this.BornMontageInfo?.Branch?.IsValid()) && (this.BornMontagePhase = 3, this.PlayBornMontage(
                this.BornMontageInfo.Branch, 0, this.OnBranchSectionFinished), !0)
    }
    TryPlayBornMontageEnd(t) {
        return 5 !== this.BornMontagePhase && 4 !== this.BornMontagePhase && (this.BornEndMontageCallback = t,
            this.BornMontageInfo?.End?.IsValid() ? (this.BornMontagePhase = 4, this.PlayBornMontage(this
                .BornMontageInfo.End, 0, this.OnEndSectionFinished), !0) : (this.OnEndSectionFinished(this
                .BornMontageInfo?.End, !1), !1))
    }
    InterruptBornPerformance(t) {
        this.TryPlayBornMontageEnd(t) || (this.AbortBornMontage() ? TimerSystem_1.TimerSystem.Delay(t,
            DEFAULT_BLEND_OUT_TIME * MathUtils_1.MathUtils.SecondToMillisecond) : t())
    }
    FinishBornPerformance() {
        0 === this.StateMachine.CurrentState && (this.AbortBornMontage(), this.BornMontagePhase = 5, this
            .StateMachine.Switch(1), this.AnimalEcologicalInterface.StateMachineInitializationComplete())
    }
    AbortBornMontage() {
        if (!this.BornMontageInfo) return !1;
        if (5 === this.BornMontagePhase) return !1;
        let t = void 0;
        switch (this.BornMontagePhase) {
            case 1:
                t = this.BornMontageInfo.Start;
                break;
            case 2:
                t = this.BornMontageInfo.Loop;
                break;
            case 3:
                t = this.BornMontageInfo.Branch;
                break;
            case 4:
                t = this.BornMontageInfo.End
        }
        return this.BornMontagePhase = 5, !!t?.IsValid() && (this.AnimComp?.MainAnimInstance?.Montage_Stop(
            DEFAULT_BLEND_OUT_TIME, t), !0)
    }
    PlayBornMontage(t, i, s) {
        this.AnimComp?.MainAnimInstance?.Montage_Play(t), this.AnimComp?.MainAnimInstance?.OnMontageEnded.Add(
            s), this.AnimComp?.MainAnimInstance?.Montage_SetNextSection(CharacterNameDefines_1
                .CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines
                .DEFAULT_SECTION_NAME, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Animal", 50,
                "[AnimBornState] 开始播放出生表现", ["PbDataId", this.CreatureData?.GetPbDataId()], ["Montage", t
                    .GetName()
                ], ["Time", i || t.SequenceLength]), this.TimerHandle && TimerSystem_1.TimerSystem.Remove(this
                .TimerHandle), this.TimerHandle = void 0, -1 !== i && (i = (i = i || t.SequenceLength) <
                DEFAULT_BLEND_OUT_TIME ? i : i - DEFAULT_BLEND_OUT_TIME, this.TimerHandle = TimerSystem_1
                .TimerSystem.Delay(() => {
                    s(t, !1)
                }, i * MathUtils_1.MathUtils.SecondToMillisecond))
    }
}
exports.AnimalPerformBornState = AnimalPerformBornState;
//# sourceMappingURL=AnimalPerformBornState.js.map
