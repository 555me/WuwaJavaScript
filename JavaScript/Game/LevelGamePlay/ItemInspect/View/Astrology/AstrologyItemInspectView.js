"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AstrologyItemInspectView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Info_1 = require("../../../../../Core/Common/Info");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
Queue_1 = require("../../../../../Core/Container/Queue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ExternalSourceSettingById_1 = require("../../../../../Core/Define/ConfigQuery/ExternalSourceSettingById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../Camera/CameraController");
PublicUtil_1 = require("../../../../Common/PublicUtil");
TimeUtil_1 = require("../../../../Common/TimeUtil");
Global_1 = require("../../../../Global");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../../../../Module/ConfirmBox/ConfirmBoxDefine");
PlotAudioModel_1 = require("../../../../Module/Plot/PlotAudioModel");
LguiUtil_1 = require("../../../../Module/Util/LguiUtil");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
ItemInspectViewBase_1 = require("../ItemInspectViewBase");
AstrologyDotView_1 = require("./AstrologyDotView");
AstrologyDragTargetView_1 = require("./AstrologyDragTargetView");
AstrologyLineView_1 = require("./AstrologyLineView");
AstrologyPointView_1 = require("./AstrologyPointView");
NEXT_PAGE_DELAY_TIME = 100;
MAX_LOAD_AUDIO_TIME = 3e3;
DEFAULT_TIP_SCROLL_HEIGHT = 174;
DEFAULT_DELAY_CHAR_NUM = 25;
DRAG_TARGET_UI_PATH = "/Game/Aki/UI/UIResources/UiFight/Prefabs/PlotQTE/UiItem_QteHollowBtnCheck.UiItem_QteHollowBtnCheck";
class ItemInspectTalkAudioPlayer
{
    constructor()
    {
        this.K2n = void 0;
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.Ybn = 0
    }
    Play(t)
    {
        t = t?.PlayVoice && t.TidTalk ? PlotAudioById_1.configPlotAudioById.GetConfig(t.TidTalk) : void 0;
        if (t)
        {
            var i = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(t.ExternalSourceSetting);
            if (i)
            {
                var e = (0, AudioSystem_1.parseAudioEventPath)(i.SubtitleEvent);
                if (e)
                {
                    const s = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t);
                    h = (this.Ybn++; this.Ybn);
                    this.lZi = AudioSystem_1.AudioSystem.PostEvent(e, void 0,
                    {
                        ExternalSourceName: i.SubtitleSrc,
                        ExternalSourceMediaName: s,
                        CallbackMask: 8,
                        CallbackHandler: (t, i) =>
                        {
                            h !== this.Ybn ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视，废弃的语音回调", ["id", h], ["mediaName", s], ["type", t]) : 0 === t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视，语音播放完毕", ["mediaName", s]); this.aZi(); this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE; this.Ybn++) : 3 === t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视，语音播放开始", ["mediaName", s], ["duration", i.Duration]); this.aZi())
                        }
                    });
                    this.K2n = TimerSystem_1.GameplayTimerSystem.Delay(() =>
                    {
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "物品检视，加载剧情音频超时");
                        this.Stop()
                    }, MAX_LOAD_AUDIO_TIME)
                }
            }
        }
    }
    Stop()
    {
        this.aZi();
        this.Ybn++;
        this.lZi !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0,
        {
            TransitionDuration: 0
        });
        this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    aZi()
    {
        TimerSystem_1.GameplayTimerSystem.Has(this.K2n) && TimerSystem_1.GameplayTimerSystem.Remove(this.K2n);
        this.K2n = void 0
    }
}
class AstrologyItemInspectView extends ItemInspectViewBase_1.ItemInspectViewBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this._zu = [];
        this.uzu = [];
        this.Ead = [];
        this.czu = !1;
        this.rFy = void 0;
        this.oFy = !1;
        this.nFy = !1;
        this.sFy = 0;
        this.aFy = !1;
        this.Iad = new Set;
        this.Tad = new Set;
        this.mzu = (0, puerts_1.$ref)(void 0);
        this.fzu = (0, puerts_1.$ref)(void 0);
        this.gzu = (0, puerts_1.$ref)(void 0);
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.cie = Rotator_1.Rotator.Create();
        this.Czu = Vector2D_1.Vector2D.Create();
        this.A$e = Vector2D_1.Vector2D.Create(1, -1);
        this.ZWc = Vector2D_1.Vector2D.Create();
        this.ZZu = !1;
        this.X7c = 0;
        this.Vjy = 0;
        this.Y7c = 0;
        this.z7c = void 0;
        this.J7c = void 0;
        this.Hjy = new Queue_1.Queue;
        this.jjy = new ItemInspectTalkAudioPlayer;
        this.vzu = void 0;
        this.bad = !1;
        this.$_d = !1;
        this.NMd = "";
        this.VMd = !1;
        this.X9d = void 0;
        this.M5g = 0;
        this.YEC = void 0;
        this.zEC = void 0;
        this.JEC = 0;
        this.ZEC = 1;
        this.eIC = void 0;
        this.tIC = 0;
        this.Rad = () =>
        {
            this.eQc(!1);
            this.GetButton(12).RootUIComp.SetUIActive(!1)
        };
        this.xzu = t =>
        {
            this.R_d(!1), ControllerHolder_1.ControllerHolder.ItemInspectController.InteractPoint(t, () =>
            {
                this.Mzu()
            })
        };
        this.w_d = () => this.bad && ControllerHolder_1.ControllerHolder.ItemInspectController.IsStageInteractionEnabled();
        this.Ezu = () =>
        {
            this.YEC?.IsValid() ? this.iIC(() =>
            {
                this.CloseMe(), ControllerHolder_1.ControllerHolder.ItemInspectController.FinishItemInspect(!0)
            }) : (this.CloseMe(), ControllerHolder_1.ControllerHolder.ItemInspectController.FinishItemInspect(!0))
        };
        this.Izu = () =>
        {
            this.ZZu || 0 === this.J7c.GetSelectorOffset() ? this.Tzu() : this.Z7c()
        };
        this.jtu = () =>
        {
            this.bad && (this.R_d(!1), ControllerHolder_1.ControllerHolder.ItemInspectController.ResetItemRotation(() =>
            {
                this.R_d(ControllerHolder_1.ControllerHolder.ItemInspectController.IsStageInteractionEnabled())
            }))
        };
        this.jMd = () =>
        {
            if (ModelManager_1.ModelManager.ItemInspectModel.CloseSkipConfirmBox) this.Ezu();
            else
            {
                const e = this.bad;
                this.R_d(!1);
                var t = () =>
                {
                    e && this.R_d(ControllerHolder_1.ControllerHolder.ItemInspectController.IsStageInteractionEnabled())
                };
                i = (this.VMd = !1, new ConfirmBoxDefine_1.ConfirmBoxDataNew(this.M5g));
                i.HasToggle = !0;
                i.ToggleText = this.NMd;
                i.SetToggleFunction(this.HMd), i.FunctionMap.set(0, t), i.FunctionMap.set(1, t), i.FunctionMap.set(2, () =>
                {
                    ModelManager_1.ModelManager.ItemInspectModel.CloseSkipConfirmBox = this.VMd;
                    this.Ezu()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
            }
        };
        this.HMd = t =>
        {
            this.VMd = t
        };
        this.Fbn = 0;
        this.Vbn = 0;
        this.Hbn = void 0;
        this.jbn = void 0;
        this.ojc = () =>
        {
            this.Kbn();
            var s = this.GetScrollView(17);
            if (s)
            {
                var h = this.GetText(15);
                o = h.GetTextRenderSize().Y;
                s = s.GetRootComponent();
                if (o <= this.Y7c) s.SetHeight(this.Y7c);
                else
                {
                    var r = h.GetRenderLineNum();
                    a = h.GetFontSpaceFinal().Y;
                    if (r <= 6) s.SetHeight(o + a);
                    else
                    {
                        let i = 0;
                        for (let t = 1; t <= 6; t++) i += h.GetRenderLineHeight(t) + a;
                        s.SetHeight(i);
                        o = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq;
                        let t = CommonParamById_1.configCommonParamById.GetIntConfig("PlotAutoScrollDelayCharNum") ?? DEFAULT_DELAY_CHAR_NUM;
                        var s = h.GetDisplayCharLength();
                        l = (t = s <= t ? h.GetRenderLineCharNum(0) : t) / o * MathUtils_1.MathUtils.SecondToMillisecond;
                        s = s - t;
                        let e = s;
                        1 < r && (e = s - h.GetRenderLineCharNum(0));
                        this.Fbn = e / o * MathUtils_1.MathUtils.SecondToMillisecond;
                        this.jbn = TimerSystem_1.TimerSystem.Delay(this.Xbn, l)
                    }
                }
            }
        };
        this.Xbn = () =>
        {
            this.Vbn = 0;
            this.Hbn = TimerSystem_1.TimerSystem.Forever(() =>
            {
                var t = this.Vbn / this.Fbn;
                this.GetScrollView(17)?.SetScrollProgress(t), 1 <= t && TimerSystem_1.TimerSystem.Has(this.Hbn) && TimerSystem_1.TimerSystem.Remove(this.Hbn);
                this.Vbn += 100
            }, 100)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [10, UE.UIText], [9, UE.UIText], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIText], [16, UE.UIText], [17, UE.UIScrollViewComponent], [18, UE.UIButtonComponent], [19, UE.UIButtonComponent], [20, UE.UIItem], [22, UE.UIItem], [21, UE.UIItem], [23, UE.UIText], [24, UE.UIText], [25, UE.UIItem]];
        this.BtnBindInfo = [[12;
this.Ezu], [14;
this.Izu], [18;
this.jtu], [19;
this.jMd]]
    }
    OnGetLoopAudioEvent()
    {
        var t = this.OpenParam.LoopAudioEvent;
        return void 0 !== t ? t : super.OnGetLoopAudioEvent()
    }
    async OnBeforeStartAsync()
    {
        var t = [this.GetItem(1);
this.GetItem(2);
this.GetItem(3);
this.GetItem(4)];
        i = this.GetItem(7);
        e = this.GetItem(8);
        s = (e.SetUIActive(!1); this.GetItem(5));
        h = this.GetItem(6);
        o = (h.SetUIActive(!1), []);
        for (const l of t)
        {
            var r = new AstrologyPointView_1.AstrologyPointView;
            r = (r.Init(this.Rad; this.xzu; this.w_d); this._zu.push(r), o.push(r.CreateByActorAsync(l.GetOwner())), LguiUtil_1.LguiUtil.CopyItem(e, i));
            a = new AstrologyLineView_1.AstrologyLineView;
            a = (this.Ead.push(a), o.push(a.CreateByActorAsync(r.GetOwner())), LguiUtil_1.LguiUtil.CopyItem(h, s));
            r = new AstrologyDotView_1.AstrologyDotView;
            this.uzu.push(r), o.push(r.CreateByActorAsync(a.GetOwner()))
        }
        await Promise.all(o)
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.NMd = ConfigManager_1.ConfigManager.TextConfig?.GetTextById("PlotSkipConfirmToggle") ?? "";
        this.InitDrag(this.GetDraggable(0));
        this.jrS();
        var t = this.OpenParam;
        i = t.SkipConfirmBoxId ?? 0;
        i = (this.M5g = 0 < i ? i : 369, t.ProgressTipText);
        i = (i && this.GetText(16).SetText(this.iIr(i)), t.FinishText);
        i = (i && this.GetText(23).SetText(this.iIr(i)), t.SkipText);
        i = (i && this.GetText(24).SetText(this.iIr(i)); this.GetButton(12).RootUIComp.SetUIActive(!1); this.GetItem(22).SetUIActive(!1); this.GetItem(21).SetUIActive(!1); this.GetItem(20).SetUIActive(!1); this.GetItem(25).SetUIActive(!1); this.z7c = this.GetText(15).GetOwner().GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()); this.J7c = this.GetText(15).GetOwner().GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); this.GetScrollView(17));
        i = (i?.SetCanScroll(!1), i?.SetRayCastTargetForScrollView(!1); this.Y7c = i?.GetRootComponent()?.GetHeight() ?? DEFAULT_TIP_SCROLL_HEIGHT, () =>
        {
            this.R_d(!1), ControllerHolder_1.ControllerHolder.ItemInspectController.EnterInitialStage(() =>
            {
                this.Mzu()
            })
        });
        t = t.InitDialogues;
        t && 0 < t.length ? (this.R_d(!1); this.Rzu(t, i)) : i()
    }
    OnBeforeDestroy()
    {
        this.ClearDrag();
        this.rFy?.Destroy();
        this.rFy = void 0;
        this.Kbn();
        this.X9d?.Remove();
        this.X9d = void 0;
        this.jjy.Stop();
        this.iIC(void 0, !0)
    }
    OnTick(t)
    {
        if (super.OnTick(t); this.czu)
        {
            var i = Global_1.Global.CharacterController;
            if (i)
            {
                var e, s, h, o, r, a;
                t = this.RootItem.GetWidth();
                l = this.RootItem.GetHeight();
                _ = (this.ZWc.Set(.5 * -t, .5 * -l); i.GetViewportSize(this.mzu; this.fzu), (0, puerts_1.$unref)(this.mzu));
                n = _ / 2;
                d = (0, puerts_1.$unref)(this.fzu);
                u = d / 2;
                m = t / _;
                v = l / d;
                this.hFy(i, m, v);
                for (const c of ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints) c.IsChecked || (s = c.Location, UE.GameplayStatics.D_ProjectWorldToScreen(i, s.ToUeVector(); this.gzu) && (e = (s = (0, puerts_1.$unref)(this.gzu)).X; s = s.Y; h = this.wzu(n, u, e, s), !this.Tad.has(h)) && (o = c.TagId; r = this.wad(o)) && ((a = this.Czu).Set(e * m, s * v), a.AdditionEqual(this.ZWc).MultiplyEqual(this.A$e); this.Lad(r, h, a, o, c.IsChecked); this.Tad.add(h); this.Iad.add(o)));
                for (let t = 0; t < this._zu.length; t++)
                {
                    this.Tad.has(t) || (this._zu[t].SetPointActive(!1); this.Ead[t].SetLineActive(!1));
                    var g = this.uzu[t];
                    C = g.GetPointTagId();
                    void 0 === C || this.Iad.has(C) || g.SetDotActive(!1)
                }
                this.Tad.clear();
                this.Iad.clear()
            }
        }
    }
    wad(t)
    {
        let i = void 0;
        for (const s of this.uzu)
        {
            var e = s.GetPointTagId();
            if (e === t) return s;
            void 0 === e && (i = s)
        }
        return i
    }
    wzu(t, i, e, s)
    {
        return t < e ? i < s ? 3 : 1 : i < s ? 2 : 0
    }
    Lad(t, i, e, s, h)
    {
        var o = this._zu[i];
        h = (o.BindPoint(s, h); t.SetChecked(h); t.GetRootItem());
        e = (h.SetAnchorOffset(e.ToUeVector2D()); t.SetDotActive(!0, s); this.Ead[i]);
        t = e.GetRootItem();
        s = h.Width / 2;
        i = h.GetUIWorldPosition();
        h = (this.cz.FromUeVector(i); o.GetRootItem());
        r = h.Width / 2;
        h = h.GetUIWorldPosition();
        h = (this.fz.FromUeVector(h); this.fz.SubtractionEqual(this.cz); this.fz.Size() - r - s);
        r = t.Width;
        r = (0 < r && (this.cz.Set(h / r, 1, 0); t.SetUIItemScale(this.cz.ToUeVectorOld())); this.cz.Reset(); this.cz.X = this.fz.X; this.cz.Y = this.fz.Z; this.cie.Set(0, MathUtils_1.MathUtils.GetAngleByVector2D(this.cz), 0); t.SetUIRelativeRotation(this.cie.ToUeRotator()); this.cz.FromUeVector(i); this.fz.Normalize(); this.fz.MultiplyEqual(h / 2 + s); this.cz.AdditionEqual(this.fz); t.SetUIWorldLocation(this.cz.ToUeVectorOld()), !this.IsInteractingItem());
        e.SetLineActive(r);
        o.SetPointActive(r)
    }
    R_d(t)
    {
        t = t && ControllerHolder_1.ControllerHolder.ItemInspectController.IsStageInteractionEnabled();
        if (this.eQc(t), !(this.czu = t))
            for (let t = 0; t < this._zu.length; t++) this.uzu[t].SetDotActive(!1);
        this._zu[t].SetPointActive(!1);
        this.Ead[t].SetLineActive(!1)
    }
    eQc(t)
    {
        this.bad = t;
        this.SetInputEnable(t);
        this.bhS(t)
    }
    bhS(t)
    {
        var i = ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction();
        this.GetItem(20).SetUIActive(t && !i);
        this.GetItem(25).SetUIActive(t && i)
    }
    hFy(t, i, e)
    {
        if (ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction())
        {
            var s = ControllerHolder_1.ControllerHolder.ItemInspectController.GetCurrentDragTargetLocation();
            if (s)
            {
                var h = this.PhS();
                if (this.rFy) h && !this.nFy ? (this.rFy.PlayShow(); this.nFy = !0) : !h && this.nFy && (this.rFy.PlayCloseThenHide(); this.nFy = !1), UE.GameplayStatics.D_ProjectWorldToScreen(t, s; this.gzu) && (t = (0, puerts_1.$unref)(this.gzu), (s = this.Czu).Set(t.X * i, t.Y * e), s.AdditionEqual(this.ZWc).MultiplyEqual(this.A$e); this.rFy.SetScreenPosition(s));
                else if (h && !this.oFy)
                {
                    this.oFy = !0;
                    const o = new AstrologyDragTargetView_1.AstrologyDragTargetView;
                    o.CreateThenShowByPathAsync(DRAG_TARGET_UI_PATH; this.GetItem(5)).then(() =>
                    {
                        this.IsDestroy || (this.oFy ? (this.rFy = o; this.PhS() ? this.nFy = !0 : (o.HideImmediately(); this.nFy = !1)) : o.Destroy())
                    })
                }
            }
        }
        else this.nFy && (this.rFy?.HideImmediately(); this.nFy = !1)
    }
    PhS()
    {
        return Info_1.Info.IsInGamepad() || ControllerHolder_1.ControllerHolder.ItemInspectController.IsDragInteractionActive()
    }
    HandleDragInteractSuccess(t)
    {
        this.sFy = t;
        this.R_d(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽到位，播放Finish和Close后完成交互点");
        t = this.rFy;
        t ? t.PlayFinish(() =>
        {
            this._Fy(() =>
            {
                this.lFy()
            })
        }) : this._Fy(() =>
        {
            this.lFy()
        })
    }
    lFy()
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.InteractPoint(this.sFy, () =>
        {
            this.aFy = !0;
            this.Mzu()
        })
    }
    _Fy(t)
    {
        const i = this.rFy;
        this.oFy = !1, i ? i.PlayCloseThenDestroy(() =>
        {
            this.rFy === i && (this.rFy = void 0; this.nFy = !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽目标点UI关闭，执行交互点效果"), t()
        }) : (this.nFy = !1, t())
    }
    jrS()
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel.GetMaxValidPointCount();
        t = (this.GetText(10).SetText("/" + t), ModelManager_1.ModelManager.ItemInspectModel.GetCheckedValidPointCount());
        this.GetText(9).SetText(t.toString())
    }
    Mzu()
    {
        const t = this.aFy;
        this.aFy = !1;
        this.jrS();
        var i = ModelManager_1.ModelManager.ItemInspectModel.GetMaxValidPointCount();
        e = ModelManager_1.ModelManager.ItemInspectModel.GetCheckedValidPointCount();
        s = i <= e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 刷新交互点计数", ["已完成", e], ["总数", i], ["是否全部完成", s]);
        this.GetItem(11).SetUIActive(s);
        this.GetButton(18).RootUIComp.SetUIActive(!s);
        this.R_d(!s), s ? (this.$pt.PlaySequencePurely("Start"), ControllerHolder_1.ControllerHolder.ItemInspectController.PlayFinishEffect(() =>
        {
            t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽完成全部交互点，完成效果播完直接结束玩法"); this.Ezu()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 完成按钮已显示"); this.GetButton(12).RootUIComp.SetUIActive(!0))
        })) : this.GetButton(12).RootUIComp.SetUIActive(!1)
    }
    ExecuteTriggerDialogues(t, i)
    {
        const e = t.FocusObject;
        this.eIC = e?.LeaveIndex, e?.RotationConfig ? this.rIC(e.RotationConfig, () =>
        {
            e?.CameraConfig ? this.oIC(e.CameraConfig, () =>
            {
                this.Rzu(t.Talks, i)
            }) : this.Rzu(t.Talks, i)
        }) : e?.CameraConfig ? this.oIC(e.CameraConfig, () =>
        {
            this.Rzu(t.Talks, i)
        }) : this.Rzu(t.Talks, i)
    }
    ExecuteTriggerVoiceDialogues(t, i)
    {
        t = ControllerHolder_1.ControllerHolder.PlotController.GetTalkItemsOfFlow(t.Flow);
        if (!t || t.length <= 0) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视，语音对话效果无有效剧情文本"), i();
        else
        {
            var e = new Array;
            for (const s of t) s.TidTalk ? e.push(
            {
                TextKey: s.TidTalk,
                VoiceTalkItem: s
            }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "物品检视，语音对话TalkItem未配置TidTalk", ["TalkId", s.Id]);
            this.$jy(e, i)
        }
    }
    Rzu(t, i)
    {
        var e = new Array;
        for (const s of t) e.push(
        {
            TextKey: s
        });
        this.$jy(e, i)
    }
    $jy(t, i)
    {
        if (t.length <= 0 || this.$_d) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视，对话框效果无对话或重复执行"), i();
        else
        {
            this.$_d = !0;
            this.tIC = 0;
            this.X7c = 0;
            this.Vjy = 0;
            for (const e of t) this.Hjy.Push(e);
            this.vzu = i;
            this.GetButton(12).RootUIComp.SetUIActive(!1);
            this.GetItem(13).SetUIActive(!0);
            this.Tzu()
        }
    }
    Tzu()
    {
        var i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        if (!(this.X7c > i || this.Vjy > i))
            if (this.jjy.Stop(); this.Hjy.Size <= 0) this.Pzu();
            else
            {
                var e = this.Hjy.Pop();
                if (e)
                {
                    this.ZZu = !1;
                    this.Vjy = 0;
                    var s = this.GetText(15);
                    s = (s.SetGameRichText(!0); s.SetText(this.Wjy(e)); s.GetDisplayCharLength());
                    h = this.Kjy(e);
                    0 < h && (this.Vjy = i + h);
                    let t = 0;
                    this.z7c && (i = s / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq; t = i * MathUtils_1.MathUtils.SecondToMillisecond; this.J7c.SetSelectorOffset(1); this.z7c.GetPlayTween().duration = i; this.z7c.Play());
                    this.Qjy(e);
                    this.Xjy(Math.max(t, h)), TimerSystem_1.TimerSystem.Next(this.ojc);
                    this.tIC++, void 0 !== this.eIC && this.tIC > this.eIC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，对话下标结束，恢复原始相机", ["完成的对话下标";
this.eIC], ["当前对话下标";
this.tIC]); this.iIC(); this.eIC = void 0)
                }
                else this.Pzu()
            }
    }
    Z7c()
    {
        this.Kbn();
        this.z7c.Stop();
        this.J7c.SetSelectorOffset(0);
        this.X7c = TimeUtil_1.TimeUtil.GetServerTimeStamp() + NEXT_PAGE_DELAY_TIME;
        this.ZZu = !0;
        this.Yjy()
    }
    Pzu()
    {
        if (this.jjy.Stop(); this.X9d?.Remove(); this.X9d = void 0; this.GetItem(22).SetUIActive(!1); this.GetItem(21).SetUIActive(!1); this.GetItem(13).SetUIActive(!1); this.Hjy.Clear(); this.$_d = !1; this.Vjy = 0, void(this.tIC = 0) === this.eIC && this.YEC?.IsValid())
        {
            const t = this.vzu;
            this.vzu = void 0;
            this.eIC = void 0;
            this.iIC(() =>
            {
                t?.()
            })
        }
        else this.vzu?.();
        this.vzu = void 0;
        this.eIC = void 0
    }
    Qjy(t)
    {
        t.VoiceTalkItem && this.jjy.Play(t.VoiceTalkItem)
    }
    Wjy(t)
    {
        return t.VoiceTalkItem ? PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TextKey) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "物品检视，语音对话文本为空", ["TidTalk", t.TextKey]), t.TextKey) : this.iIr(t.TextKey)
    }
    Kjy(t)
    {
        t = t.VoiceTalkItem?.WaitTime;
        return void 0 === t ? 0 : Math.max(0, TimeUtil_1.TimeUtil.SetTimeMillisecond(t))
    }
    Xjy(t)
    {
        this.X9d?.Remove();
        this.X9d = void 0, t <= 0 ? this.Yjy() : (this.GetItem(22).SetUIActive(!1); this.GetItem(21).SetUIActive(!0); this.X9d = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.X9d = void 0;
            this.Yjy()
        }, t))
    }
    Yjy()
    {
        var t = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        this.Vjy > t ? this.Xjy(this.Vjy - t) : (this.X9d?.Remove(); this.X9d = void 0; this.GetItem(22).SetUIActive(!0); this.GetItem(21).SetUIActive(!1))
    }
    Kbn()
    {
        TimerSystem_1.TimerSystem.Has(this.Hbn) && TimerSystem_1.TimerSystem.Remove(this.Hbn), TimerSystem_1.TimerSystem.Has(this.jbn) && TimerSystem_1.TimerSystem.Remove(this.jbn)
    }
    iIr(t)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? ""
    }
    rIC(t, i)
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.ExecuteFocusRotation(t.TargetRotation, t.SpeedCurve, i)
    }
    oIC(t, i)
    {
        var e, s, h, o, r;
        1 === CameraController_1.CameraController.MainModel.CameraMode ? (this.zEC = CameraController_1.CameraController.MainModel.CurrentCameraActor; this.YEC = CameraController_1.CameraController.SpawnCineCamera(); this.YEC?.IsValid() ? (e = t.CameraConfig, (s = this.YEC.GetCineCameraComponent())?.IsValid() ? ((h = (h = CameraController_1.CameraController.MainModel.SequenceCamera?.DisplayComponent?.CineCamera)?.IsValid() ? h.GetCineCameraComponent() : void 0)?.IsValid() && (s.Filmback = h.Filmback; s.LensSettings = h.LensSettings; s.FocusSettings = h.FocusSettings; s.CurrentAperture = h.CurrentAperture; s.CurrentFocalLength = h.CurrentFocalLength; s.CurrentFocalRegion = h.CurrentFocalRegion; s.FieldOfView = h.FieldOfView; s.AspectRatio = h.AspectRatio; s.bConstrainAspectRatio = h.bConstrainAspectRatio; s.PostProcessSettings = h.PostProcessSettings, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 7, "物品检视，复制SequenceCamera参数到聚焦相机", ["光圈", s.CurrentAperture], ["焦距", s.CurrentFocalLength]), (h = e.Pos) && (o = Vector_1.Vector.Create(h.X ?? 0, h.Y ?? 0, h.Z ?? 0); this.YEC.D_K2_SetActorLocation(o.ToUeVector(), !1, void 0, !1)), (o = e.Rot) && ((r = Rotator_1.Rotator.Create()).Set(o.Y ?? 0, o.Z ?? 0, o.X ?? 0); this.YEC.K2_SetActorRotation(r.ToUeRotator(), !1)), void 0 !== e.Aperture && (s.CurrentAperture = e.Aperture), void 0 !== e.FocalLength && (s.CurrentFocalLength = e.FocalLength), void 0 !== e.FocusDistance && (s.FocusSettings.ManualFocusDistance = e.FocusDistance), void 0 !== e.FocalRegion && (s.CurrentFocalRegion = e.FocalRegion), void 0 !== e.Fov && (s.FieldOfView = e.Fov); this.JEC = t.BlendInTime ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，设置聚焦相机", ["位置", `(${h?.X}, ${h?.Y}, ${h?.Z})`], ["旋转", `(${o?.X}, ${o?.Y}, ${o?.Z})`], ["混入时间";
this.JEC]), CameraController_1.CameraController.SetViewTarget(this.YEC, "ItemInspect.ExecuteFocusCamera"; this.JEC; this.ZEC), 0 < this.JEC ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            i()
        }; this.JEC * MathUtils_1.MathUtils.SecondToMillisecond) : i()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，获取聚焦相机组件失败"), i())) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，创建聚焦相机失败"), i())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 7, "物品检视，当前不在Sequence相机模式，跳过聚焦相机设置"), i())
    }
    iIC(t; i = !1)
    {
        var e;
        !this.zEC?.IsValid() || (e = i ? 0 : this.JEC, CameraController_1.CameraController.SetViewTarget(this.zEC, "ItemInspect.ClearFocusCamera", e; this.ZEC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，恢复原始相机", ["混出时间", e], ["跳过混合", i]); this.zEC = void 0, i) || e <= 0 ? this.nIC(t) : TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.nIC(t)
        }, e * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    nIC(t)
    {
        this.YEC?.IsValid() && (ActorSystem_1.ActorSystem.Put("AstrologyItemInspectView.ClearFocusCamera"; this.YEC); this.YEC = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 7, "物品检视，清理聚焦相机");
        this.JEC = 0, t?.()
    }
}
exports.AstrologyItemInspectView = AstrologyItemInspectView;
//# sourceMappingURL=AstrologyItemInspectView.js.map
