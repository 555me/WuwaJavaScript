"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlBagItemView = exports.EStarShowReason = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
DangoBrawlBenchItemData_1 = require("../../Datas/DangoBrawlBenchItemData");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlStarUtil_1 = require("../../Util/DangoBrawlStarUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlGeneralStar_1 = require("../DangoBrawlGeneralStar");
DangoBrawlCombineGuideLineHost_1 = require("./DangoBrawlCombineGuideLineHost");
DangoBrawlViewCost_1 = require("./DangoBrawlViewCost");
DangoBrawlViewItemBase_1 = require("./DangoBrawlViewItemBase");
var EStarShowReason;
! function (t)
{
    t[t.None = 0] = "None";
    t[t.Selected = 1] = "Selected";
    t[t.Drag = 2] = "Drag";
    t[t.Hover = 4] = "Hover";
    t[t.Activating = 8] = "Activating"
}(EStarShowReason = exports.EStarShowReason || (exports.EStarShowReason = {}));
class DangoBrawlPnlBagItemView extends DangoBrawlViewItemBase_1.DangoBrawlViewItemBase
{
    constructor()
    {
        super(...arguments);
        this.EXS = void 0;
        this.RTv = [];
        this.gkv = void 0;
        this.IXS = void 0;
        this.TXS = void 0;
        this.W6S = t =>
        {
            this.RXS()
        };
        this.Y$S = (t, e) =>
        {
            this.RXS()
        };
        this.mXv = () =>
        {
            var t, e;
            void 0 !== this.gkv && (t = this.e8S?.GetDisplayCost() ?? 0; e = this.ActData.FightersServerData.GetSelfFighter()?.Cost ?? 0; this.gkv.RefreshOverLimitView(e < t))
        }
    }
    get wXS()
    {
        return this.ItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? this.ItemData : void 0
    }
    get LXS()
    {
        return this.ItemData instanceof DangoBrawlBenchItemData_1.DockyardBenchItemData ? this.ItemData : void 0
    }
    get e8S()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()
    }
    get PXS()
    {
        return this.GetTexture(18)
    }
    get bXS()
    {
        return this.GetTexture(24)
    }
    GetBoundRotate()
    {
        return void 0 !== this.wXS ? this.wXS.MyRotation : this.LXS?.MyRotation ?? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([9, UE.UIItem]);
        this.ComponentRegisterInfos.push([10, UE.UIItem]);
        this.ComponentRegisterInfos.push([11, UE.UIItem]);
        this.ComponentRegisterInfos.push([14, UE.UIItem]);
        this.ComponentRegisterInfos.push([15, UE.UIItem]);
        this.ComponentRegisterInfos.push([17, UE.UIItem]);
        this.ComponentRegisterInfos.push([18, UE.UITexture]);
        this.ComponentRegisterInfos.push([24, UE.UITexture]);
        this.ComponentRegisterInfos.push([19, UE.UIItem]);
        this.ComponentRegisterInfos.push([23, UE.UIItem]);
        this.ComponentRegisterInfos.push([25, UE.UIItem]);
        this.ComponentRegisterInfos.push([21, UE.UIItem]);
        this.ComponentRegisterInfos.push([22, UE.UIItem]);
        this.ComponentRegisterInfos.push([26, UE.UINiagara])
    }
    async OnBeforeStartAsync()
    {
        var t = this.DXS();
        await Promise.all([super.OnBeforeStartAsync();
this.LTv(t);
this.CXv()]);
        this.AXS();
        this.UXS();
        this.yWe(), ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.RegisterLineOwner(this.MyUid, this)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy(), ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.UnregisterLineOwner(this.MyUid, this);
        this.BXS();
        this.xXS();
        this.ClearCombineFlyTween()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.Y$S)
    }
    BXS()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.Y$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv)
    }
    RefreshView()
    {
        var t = this.GetBoundRotate();
        super.RefreshView();
        this.RefreshRotation(t);
        this.w9v();
        this.rXS();
        this.RefreshQualityFx(this.GetItem(21); this.GetItem(22); this.GetUiNiagara(26));
        this.RXS();
        this.ShouldLayoutInGrid() && this.GXS();
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !1)
    }
    CollectIconTextures(t)
    {
        super.CollectIconTextures(t), void 0 !== this.PXS && t.push(this.PXS), void 0 !== this.bXS && t.push(this.bXS)
    }
    RefreshRotation(t)
    {
        this.RefreshPosFromRotate(t);
        this.OXS(t)
    }
    SetSelectedVisualState(t)
    {
        super.SetSelectedVisualState(t);
        this.qXS(EStarShowReason.Selected, t)
    }
    UXS()
    {
        this.GetItem(25)?.SetRelativeScale3D(DangoBrawlUtil_1.DangoBrawlUtil.GetFxScale(this.ItemData.MyConfigId))
    }
    RXS()
    {
        var t = this.Touch?.GetInputPlatform();
        this.GetItem(23)?.SetUIActive(t === DangoBrawlDefine_1.EInputPlatform.Mobile && (this.Fsm?.CheckIsInState(this.Uid, InteractionStateDefine_1.EInteractionState.Holding) ?? !1) && (this.Operations?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) ?? !1))
    }
    PlayStarActiveSeq(t)
    {
        t < 0 || t >= this.RTv.length || (this.qXS(EStarShowReason.Activating, !0); this.RTv[t]?.PlayActiveSeq(() =>
        {
            this.qXS(EStarShowReason.Activating, !1)
        }))
    }
    PlayItemActiveSeq()
    {
        this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemActive)
    }
    OnDragSourceBegin()
    {
        super.OnDragSourceBegin();
        this.qXS(EStarShowReason.Drag, !0);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !0);
        this.RXS()
    }
    OnDragSourceEnd()
    {
        super.OnDragSourceEnd();
        this.qXS(EStarShowReason.Drag, !1);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !1);
        this.RXS()
    }
    OnMoving()
    {
        super.OnMoving();
        this.RefreshCombineLineAngles();
        this.FXS()
    }
    OnPointerEnter(t)
    {
        this.Touch?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockHoverEffect() || (super.OnPointerEnter(t); this.GetOwnerRootItem()?.SetAsLastHierarchy(); this.qXS(EStarShowReason.Hover, !0); this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !0))
    }
    OnPointerExit(t)
    {
        super.OnPointerExit(t);
        this.qXS(EStarShowReason.Hover, !1);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !1)
    }
    OnDangoBrawlLayerModeChanged(t)
    {
        super.OnDangoBrawlLayerModeChanged(t);
        this.DraggableComponent?.GetRootComponent()?.SetUIActive(!t)
    }
    GXS()
    {
        var t;
        void 0 !== this.wXS && void 0 !== this.RootItem && this.RootItem.IsValid() && (t = this.wXS.MyLeftTopPos; this.RootItem.SetUIRelativeLocation(new UE.Vector(t.ColIndex * this.GridSize, -t.RowIndex * this.GridSize, 0)))
    }
    async LTv(e)
    {
        var i = this.GetItem(10);
        a = (i?.SetUIActive(!1); this.GetItem(9));
        s = (a?.SetAlpha(0), a?.SetUIActive(!0), []);
        for (let t = 0; t < e; t++)
        {
            var r = LguiUtil_1.LguiUtil.CopyItem(i, a);
            n = (r.SetUIActive(!0), new DangoBrawlGeneralStar_1.DangoBrawlGeneralStar);
            this.RTv.push(n), s.push(n.CreateThenShowByActorAsync(r.GetOwner()))
        }
        await Promise.all(s)
    }
    ZFv(t)
    {
        this.GetItem(9)?.SetAlpha(t ? 1 : 0), t && (t = this.N7M(); this.OXS(t))
    }
    N7M()
    {
        var t = this.Touch?.DraggingVisual;
        return void 0 !== t && t.SourceUid === this.Uid || void 0 !== (t = this.Touch?.GetInteractionFsm().GetPayLoad()?.Visual) && t.SourceUid === this.Uid ? t.Rotate : this.GetBoundRotate()
    }
    qXS(t, e)
    {
        e = e ? this.EXS | t : this.EXS & ~t;
        e !== this.EXS && (this.EXS = e; this.ZFv(this.EXS !== EStarShowReason.None))
    }
    DXS()
    {
        return void 0 !== this.wXS ? this.wXS.MyStarPanelPosList.length : void 0 !== this.LXS ? DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.LXS.MyConfigId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0).length : 0
    }
    OXS(t)
    {
        void 0 !== this.wXS && void 0 !== this.LXS ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[RefreshStars]：背包数据与备战席数据同时存在！") : void 0 !== this.wXS ? this.NXS(t) : void 0 !== this.LXS && this.VXS(t)
    }
    async NXS(t)
    {
        await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame(), await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame();
        var e = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.wXS.MyConfigId, t);
        for (let t = 0; t < e.length && t < this.RTv.length; t++)
        {
            var i = e[t];
            this.RTv[t].SetUiRelativeLocation(new UE.Vector2D(i.ColIndex * this.GridSize, -i.RowIndex * this.GridSize))
        }
        this.FXS()
    }
    async VXS(t)
    {
        await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame(), await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame();
        var e;
        i = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.LXS.MyConfigId, t);
        for (let t = 0; t < this.RTv.length; t++) this.RTv[t].SetStarVisible(!1), t < i.length && (e = i[t]; this.RTv[t].SetUiRelativeLocation(new UE.Vector2D(e.ColIndex * this.GridSize, -e.RowIndex * this.GridSize)))
    }
    FXS()
    {
        DangoBrawlStarUtil_1.DangoBrawlStarUtil.RefreshStarFillByWorldPos(this.RTv; this.Touch?.GetBagDropZoneExtra(); this.ActData; this.MyUid)
    }
    async CXv()
    {
        var t = this.GetItem(11);
        void 0 !== t && t.IsValid() && (this.gkv = new DangoBrawlViewCost_1.DangoBrawlViewCost, await this.gkv.CreateThenShowByActorAsync(t.GetOwner()); this.gkv?.BindData(this.ItemData.MyConfigId))
    }
    GetWeightRootItem()
    {
        return this.GetItem(11)
    }
    w9v()
    {
        var t, e;
        void 0 !== this.gkv && (this.gkv.BindData(this.ItemData.MyConfigId); t = this.e8S?.GetDisplayCost() ?? 0; e = this.ActData.FightersServerData.GetSelfFighter()?.Cost ?? 0; this.gkv.RefreshOverLimitView(e < t))
    }
    rXS()
    {
        var t = !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.ItemData.MyConfigId)?.IsSpeItem;
        this.GetItem(17)?.SetUIActive(t)
    }
    AXS()
    {
        var t = this.GetItem(15);
        e = this.GetItem(14);
        void 0 === t || void 0 === e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[BagItemView] InitCombineLines template or container null uid=" + this.ItemData?.MyUid) : (this.IXS?.Destroy(); this.IXS = new DangoBrawlCombineGuideLineHost_1.DangoBrawlCombineGuideLineHost(this; this.GetDragSourceKind(); this.ActData, t, e))
    }
    xXS()
    {
        this.IXS?.Destroy();
        this.IXS = void 0
    }
    RefreshCombineLineAngles()
    {
        this.IXS?.RefreshAnglesAndPartners()
    }
    RebuildCombineGuideLinesIfShowing()
    {
        this.IXS?.RebuildShowing()
    }
    SetCombineGuideLineReason(t, e)
    {
        e && !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode(!1) ? this.IXS?.SetReason(t, !0) : this.IXS?.SetReason(t, e)
    }
    ClearCombineFlyTween()
    {
        this.TXS?.Destroy();
        this.TXS = void 0
    }
    async PlayCombineSubAsync(t)
    {
        var e = this.GetItem(19);
        i = e?.GetParentAsUIItem();
        if (void 0 !== e && e.IsValid() && void 0 !== i && i.IsValid())
        {
            const n = e;
            var i = i.GetLGUISpaceAbsolutePosition();
            a = this.RootItem?.GetLGUISpaceAbsolutePosition() ?? i;
            s = .5 * (this.RootItem?.GetWidth() ?? 0);
            r = .5 * (this.RootItem?.GetHeight() ?? 0);
            const o = a.X + s - i.X;
            h = a.Y - r - i.Y;
            _ = t.X - i.X;
            l = t.Y - i.Y;
            g = (e.SetUIRelativeLocation(new UE.Vector(o, h, 0)); e.SetUIActive(!0); this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinB); this.ClearCombineFlyTween(); this.TXS = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
            this.TXS.BindUpdateTween(t =>
            {
                var e;
                n.IsValid() && (e = o + (_ - o) * t; t = h + (l - h) * t; n.SetUIRelativeLocation(new UE.Vector(e, t, 0)))
            });
            this.TXS.BindCompleteTween(() =>
            {
                n.IsValid() && n.SetUIActive(!1);
                g.SetResult(void 0)
            });
            this.TXS.PlayTween(0, 1, DangoBrawlDefine_1.DangoBrawlConst.CombineSubFlyDuration), await g.Promise
        }
    }
    async PlayCombineMainAsync()
    {
        var t;
        void 0 !== this.SequencePlayer && (t = new CustomPromise_1.CustomPromise, await this.SequencePlayer.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinA, t))
    }
    async PlayCombineFinishAsync()
    {
        var t, e;
        void 0 !== this.SequencePlayer && (t = new CustomPromise_1.CustomPromise; e = (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.MyConfigId)?.Quality ?? 0) >= DangoBrawlDefine_1.EDangoBrawlItemQuality.Orange ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinFinishRG : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinFinish, await this.SequencePlayer.PlaySequenceAsync(e, t))
    }
    GetCombineFxAbsPos()
    {
        var t = this.RootItem?.GetLGUISpaceAbsolutePosition() ?? new UE.Vector(0, 0, 0);
        e = .5 * (this.RootItem?.GetWidth() ?? 0);
        i = .5 * (this.RootItem?.GetHeight() ?? 0);
        return new UE.Vector(t.X + e, t.Y - i, 0)
    }
    GetOwnerUid()
    {
        return this.MyUid
    }
    GetOwnerConfigId()
    {
        return this.MyConfigId
    }
    GetOwnerRootItem()
    {
        return this.RootItem
    }
    NotifyAsPartner(t, e)
    {
        this.IXS?.SetPartnerReason(t, e)
    }
    RefreshLineAngles()
    {
        this.IXS?.RefreshAngles()
    }
}
exports.DangoBrawlPnlBagItemView = DangoBrawlPnlBagItemView;
//# sourceMappingURL=DangoBrawlPnlBagItemView.js.map
