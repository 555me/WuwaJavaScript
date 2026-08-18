"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ControllerWithAssistantBase_1 = require("../../GeneralLogicTree/ControllerAssistant/ControllerWithAssistantBase");
ActorAssistant_1 = require("./Assistant/ActorAssistant");
CameraAssistant_1 = require("./Assistant/CameraAssistant");
FlowAssistant_1 = require("./Assistant/FlowAssistant");
FunctionAssistant_1 = require("./Assistant/FunctionAssistant");
RenderAssistant_1 = require("./Assistant/RenderAssistant");
SequenceAssistant_1 = require("./Assistant/SequenceAssistant");
UiAssistant_1 = require("./Assistant/UiAssistant");
SeqNpcPerformStateManager_1 = require("./NpcPerformState/SeqNpcPerformStateManager");
SequenceDefine_1 = require("./SequenceDefine");
DEFAULT_WAIT_SUB_LEVEL_TIMEOUT_S = 10;
class SequenceController extends ControllerWithAssistantBase_1.ControllerWithAssistantBase
    {
        static OnInit()
        {
            var t = super.OnInit();
            return this.jio = ModelManager_1.ModelManager.SequenceModel, SequenceDefine_1.SequenceRenderSettings.SetupSequenceSetting(), t
        }
        static OnClear()
        {
            return this.jio = void 0, super.OnClear()
        }
        static OnTick(t)
        {
            0 < this.jio.DisableMotionBlurFrame && (this.jio.DisableMotionBlurFrame--; 0 === this.jio.DisableMotionBlurFrame) && this.Wio.SetMotionBlurState(!0), 0 < this.jio.BeginSwitchFrame && (this.jio.BeginSwitchFrame--; 0 === this.jio.BeginSwitchFrame) && (this.Kio ? (this.Kio.EndSwitchPose(), ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(this.jio.Config?.Path)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "SwitchPose 失败!"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 39, "SwitchPose 结束");
            this.FlushDialogueState();
            this.Xio && this.CheckSeqStreamingData()
        }
        static RegisterAssistant()
        {
            this.AddAssistant(0, new SequenceAssistant_1.SequenceAssistant);
            this.AddAssistant(1, new ActorAssistant_1.ActorAssistant);
            this.AddAssistant(2, new FunctionAssistant_1.FunctionAssistant);
            this.AddAssistant(3, new CameraAssistant_1.CameraAssistant);
            this.AddAssistant(4, new RenderAssistant_1.RenderAssistant);
            this.AddAssistant(5, new FlowAssistant_1.FlowAssistant);
            this.AddAssistant(6, new UiAssistant_1.UiAssistant)
        }
        static get Qio()
        {
            return this.Assistants.get(0)
        }
        static get Kio()
        {
            return this.Assistants.get(1)
        }
        static get $io()
        {
            return this.Assistants.get(2)
        }
        static get Yio()
        {
            return this.Assistants.get(3)
        }
        static get Wio()
        {
            return this.Assistants.get(4)
        }
        static get Jio()
        {
            return this.Assistants.get(5)
        }
        static get zio()
        {
            return this.Assistants.get(6)
        }
        static Play(t, e, s; i = !0; r = !0; o = !1; a = 1; n = !1; h = !1)
        {
            this.jio.IsPlaying ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("重复播放剧情Sequence，当前一次只能播放一段"), s(!1)) : t ? (e && 0 < e.length ? this.Kio.PreLoadMouthAssetName = e : this.Kio.PreLoadMouthAssetName.length = 0; this.jio.Config = t; this.jio.IsViewTargetControl = i; this.jio.IsSubtitleUiUse = r; this.jio.IsWaitRenderData = o; this.jio.PlayRate = a; this.jio.IsSeamless = n; this.jio.IsControlEntity = h; this.jio.FinishCallback = s, t.SeqBlendAnim && ControllerHolder_1.ControllerHolder.PlotBlendController.SetupInfo(t.SeqBlendAnim, t.Path); this.un(t =>
            {
                this.jio.IsEnding || (t ? this.Zio(t =>
                {
                    this.jio.IsEnding || (t ? this.eoo(t =>
                    {
                        this.jio.IsEnding || (t ? this.too(t =>
                        {
                            this.jio.IsEnding || (t || this.ioo(); this.jio.Reset(); this.Bto(t))
                        }) : (this.ioo(); this.Bto(!1)))
                    }) : (this.ioo(); this.Bto(!1)))
                }) : (ControllerHolder_1.ControllerHolder.FlowController.LogError("资源加载失败，不播放Sequence"); this.ioo(); this.Bto(!1)))
            })) : (ControllerHolder_1.ControllerHolder.FlowController.LogError("播放剧情Sequence配置为空"), s(!1))
        }
        static LoadData(t, e)
        {
            this.jio.State = 1;
            this.jio.Config = t;
            this.Qio.LoadNecessaryData(e)
        }
        static ManualFinish()
        {
            0 === this.jio.State || 4 === this.jio.State || 5 === this.jio.State ? this.jio.FinishCallback = void 0 : (ModelManager_1.ModelManager.SequenceModel.IsSeamless = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情Sequence强制停止"); this.ioo(); this.jio.Reset())
        }
        static un(e)
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[剧情加载等待] Sequence加载-开始");
            var t = this.jio.Config.Path;
            if (!StringUtils_1.StringUtils.IsEmpty(t))
            {
                this.jio.State = 1;
                var t = this.zio.LoadPromise();
                s = this.Kio.BeginLoadMouthAssetPromise();
                const i = new CustomPromise_1.CustomPromise;
                r = new CustomPromise_1.CustomPromise;
                o = new CustomPromise_1.CustomPromise;
                this.iW0 = o;
                this.Qio.Load(t =>
                {
                    t ? (this.zio.PreloadUi(r); this.rW0(o); this.Kio.Load(t =>
                    {
                        t ? this.$io.Load(t =>
                        {
                            t ? this.jio.IsWaitRenderData ? (this.Xio = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "检查手动流送：开始检查完成"); this.CheckSeqStreamingData()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "检查手动流送：不检查完成"); this.CheckSeqStreamingData(); i.SetResult(!0)) : i.SetResult(!1)
                        }) : i.SetResult(!1)
                    })) : (ControllerHolder_1.ControllerHolder.FlowController.LogError("Sequence加载失败"); i.SetResult(!1); r.SetResult(!1); o.SetResult(!1))
                }), Promise.all([t, s, i.Promise, r.Promise, o.Promise]).then(t =>
                {
                    t = t[0] && t[1] && t[2] && t[3] && t[4];
                    this.iW0 === o && (this.iW0 = void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[剧情加载等待] Sequence加载-完成", ["result", t]), e(t)
                })
            }
        }
        static rW0(e)
        {
            var s = this.jio.SequenceData;
            if (s?.IsForceStreamSceneActor)
            {
                s = s.GeneratedData?.ActorRefs;
                if (s && 0 !== s.Num())
                {
                    const i = UE.KuroSequenceRuntimeFunctionLibrary.RequestActorExternalStreaming(GlobalData_1.GlobalData.World, s);
                    if (i)
                    {
                        this.jio.ForceStreamHandle = i;
                        s = s.Num();
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[剧情加载等待] 强制流送Actor-开始", ["count", s]);
                        let t = void 0;
                        const r = () =>
                        {
                            i.OnCompleted.Remove(r), t && TimerSystem_1.TimerSystem.Has(t) && TimerSystem_1.TimerSystem.Remove(t), e.IsPending() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[剧情加载等待] 强制流送Actor-完成", ["loaded";
i.GetLoadedCount()], ["requested";
i.GetRequestedCount()]); e.SetResult(!0))
                        };
                        i.OnCompleted.Add(r), 0 < this.oW0 && (t = TimerSystem_1.TimerSystem.Delay(() =>
                        {
                            t = void 0, e.IsPending() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[剧情加载等待] 强制流送Actor-超时", ["timeoutMs";
this.oW0], ["loaded";
i.GetLoadedCount()], ["requested";
i.GetRequestedCount()]); e.SetResult(!0))
                        }; this.oW0))
                    }
                    else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[剧情加载等待] 强制流送Actor跳过：非PartitionedWorld或子系统不可用");
                    e.SetResult(!0)
                }
                else e.SetResult(!0)
            }
            else e.SetResult(!0)
        }
        static Zio(s)
        {
            this.jio.State = 2;
            this.Jio.PreAllPlay();
            this.Qio.PreAllPlay();
            this.zio.PreAllPlay();
            const t = () =>
            {
                this.Kio.PreAllPlay(t =>
                {
                    const e = () =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 39, "[SequencePlay] 开始演出"), t ? (this.Wio.PreAllPlay(); this.Yio.PreAllPlay(); this.$io.PreAllPlay(), s(t)) : s(!1)
                    };
                    this.jio.ShouldDelayToNextFrame ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "[SequencePlay] 延迟播放"), TimerSystem_1.TimerSystem.Next(() =>
                    {
                        this.jio.TwiceAnimFlag = !0, e();
                        this.jio.TwiceAnimFlag = !1
                    })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "[SequencePlay] 直接播放"); this.jio.TwiceAnimFlag = !0, e(); this.jio.TwiceAnimFlag = !1)
                })
            };
            this.jio.SequenceData?.EnableStartTransformBlend ? this.Kio.StartTransformBlend(() =>
            {
                t()
            }) : t()
        }
        static eoo(t)
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotSequencePlay; this.jio.SequenceData.相机过渡时间);
            this.Kio.CheckHideBattleCharacter(), SeqNpcPerformStateManager_1.SeqNpcPerformStateManager.OnBattleCharacterHidden("演出隐藏实机角色后");
            this.jio.State = 3;
            this.ooo(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotSequenceStarted);
            ModelManager_1.ModelManager.PlotModel.SeamlessLockState = !1
        }
        static ooo(t)
        {
            this.Jio.PreEachPlay();
            this.Qio.PreEachPlay();
            this.Kio.PreEachPlay();
            this.Wio.PreEachPlay();
            this.Yio.PreEachPlay();
            this.Qio.Play(() =>
            {
                this.Wio.EachStop();
                this.Qio.EachStop();
                this.zio.EachStop();
                this.Jio.EachStop();
                this.Yio.EachStop();
                this.jio.IsFinish() ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotSequenceEnd), t(!0)) : this._T0(t)
            })
        }
        static async _T0(t)
        {
            var e = this.jio.NeedWaitSwitchSubLevelComplete;
            this.jio.NeedWaitSwitchSubLevelComplete = !1, e && (e = this.jio.Config, await this.uT0(), 3 !== this.jio.State || this.jio.Config !== e) || this.ooo(t)
        }
        static async uT0()
        {
            if (ModelManager_1.ModelManager.SubLevelLoadingModel?.LoadSubLevelPromise)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "Sequence间等待子关卡切换开始");
                const e = DEFAULT_WAIT_SUB_LEVEL_TIMEOUT_S;
                var t = e * CommonDefine_1.MILLIONSECOND_PER_SECOND;
                if (0 < t)
                {
                    const s = new CustomPromise_1.CustomPromise;
                    t = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 46, "Sequence间等待子关卡切换超时", ["timeoutS", e]);
                        s.SetResult(void 0)
                    }, t);
                    await Promise.race([ControllerHolder_1.ControllerHolder.PlotController.CheckSwitchSubLevel(), s.Promise]), t && TimerSystem_1.TimerSystem.Has(t) && TimerSystem_1.TimerSystem.Remove(t)
                }
                else await ControllerHolder_1.ControllerHolder.PlotController.CheckSwitchSubLevel();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "Sequence间等待子关卡切换完成")
            }
        }
        static too(e)
        {
            this.jio.State = 4;
            this.$io.AllStop();
            this.Wio.AllStop();
            this.Jio.AllStop();
            this.zio.AllStop();
            var t = this.Kio.AllStopPromise();
            s = this.Yio.AllStopPromise();
            this.Yio.AllStop(), Promise.all([t, s]).then(t =>
            {
                t ? (this.Qio.AllStop(); this.ioo(), e(!0)) : e(!1)
            })
        }
        static ioo()
        {
            if (!this.jio.IsEnding)
            {
                this.iW0 && (this.iW0.SetResult(!1); this.iW0 = void 0);
                this.jio.ForceStreamHandle && (this.jio.ForceStreamHandle.Cancel(); this.jio.ForceStreamHandle = void 0);
                this.jio.State = 5;
                this.Wio.End();
                this.Qio.End();
                this.Kio.End();
                this.zio.End();
                this.$io.End();
                this.Jio.End();
                this.Yio.End();
                var t = (0, puerts_1.$ref)(UE.NewArray(UE.KuroPostProcessVolume));
                e = (UE.GameplayStatics.GetAllActorsOfClass(GlobalData_1.GlobalData.World, UE.KuroPostProcessVolume.StaticClass(), t), (0, puerts_1.$unref)(t));
                s = e.Num();
                i = new UE.FName("SequencePostProcess");
                for (let t = 0; t < s; t++)
                {
                    var r = e.Get(t);
                    r.ActorHasTag(i) && (r.Settings = new UE.PostProcessSettings)
                }
                this.jio.State = 0
            }
        }
        static Bto(t)
        {
            var e;
            this.jio.FinishCallback && (e = this.jio.FinishCallback; this.jio.FinishCallback = void 0, e(t))
        }
        static get Event()
        {
            return this.zio.Event
        }
        static SelectOption(t, e)
        {
            this.zio.HandleSelectedOption(t, e)
        }
        static FinishSubtitle(t)
        {
            this.zio.HandlePlotSubtitleEnd(t, !0)
        }
        static JumpToNextSubtitleOrChildSeq()
        {
            this.Qio.JumpToNextSubtitleOrChildSeq()
        }
        static AccelerateToNextSubtitleOrChildSeq(t)
        {
            this.Qio.AccelerateToNextSubtitleOrChildSeq(t)
        }
        static ClearAccelerateCallback()
        {
            this.Qio.ClearAccelerateCallback()
        }
        static PauseSequence(t)
        {
            this.Qio.PauseSequence(t)
        }
        static ResumeSequence(t, e)
        {
            this.Qio.ResumeSequence(t, e)
        }
        static SetNextSequenceIndex(t)
        {
            this.Jio.SetNextSequenceIndex(t)
        }
        static CheckSeqStreamingData()
        {
            this.Wio.CheckSeqStreamingData() && this.Xio && (this.Xio.SetResult(!0); this.Xio = void 0)
        }
        static FlushDialogueState()
        {
            this.zio.TriggerAllSubtitle()
        }
        static TryApplyMouthAnim(t, e)
        {
            this.Kio.TryApplyMouthAnim(t, e)
        }
        static StopMouthAnim()
        {
            this.Kio ? this.Kio.StopMouthAnim() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 46, "StopMouthAnim失败;
                this.ActorAssistant为空 ")}static RunSequenceFrameEvents(t){this.$io.RunSequenceFrameEvents(t)}static TriggerCutChange(){this.jio.DisableMotionBlurFrame=2;
                this.Wio.SetMotionBlurState(!1); 0 === this.jio.Type && this.Qio.ReadNeedHidePlayer() && this.Kio.PlayerHide(); this.Yio.CalcPreloadLocation(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.InvalidSeveralFrameOcculusion 5"), GlobalData_1.GlobalData.IsSm5 && 1 === UE.KuroSequencePerformanceManager.GetPerformanceMode() && UE.KuroSequencePerformanceManager.GetShadowUpdateCVar() && this.Wio.CmdShadowUpdate()
            }
            static ShowLogo(t)
            {
                this.$io.ShowLogo(t)
            }
            static OpenUiView(t, e; s = !0; i = !1)
            {
                this.$io.OpenBackgroundImage(t, e, s, i)
            }
            static OpenUiViewForArray(t, e; s = !1)
            {
                this.$io.OpenBackgroundImageInArray(t, e, s)
            }
            static PlayUiLevelSequence(t)
            {
                this.$io.PlayUiLevelSequence(t)
            }
            static CloseUiView()
            {
                this.$io.CloseBackgroundImage()
            }
            static PlaySpineAnim(t; e = !0)
            {
                this.$io.PlaySpineAnim(t, e)
            }
            static PlaySpineAnimInArray(t)
            {
                this.$io.PlaySpineAnimInArray(t)
            }
            static CloseSpineAnim(t)
            {
                this.$io.CloseSpineAnimation(t)
            }
            static CloseSpineAnimInArray(t)
            {
                this.$io.CloseSpineAnimationInArray(t)
            }
            static DisableMotionBlurAwhile()
            {
                this.jio.DisableMotionBlurFrame = 2;
                this.Wio.SetMotionBlurState(!1)
            }
            static AdditionSeqPlay(t, e, s, i)
            {
                this.$io.AdditionSeqPlay(t, e, s, i)
            }
            static AdditionSeqEnd()
            {
                this.$io.AdditionSeqEnd()
            }
            static EnableCameraShake(t, e)
            {
                t ? this.Yio.StartCameraShake(e) : this.Yio.StopCameraShake(e)
            }
            static GetCurrentSequenceDebugInfo()
            {
                var t;
                e = this.jio.GetCurrentSequence();
                return e ? (t = this.jio.CurLevelSeqActor?.SequencePlayer?.GetCurrentTime().Time.FrameNumber.Value ?? 0; e.GetName() + "  Frame: " + t) : ""
            }
        }(exports.SequenceController = SequenceController).IsTickEvenPausedInternal = !0;
        SequenceController.Xio = void 0;
        SequenceController.iW0 = void 0;
        SequenceController.jio = void 0;
        SequenceController.oW0 = DEFAULT_WAIT_SUB_LEVEL_TIMEOUT_S * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        SequenceController.GmForceCollectExtraTexture = !1;
        //# sourceMappingURL=SequenceController.js.map
