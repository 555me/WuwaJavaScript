"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallFunctionView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
NoCircleAttachView_1 = require("../../AutoAttach/NoCircleAttachView");
FunctionTabLayout_1 = require("../../Functional/View/FunctionTabLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
RecallFunctionAttachGrid_1 = require("./RecallFunctionAttachGrid");
DRAG_PANEL_HEIGHT_ITEM_THRESHOLD = 8;
DRAG_PANEL_HEIGHT_SMALL = 595;
DRAG_PANEL_HEIGHT_LARGE = 740;
class RecallFunctionView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.ovt = void 0;
        this.B7t = void 0;
        this.S9i = void 0;
        this.E9i = void 0;
        this.H7t = new Map;
        this.ypt = new Array;
        this.j7t = void 0;
        this.Wfo = () =>
        {
            this.CloseMe()
        };
        this.dHt = t =>
        {
            this.B7t.SetToggleSelectByIndex(t);
            this.lUy(t);
            this.mKu(t)
        };
        this._Uy = () =>
        {
            this.S9i.SetUIActive(!1);
            this.E9i.SetUIActive(!1)
        };
        this.rHt = () =>
        {
            var t;
            this.ovt.MovingState() || this.ovt.GetCurrentSelectIndex() <= 0 || (t = this.ovt.GetCurrentSelectIndex() - 1; this.ovt.AttachToIndex(t, !1))
        };
        this.nHt = () =>
        {
            var t;
            this.ovt.MovingState() || this.ovt.GetCurrentSelectIndex() >= this.ovt.GetDataLength() || (t = this.ovt.GetCurrentSelectIndex() + 1; this.ovt.AttachToIndex(t, !1))
        };
        this.CHt = (t, i, e) =>
        {
            t = new RecallFunctionAttachGrid_1.RecallFunctionAttachGrid(t);
            return t.SetNeedAnim(0 === i);
            this.H7t.set(i, t), t
        };
        this.uUy = () =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonController.OnClickInstanceDungeonExitButton()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIButtonComponent], [14, UE.UIItem], [15, UE.UIGridLayout], [16, UE.UITexture]];
        this.BtnBindInfo = [[8;
this.rHt], [9;
this.nHt], [12;
this.uUy]]
    }
    zDn()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.Wfo)
    }
    OnStart()
    {
        this.zDn();
        this.S9i = this.GetButton(8).RootUIComp;
        this.E9i = this.GetButton(9).RootUIComp;
        this.B7t = new FunctionTabLayout_1.FunctionTabLayout(this.GetItem(10));
        this.ovt = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(6).GetOwner());
        var t = this.GetItem(7);
        t = (t.SetUIActive(!1); this.j7t = this.THt(); this.mKu(0); this.ovt.CreateItems(t.GetOwner(), 0; this.CHt); this.ovt.SetDragBeginCallback(this._Uy); this.ovt.SetMoveMultiFactor(50); this.ovt.SetPageLimitState(!0); this.gHt(); this.ovt.GetCurrentSelectIndex());
        this.B7t.SetToggleSelectByIndex(t);
        this.lUy(t);
        this.UR1()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FunctionGridSelected; this.dHt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FunctionGridSelected; this.dHt)
    }
    lUy(t)
    {
        var i = this.ovt.GetDataLength();
        this.S9i.SetUIActive(0 < t);
        this.E9i.SetUIActive(t < i - 1)
    }
    mKu(t)
    {
        var i = this.cUy() > DRAG_PANEL_HEIGHT_ITEM_THRESHOLD ? DRAG_PANEL_HEIGHT_LARGE : DRAG_PANEL_HEIGHT_SMALL;
        this.GetItem(7)?.SetHeight(i)
    }
    cUy()
    {
        return ModelManager_1.ModelManager.RecallQuestModel.GetCurrentRecallFunctionIds().length
    }
    IHt(t)
    {
        var i = this.GetItem(6);
        e = i.GetStretchRight();
        i.SetStretchRight(e + t)
    }
    gHt()
    {
        this.j7t = this.THt();
        this.IHt(this.j7t.OffsetWidth);
        var i = ModelManager_1.ModelManager.RecallQuestModel.GetCurrentRecallFunctionIds();
        e = i.length;
        s = Math.max(1; this.j7t.TotalGridNumber);
        if (this.ypt = []; 0 === e) this.ypt.push([]);
        else
        {
            let t = 0;
            for (; t + s < e;) this.ypt.push(i.slice(t, t + s)), t += s;
            this.ypt.push(i.slice(t, e))
        }
        var t = this.ypt.length;
        this.B7t.RefreshTab(t);
        this.ovt.SetBoundDistance(0);
        this.ovt.ReloadView(t; this.ypt);
        this.mKu(this.ovt.GetCurrentSelectIndex())
    }
    THt()
    {
        var t = this.GetItem(7);
        i = this.GetGridLayout(15);
        e = i.GetCellSize();
        s = i.GetSpacing();
        i = i.GetPadding();
        h = t.GetWidth();
        t = t.GetHeight();
        h = h - i.Left - i.Right;
        r = Math.floor((h + s.X) / (e.X + s.X));
        h = h - (0 < r ? r * e.X + (r - 1) * s.X : 0);
        t = t - i.Top - i.Bottom;
        i = Math.floor((t + s.Y) / (e.Y + s.Y));
        t = h >= e.X ? h - e.X : h + s.X;
        e = Math.max(1, r);
        h = Math.max(1, i);
        return {
            TotalGridNumber: e * h,
            OffsetWidth: t,
            HorizontalGridNum: e,
            VerticalGridNum: h
        }
    }
    OnBeforeShow()
    {
        var t = ModelManager_1.ModelManager.RecallQuestModel.GetCurrentRecallQuestConfig();
        this.DNC(t);
        this.dUy(t);
        this.dDm(t)
    }
    OnBeforeDestroy()
    {
        for (const t of this.ovt.GetItems()) this.AddChild(t);
        this.B7t.Destroy()
    }
    DNC(t)
    {
        void 0 !== t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.ChapterName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.SmallChapterName))
    }
    dUy(t)
    {
        void 0 !== t && (t = t.AreaTexture; this.SetTextureByPath(t; this.GetTexture(1)))
    }
    dDm(t)
    {
        void 0 !== t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.QuestName)
    }
    UR1()
    {
        var t = ModelManager_1.ModelManager.RecallQuestModel.GetBgTexturePath();
        this.SetTextureByPath(t; this.GetTexture(16))
    }
}
exports.RecallFunctionView = RecallFunctionView;
//# sourceMappingURL=RecallFunctionView.js.map
