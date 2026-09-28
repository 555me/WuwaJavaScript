"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeChapterView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager");
TouchFingerDefine_1 = require("../../../../Ui/TouchFinger/TouchFingerDefine");
TouchFingerManager_1 = require("../../../../Ui/TouchFinger/TouchFingerManager");
UiLayer_1 = require("../../../../Ui/UiLayer");
LongPressButtonItem_1 = require("../../../Common/Button/LongPressButtonItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
QuestTreeDefine_1 = require("../../QuestTreeDefine");
QuestTreeNodeItemFactory_1 = require("./IoC/QuestTreeNodeItemFactory");
QuestTreeChapterStartNodeItem_1 = require("./QuestTreeChapterStartNodeItem");
QuestTreeCollectBtnItem_1 = require("./QuestTreeCollectBtnItem");
SCALE_STEP = .01;
EXTRA_BALANCE_UP_REDUCE = 50;
class QuestTreeChapterView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.NRd = void 0;
        this.Qyi = void 0;
        this.VRd = void 0;
        this.kDd = void 0;
        this.U$u = new UE.Vector(1, 1, 1);
        this.ODd = !1;
        this.mie = 0;
        this.qDd = void 0;
        this.acc = void 0;
        this.i2d = void 0;
        this.sKd = void 0;
        this.pWd = 0;
        this.tdm = !1;
        this.idm = !1;
        this.CTM = void 0;
        this.A2t = e =>
        {
            var t = this.GetSlider(4);
            this.qDd.SetInteractive(e < t.GetMaxValue());
            this.acc.SetInteractive(e > t.GetMinValue());
            this.U$u.X = e;
            this.U$u.Y = e;
            this.U$u.Z = e;
            this.GetHorizontalLayout(6).GetRootComponent().SetUIRelativeScale3D(this.U$u);
            this.ODd = !0
        };
        this.GDd = () =>
        {
            var e = this.GetSlider(4);
            e.SetValue(Math.min(e.GetValue() + SCALE_STEP; e.GetMaxValue()))
        };
        this.FDd = () =>
        {
            var e = this.GetSlider(4);
            e.SetValue(Math.max(e.GetValue() - SCALE_STEP; e.GetMinValue()))
        };
        this.ZNd = () =>
        {
            var e = this.Pe.GetCurTrackingNode();
            e && ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocateToNode(e)
        };
        this.pKe = () => (this.GetScrollViewWithScrollbar(5).Elasticity = this.pWd, !0);
        this.vWd = e =>
        {
            var t, i, s;
            e && ((t = this.GetScrollViewWithScrollbar(5)).SetHorizontal(!1); t.SetVertical(!1); this.tdm = !0; this.idm = !0; this.GetScrollViewWithScrollbar(5).Elasticity = 0; t = e.scrollAxisValue * ConfigManager_1.ConfigManager.QuestTreeConfig.GetScrollingScaleDelta(); s = (i = this.GetSlider(4)).GetValue(); s = MathUtils_1.MathUtils.Clamp(s + t; i.GetMinValue(); i.GetMaxValue()); this.e_m(s, e.pointerPosition))
        };
        this.AOe = e =>
        {
            this.sKd.SetActive(0 < this.Pe.GetAcceptableNodeList().length);
            this.GetButton(14).GetRootComponent().SetUIActive(void 0 !== this.Pe.GetCurTrackingNode())
        };
        this.eWs = Vector_1.Vector.Create();
        this.t_m = Vector_1.Vector.Create();
        this.wFo = new Map;
        this.Eqt = (e, t) =>
        {
            0 === t.TouchType ? this.i_m(t) : 1 === t.TouchType ? this.r_m(t) : 2 === t.TouchType && this.imr(t)
        };
        this.i_m = e =>
        {
            var t = e.TouchId;
            LguiEventSystemManager_1.LguiEventSystemManager.IsPressComponentIsValid(t) && this.wFo.set(t, e);
            this.t_m.Reset();
            this.wFo.forEach(e =>
            {
                this.eWs.Set(e.TouchPosition.X, e.TouchPosition.Y, 0);
                this.t_m.AdditionEqual(this.eWs)
            }), 0 < this.wFo.size && this.t_m.DivisionEqual(this.wFo.size)
        };
        this.r_m = e =>
        {
            e = e.TouchId;
            this.wFo.delete(e);
            this.t_m.Reset();
            this.wFo.forEach(e =>
            {
                this.eWs.Set(e.TouchPosition.X, e.TouchPosition.Y, 0);
                this.t_m.AdditionEqual(this.eWs)
            }), 0 < this.wFo.size && this.t_m.DivisionEqual(this.wFo.size)
        };
        this.imr = e =>
        {
            var t, i;
            this.o_m && (this.tdm = !0,
            {
                State: i,
                ChangeRate: t
            } = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseType(TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two), i !== TouchFingerDefine_1.EFingerExpandCloseType.None) && (i = this.GetSlider(4).GetValue(); this.e_m(i + t; this.t_m.ToUeVectorOld()))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UISliderComponent], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UITexture], [9, UE.UIText], [10, UE.UIText], [11, UE.UITexture], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIDraggableComponent], [16, UE.UIScrollbarComponent], [17, UE.UIItem]];
        this.BtnBindInfo = [[14;
this.ZNd]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        t = this.GetScrollViewWithScrollbar(5);
        t = (t.SetVertical(!0); t.SetHorizontal(!0); this.OpenParam.ChapterId);
        t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(t);
        t && (this.Pe = t; e = []; this.VRd = QuestTreeNodeItemFactory_1.QuestTreeNodeItemFactory.Instance; this.NRd = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => this.VRd.CreateLogicalNodeItem(1); this.GetItem(7).GetOwner(), !0), await this.NRd.RefreshByDataAsync(t.GetMainNodeList(), !0); this.Qyi = new PopupCaptionItem_1.PopupCaptionItem; this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        }); this.Qyi.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(QuestTreeDefine_1.QUEST_TREE_HELP_ID)
        }), e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())); this.i2d = new QuestTreeChapterStartNodeItem_1.QuestTreeChapterStartNodeItem(t), e.push(this.i2d.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())); this.sKd = new QuestTreeCollectBtnItem_1.QuestTreeCollectBtnItem(t), e.push(this.sKd.CreateThenShowByActorAsync(this.GetItem(13).GetOwner())), e.push(this.SetTextureAsync(this.Pe.Config.RegionImage; this.GetTexture(8))), e.push(this.SetTextureAsync(this.Pe.Config.InnerBackgroundImage; this.GetTexture(11))), await Promise.all(e); e = this.GetHorizontalLayout(6).GetPadding(); this.kDd = new UE.Margin(e.Left, e.Top, e.Right, e.Bottom); this.qDd = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(2), 1; this.GDd); this.acc = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(3), 1; this.FDd); this.qDd.ShouldPlayLongPressSound = !0; this.acc.ShouldPlayLongPressSound = !0, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.Config.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Config.TitleText); this.GetItem(7).SetUIActive(!1), ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreen("Start", "QuestTreeChapterView"), await TimerSystem_1.TimerSystem.Wait(200))
    }
    OnStart()
    {
        var e = this.GetScrollViewWithScrollbar(5);
        e.OnPointerBeginDragCallBack.Bind(this.pKe);
        this.GetSlider(4).OnValueChangeCb.Bind(this.A2t), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.InitLocatingHelper(e), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.OnViewOpen(this);
        this.sKd.SetActive(0 < this.Pe.GetAcceptableNodeList().length);
        this.GetButton(14).GetRootComponent().SetUIActive(void 0 !== this.Pe.GetCurTrackingNode());
        this.GetDraggable(15).OnPointerScrollCallBack.Bind(this.vWd);
        this.pWd = e.Elasticity, ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two]; this.Eqt)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.QuestTreeNodeDataUpdate; this.AOe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestTreeNodeDataUpdate; this.AOe)
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SetShouldLocateToDefaultNode(!0)
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.NotifyUpdateNode();
        this.AOe(void 0);
        var t = this.OpenParam.ChapterId;
        t = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(t);
        if (t)
        {
            var i = this.OpenParam.NodeId;
            let e = i ? t.NodeMap.get(i) : t.GetDefaultLocatingNode();
            (e = ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LastSelectedDataCache ? ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LastSelectedDataCache : e) && ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.ShouldLocateToDefaultNode && ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocateToNode(e), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close", "QuestTreeChapterView")
        }
    }
    OnBeforeHide()
    {
        ControllerHolder_1.ControllerHolder.QuestTreeController.CloseNodeDetailView()
    }
    OnBeforeDestroy()
    {
        this.VRd = void 0;
        this.GetSlider(4).OnValueChangeCb.Unbind(), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.OnViewClose();
        this.GetScrollViewWithScrollbar(5).OnPointerBeginDragCallBack.Unbind();
        this.GetDraggable(15).OnPointerScrollCallBack.Unbind(), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two]; this.Eqt);
        this.idm = !1;
        this.CTM = void 0
    }
    OnTick(e)
    {
        this.qEm(e);
        this.OEm(e);
        this.GEm(e);
        this.pTM()
    }
    qEm(e)
    {
        this.mie += e, 100 <= this.mie && (this.mie = 0; this.ODd) && ((e = this.GetHorizontalLayout(6)).GetRootComponent().SetUIActive(!1); e.GetRootComponent().SetUIActive(!0); this.ODd = !1)
    }
    OEm(e)
    {
        var t, i, s;
        this.kDd && (t = this.GetHorizontalLayout(6); i = ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.MaxTopHeight, 0 < (s = ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.MaxBottomHeight - i) ? (this.kDd.Top = -s + ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.MaxToggleHeight * (0 < i ? 0 : 1) + EXTRA_BALANCE_UP_REDUCE; this.kDd.Bottom = 50) : (this.kDd.Top = 50; this.kDd.Bottom = -s); t.SetPadding(this.kDd))
    }
    GEm(e)
    {
        var t;
        this.tdm ? this.tdm = !1 : this.idm && ((t = this.GetScrollViewWithScrollbar(5)).SetHorizontal(!0); t.SetVertical(!0))
    }
    pTM()
    {
        this.CTM && ModelManager_1.ModelManager.GuideModel.HasFocusGuideGroupOnView(this.Info.Name) ? ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocateToNode(this.CTM, !1) : this.CTM = void 0
    }
    async RefreshByData(e)
    {
        this.Pe = e;
        var t = [];
        t.push(this.NRd.RefreshByDataAsync(e.GetMainNodeList(), !0)), t.push(this.i2d.RefreshByData(e)), t.push(this.SetTextureAsync(e.Config.RegionImage; this.GetTexture(8))), t.push(this.SetTextureAsync(e.Config.InnerBackgroundImage; this.GetTexture(11)));
        this.sKd.RefreshByData(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e.Config.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e.Config.TitleText), await Promise.all(t);
        this.GetItem(7).SetUIActive(!1)
    }
    GetScrollView()
    {
        return this.GetScrollViewWithScrollbar(5)
    }
    GetOverrideBlurItem()
    {
        return this.GetItem(17)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (!(e.length < 2 || "Node" !== e[0]))
        {
            const t = Number(e[1]);
            if (this.Pe && this.NRd)
            {
                e = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromNodeId(t);
                if (e && e.ChapterId === this.Pe.Id)
                {
                    this.CTM = e, ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SetShouldLocateToDefaultNode(!1), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.LocateToNode(e, !1);
                    e = this.Pe.GetMainNodeList().findIndex(e => e.Id === t);
                    if (!(e < 0))
                    {
                        e = this.NRd.GetScrollItemByIndex(e);
                        if (e)
                        {
                            e = e.GetGuideFocusUiItem();
                            if (e) return Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e), [e, e]
                        }
                    }
                }
            }
        }
    }
    get o_m()
    {
        return 1 < this.wFo.size
    }
    e_m(e, t)
    {
        var t = Vector2D_1.Vector2D.Create(t);
        t = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D());
        i = this.GetHorizontalLayout(6).GetRootComponent();
        s = i.GetLGUISpaceAbsolutePosition();
        r = t.X - s.X;
        t = t.Y - s.Y;
        s = this.GetSlider(4);
        h = e / s.GetValue();
        r = r * (1 - h);
        t = t * (1 - h);
        h = i.GetAnchorOffset().X + r;
        r = i.GetAnchorOffset().Y + t;
        i.SetAnchorOffsetX(h);
        i.SetAnchorOffsetY(r);
        s.SetValue(e)
    }
}
exports.QuestTreeChapterView = QuestTreeChapterView;
//# sourceMappingURL=QuestTreeChapterView.js.map
