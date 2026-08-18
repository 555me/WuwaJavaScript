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
Log_1 = require("../../../../../Core/Common/Log");
Queue_1 = require("../../../../../Core/Container/Queue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../Camera/CameraController");
TimeUtil_1 = require("../../../../Common/TimeUtil");
Global_1 = require("../../../../Global");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../../../../Module/ConfirmBox/ConfirmBoxDefine");
LguiUtil_1 = require("../../../../Module/Util/LguiUtil");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
ItemInspectViewBase_1 = require("../ItemInspectViewBase");
AstrologyDotView_1 = require("./AstrologyDotView");
AstrologyDragTargetView_1 = require("./AstrologyDragTargetView");
AstrologyLineView_1 = require("./AstrologyLineView");
AstrologyPointView_1 = require("./AstrologyPointView");
NEXT_PAGE_DELAY_TIME = 100;
DEFAULT_TIP_SCROLL_HEIGHT = 174;
DEFAULT_DELAY_CHAR_NUM = 25;
DRAG_TARGET_UI_PATH = "/Game/Aki/UI/UIResources/UiFight/Prefabs/PlotQTE/UiItem_QteHollowBtnCheck.UiItem_QteHollowBtnCheck";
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
        this.Say = void 0;
        this.May = !1;
        this.Eay = !1;
        this.Iay = 0;
        this.Tay = !1;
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
        this.Y7c = 0;
        this.z7c = void 0;
        this.J7c = void 0;
        this.pzu = new Queue_1.Queue;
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
                const s = this.bad;
                this.R_d(!1);
                var t = () =>
                {
                    s && this.R_d(ControllerHolder_1.ControllerHolder.ItemInspectController.IsStageInteractionEnabled())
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
            var e = this.GetScrollView(17);
            if (e)
            {
                var h = this.GetText(15);
                r = h.GetTextRenderSize().Y;
                e = e.GetRootComponent();
                if (r <= this.Y7c) e.SetHeight(this.Y7c);
                else
                {
                    var o = h.GetRenderLineNum();
                    a = h.GetFontSpaceFinal().Y;
                    if (o <= 6) e.SetHeight(r + a);
                    else
                    {
                        let i = 0;
                        for (let t = 1; t <= 6; t++) i += h.GetRenderLineHeight(t) + a;
                        e.SetHeight(i);
                        r = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq;
                        let t = CommonParamById_1.configCommonParamById.GetIntConfig("PlotAutoScrollDelayCharNum") ?? DEFAULT_DELAY_CHAR_NUM;
                        var e = h.GetDisplayCharLength();
                        l = (t = e <= t ? h.GetRenderLineCharNum(0) : t) / r * MathUtils_1.MathUtils.SecondToMillisecond;
                        e = e - t;
                        let s = e;
                        1 < o && (s = e - h.GetRenderLineCharNum(0));
                        this.Fbn = s / r * MathUtils_1.MathUtils.SecondToMillisecond;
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
        s = this.GetItem(8);
        e = (s.SetUIActive(!1); this.GetItem(5));
        h = this.GetItem(6);
        r = (h.SetUIActive(!1), []);
        for (const l of t)
        {
            var o = new AstrologyPointView_1.AstrologyPointView;
            o = (o.Init(this.Rad; this.xzu; this.w_d); this._zu.push(o), r.push(o.CreateByActorAsync(l.GetOwner())), LguiUtil_1.LguiUtil.CopyItem(s, i));
            a = new AstrologyLineView_1.AstrologyLineView;
            a = (this.Ead.push(a), r.push(a.CreateByActorAsync(o.GetOwner())), LguiUtil_1.LguiUtil.CopyItem(h, e));
            o = new AstrologyDotView_1.AstrologyDotView;
            this.uzu.push(o), r.push(o.CreateByActorAsync(a.GetOwner()))
        }
        await Promise.all(r)
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.NMd = ConfigManager_1.ConfigManager.TextConfig?.GetTextById("PlotSkipConfirmToggle") ?? "";
        this.InitDrag(this.GetDraggable(0));
        this.vCy();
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
        this.Say?.Destroy();
        this.Say = void 0;
        this.Kbn();
        this.X9d?.Remove();
        this.X9d = void 0;
        this.iIC(void 0, !0)
    }
    OnTick(t)
    {
        if (super.OnTick(t); this.czu)
        {
            var i = Global_1.Global.CharacterController;
            if (i)
            {
                var s, e, h, r, o, a;
                t = this.RootItem.GetWidth();
                l = this.RootItem.GetHeight();
                _ = (this.ZWc.Set(.5 * -t, .5 * -l); i.GetViewportSize(this.mzu; this.fzu), (0, puerts_1.$unref)(this.mzu));
                n = _ / 2;
                v = (0, puerts_1.$unref)(this.fzu);
                g = v / 2;
                m = t / _;
                u = l / v;
                this.Ray(i, m, u);
                for (const c of ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints) c.IsChecked || (e = c.Location, UE.GameplayStatics.D_ProjectWorldToScreen(i, e.ToUeVector(); this.gzu) && (s = (e = (0, puerts_1.$unref)(this.gzu)).X; e = e.Y; h = this.wzu(n, g, s, e), !this.Tad.has(h)) && (r = c.TagId; o = this.wad(r)) && ((a = this.Czu).Set(s * m, e * u), a.AdditionEqual(this.ZWc).MultiplyEqual(this.A$e); this.Lad(o, h, a, r, c.IsChecked); this.Tad.add(h); this.Iad.add(r)));
                for (let t = 0; t < this._zu.length; t++)
                {
                    this.Tad.has(t) || (this._zu[t].SetPointActive(!1); this.Ead[t].SetLineActive(!1));
                    var d = this.uzu[t];
                    C = d.GetPointTagId();
                    void 0 === C || this.Iad.has(C) || d.SetDotActive(!1)
                }
                this.Tad.clear();
                this.Iad.clear()
            }
        }
    }
    wad(t)
    {
        let i = void 0;
        for (const e of this.uzu)
        {
            var s = e.GetPointTagId();
            if (s === t) return e;
            void 0 === s && (i = e)
        }
        return i
    }
    wzu(t, i, s, e)
    {
        return t < s ? i < e ? 3 : 1 : i < e ? 2 : 0
    }
    Lad(t, i, s, e, h)
    {
        var r = this._zu[i];
        h = (r.BindPoint(e, h); t.SetChecked(h); t.GetRootItem());
        s = (h.SetAnchorOffset(s.ToUeVector2D()); t.SetDotActive(!0, e); this.Ead[i]);
        t = s.GetRootItem();
        e = h.Width / 2;
        i = h.GetUIWorldPosition();
        h = (this.cz.FromUeVector(i); r.GetRootItem());
        o = h.Width / 2;
        h = h.GetUIWorldPosition();
        h = (this.fz.FromUeVector(h); this.fz.SubtractionEqual(this.cz); this.fz.Size() - o - e);
        o = t.Width;
        o = (0 < o && (this.cz.Set(h / o, 1, 0); t.SetUIItemScale(this.cz.ToUeVectorOld())); this.cz.Reset(); this.cz.X = this.fz.X; this.cz.Y = this.fz.Z; this.cie.Set(0, MathUtils_1.MathUtils.GetAngleByVector2D(this.cz), 0); t.SetUIRelativeRotation(this.cie.ToUeRotator()); this.cz.FromUeVector(i); this.fz.Normalize(); this.fz.MultiplyEqual(h / 2 + e); this.cz.AdditionEqual(this.fz); t.SetUIWorldLocation(this.cz.ToUeVectorOld()), !this.IsInteractingItem());
        s.SetLineActive(o);
        r.SetPointActive(o)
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
        this.ZCy(t)
    }
    ZCy(t)
    {
        var i = ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction();
        this.GetItem(20).SetUIActive(t && !i);
        this.GetItem(25).SetUIActive(t && i)
    }
    Ray(t, i, s)
    {
        if (ControllerHolder_1.ControllerHolder.ItemInspectController.IsCurrentStageDragInteraction())
        {
            var e = ControllerHolder_1.ControllerHolder.ItemInspectController.GetCurrentDragTargetLocation();
            if (e)
            {
                var h = this.epy();
                if (this.Say) h && !this.Eay ? (this.Say.PlayShow(); this.Eay = !0) : !h && this.Eay && (this.Say.PlayCloseThenHide(); this.Eay = !1), UE.GameplayStatics.D_ProjectWorldToScreen(t, e; this.gzu) && (t = (0, puerts_1.$unref)(this.gzu), (e = this.Czu).Set(t.X * i, t.Y * s), e.AdditionEqual(this.ZWc).MultiplyEqual(this.A$e); this.Say.SetScreenPosition(e));
                else if (h && !this.May)
                {
                    this.May = !0;
                    const r = new AstrologyDragTargetView_1.AstrologyDragTargetView;
                    r.CreateThenShowByPathAsync(DRAG_TARGET_UI_PATH; this.GetItem(5)).then(() =>
                    {
                        this.IsDestroy || (this.May ? (this.Say = r; this.epy() ? this.Eay = !0 : (r.HideImmediately(); this.Eay = !1)) : r.Destroy())
                    })
                }
            }
        }
        else this.Eay && (this.Say?.HideImmediately(); this.Eay = !1)
    }
    epy()
    {
        return Info_1.Info.IsInGamepad() || ControllerHolder_1.ControllerHolder.ItemInspectController.IsDragInteractionActive()
    }
    HandleDragInteractSuccess(t)
    {
        this.Iay = t;
        this.R_d(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽到位，播放Finish和Close后完成交互点");
        t = this.Say;
        t ? t.PlayFinish(() =>
        {
            this.way(() =>
            {
                this.Lay()
            })
        }) : this.way(() =>
        {
            this.Lay()
        })
    }
    Lay()
    {
        ControllerHolder_1.ControllerHolder.ItemInspectController.InteractPoint(this.Iay, () =>
        {
            this.Tay = !0;
            this.Mzu()
        })
    }
    way(t)
    {
        const i = this.Say;
        this.May = !1, i ? i.PlayCloseThenDestroy(() =>
        {
            this.Say === i && (this.Say = void 0; this.Eay = !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽目标点UI关闭，执行交互点效果"), t()
        }) : (this.Eay = !1, t())
    }
    vCy()
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel.GetMaxValidPointCount();
        t = (this.GetText(10).SetText("/" + t), ModelManager_1.ModelManager.ItemInspectModel.GetCheckedValidPointCount());
        this.GetText(9).SetText(t.toString())
    }
    Mzu()
    {
        const t = this.Tay;
        this.Tay = !1;
        this.vCy();
        var i = ModelManager_1.ModelManager.ItemInspectModel.GetMaxValidPointCount();
        s = ModelManager_1.ModelManager.ItemInspectModel.GetCheckedValidPointCount();
        e = i <= s;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 刷新交互点计数", ["已完成", s], ["总数", i], ["是否全部完成", e]);
        this.GetItem(11).SetUIActive(e);
        this.GetButton(18).RootUIComp.SetUIActive(!e);
        this.R_d(!e), e ? (this.$pt.PlaySequencePurely("Start"), ControllerHolder_1.ControllerHolder.ItemInspectController.PlayFinishEffect(() =>
        {
            t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 拖拽完成全部交互点，完成效果播完直接结束玩法"); this.Ezu()) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "ItemInspect 完成按钮已显示"); this.GetButton(12).RootUIComp.SetUIActive(!0))
        })) : this.GetButton(12).RootUIComp.SetUIActive(!1)
    }
    ExecuteTriggerDialogues(t, i)
    {
        const s = t.FocusObject;
        this.eIC = s?.LeaveIndex, s?.RotationConfig ? this.rIC(s.RotationConfig, () =>
        {
            s?.CameraConfig ? this.oIC(s.CameraConfig, () =>
            {
                this.Rzu(t.Talks, i)
            }) : this.Rzu(t.Talks, i)
        }) : s?.CameraConfig ? this.oIC(s.CameraConfig, () =>
        {
            this.Rzu(t.Talks, i)
        }) : this.Rzu(t.Talks, i)
    }
    Rzu(t, i)
    {
        if (t.length <= 0 || this.$_d) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视，对话框效果无对话或重复执行"), i();
        else
        {
            this.$_d = !0;
            this.tIC = 0;
            for (const s of t) this.pzu.Push(s);
            this.vzu = i;
            this.GetButton(12).RootUIComp.SetUIActive(!1);
            this.GetItem(13).SetUIActive(!0);
            this.Tzu()
        }
    }
    Tzu()
    {
        var t, i;
        this.X7c > TimeUtil_1.TimeUtil.GetServerTimeStamp() || (!(this.pzu.Size <= 0) && (t = this.pzu.Pop()) ? (this.ZZu = !1, (i = this.GetText(15)).SetGameRichText(!0); i.SetText(this.iIr(t)); t = i.GetDisplayCharLength(); this.z7c && (i = t / ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedSeq; this.J7c.SetSelectorOffset(1); this.z7c.GetPlayTween().duration = i; this.z7c.Play(); this.GetItem(22).SetUIActive(!1); this.GetItem(21).SetUIActive(!0); this.X9d?.Remove(); this.X9d = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.GetItem(22).SetUIActive(!0);
            this.GetItem(21).SetUIActive(!1);
            this.X9d = void 0
        }, i * MathUtils_1.MathUtils.SecondToMillisecond)), TimerSystem_1.TimerSystem.Next(this.ojc); this.tIC++, void 0 !== this.eIC && this.tIC > this.eIC && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，对话下标结束，恢复原始相机", ["完成的对话下标";
this.eIC], ["当前对话下标";
this.tIC]); this.iIC(); this.eIC = void 0)) : this.Pzu())
    }
    Z7c()
    {
        this.Kbn();
        this.z7c.Stop();
        this.J7c.SetSelectorOffset(0);
        this.X7c = TimeUtil_1.TimeUtil.GetServerTimeStamp() + NEXT_PAGE_DELAY_TIME;
        this.ZZu = !0;
        this.GetItem(22).SetUIActive(!0);
        this.GetItem(21).SetUIActive(!1);
        this.X9d?.Remove();
        this.X9d = void 0
    }
    Pzu()
    {
        if (this.GetItem(22).SetUIActive(!1); this.GetItem(21).SetUIActive(!1); this.GetItem(13).SetUIActive(!1); this.pzu.Clear(); this.$_d = !1, void(this.tIC = 0) === this.eIC && this.YEC?.IsValid())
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
        var s, e, h, r, o;
        1 === CameraController_1.CameraController.MainModel.CameraMode ? (this.zEC = CameraController_1.CameraController.MainModel.CurrentCameraActor; this.YEC = CameraController_1.CameraController.SpawnCineCamera(); this.YEC?.IsValid() ? (s = t.CameraConfig, (e = this.YEC.GetCineCameraComponent())?.IsValid() ? ((h = (h = CameraController_1.CameraController.MainModel.SequenceCamera?.DisplayComponent?.CineCamera)?.IsValid() ? h.GetCineCameraComponent() : void 0)?.IsValid() && (e.Filmback = h.Filmback; e.LensSettings = h.LensSettings; e.FocusSettings = h.FocusSettings; e.CurrentAperture = h.CurrentAperture; e.CurrentFocalLength = h.CurrentFocalLength; e.CurrentFocalRegion = h.CurrentFocalRegion; e.FieldOfView = h.FieldOfView; e.AspectRatio = h.AspectRatio; e.bConstrainAspectRatio = h.bConstrainAspectRatio; e.PostProcessSettings = h.PostProcessSettings, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 7, "物品检视，复制SequenceCamera参数到聚焦相机", ["光圈", e.CurrentAperture], ["焦距", e.CurrentFocalLength]), (h = s.Pos) && (r = Vector_1.Vector.Create(h.X ?? 0, h.Y ?? 0, h.Z ?? 0); this.YEC.D_K2_SetActorLocation(r.ToUeVector(), !1, void 0, !1)), (r = s.Rot) && ((o = Rotator_1.Rotator.Create()).Set(r.Y ?? 0, r.Z ?? 0, r.X ?? 0); this.YEC.K2_SetActorRotation(o.ToUeRotator(), !1)), void 0 !== s.Aperture && (e.CurrentAperture = s.Aperture), void 0 !== s.FocalLength && (e.CurrentFocalLength = s.FocalLength), void 0 !== s.FocusDistance && (e.FocusSettings.ManualFocusDistance = s.FocusDistance), void 0 !== s.FocalRegion && (e.CurrentFocalRegion = s.FocalRegion), void 0 !== s.Fov && (e.FieldOfView = s.Fov); this.JEC = t.BlendInTime ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，设置聚焦相机", ["位置", `(${h?.X}, ${h?.Y}, ${h?.Z})`], ["旋转", `(${r?.X}, ${r?.Y}, ${r?.Z})`], ["混入时间";
this.JEC]), CameraController_1.CameraController.SetViewTarget(this.YEC, "ItemInspect.ExecuteFocusCamera"; this.JEC; this.ZEC), 0 < this.JEC ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            i()
        }; this.JEC * MathUtils_1.MathUtils.SecondToMillisecond) : i()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，获取聚焦相机组件失败"), i())) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，创建聚焦相机失败"), i())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 7, "物品检视，当前不在Sequence相机模式，跳过聚焦相机设置"), i())
    }
    iIC(t; i = !1)
    {
        var s;
        !this.zEC?.IsValid() || (s = i ? 0 : this.JEC, CameraController_1.CameraController.SetViewTarget(this.zEC, "ItemInspect.ClearFocusCamera", s; this.ZEC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，恢复原始相机", ["混出时间", s], ["跳过混合", i]); this.zEC = void 0, i) || s <= 0 ? this.nIC(t) : TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.nIC(t)
        }, s * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    nIC(t)
    {
        this.YEC?.IsValid() && (ActorSystem_1.ActorSystem.Put("AstrologyItemInspectView.ClearFocusCamera"; this.YEC); this.YEC = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 7, "物品检视，清理聚焦相机");
        this.JEC = 0, t?.()
    }
}
exports.AstrologyItemInspectView = AstrologyItemInspectView;
//# sourceMappingURL=AstrologyItemInspectView.js.map
