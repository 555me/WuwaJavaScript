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
        this.YGS = void 0;
        this.RTv = [];
        this.gkv = void 0;
        this.zGS = void 0;
        this.JGS = void 0;
        this.vPS = t =>
        {
            this.ZGS()
        };
        this.ExS = (t, e) =>
        {
            this.ZGS()
        };
        this.qQv = () =>
        {
            var t, e;
            void 0 !== this.gkv && (t = this.wPS?.GetDisplayCost() ?? 0; e = this.ActData.FightersServerData.GetSelfFighter()?.Cost ?? 0; this.gkv.RefreshOverLimitView(e < t))
        }
    }
    get eOS()
    {
        return this.ItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? this.ItemData : void 0
    }
    get tOS()
    {
        return this.ItemData instanceof DangoBrawlBenchItemData_1.DockyardBenchItemData ? this.ItemData : void 0
    }
    get wPS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()
    }
    get iOS()
    {
        return this.GetTexture(18)
    }
    get rOS()
    {
        return this.GetTexture(24)
    }
    GetBoundRotate()
    {
        return void 0 !== this.eOS ? this.eOS.MyRotation : this.tOS?.MyRotation ?? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0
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
        var t = this.oOS();
        await Promise.all([super.OnBeforeStartAsync();
this.LTv(t);
this.NQv()]);
        this.nOS();
        this.sOS();
        this.yWe(), ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.RegisterLineOwner(this.MyUid, this)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy(), ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry()?.UnregisterLineOwner(this.MyUid, this);
        this.aOS();
        this.hOS();
        this.ClearCombineFlyTween()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ExS)
    }
    aOS()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ExS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv)
    }
    RefreshView()
    {
        var t = this.GetBoundRotate();
        super.RefreshView();
        this.RefreshRotation(t);
        this.w9v();
        this.bGS();
        this.lOS();
        this.ZGS();
        this.ShouldLayoutInGrid() && this._OS();
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !1)
    }
    CollectIconTextures(t)
    {
        super.CollectIconTextures(t), void 0 !== this.iOS && t.push(this.iOS), void 0 !== this.rOS && t.push(this.rOS)
    }
    RefreshRotation(t)
    {
        this.RefreshPosFromRotate(t);
        this.uOS(t)
    }
    SetSelectedVisualState(t)
    {
        super.SetSelectedVisualState(t);
        this.cOS(EStarShowReason.Selected, t)
    }
    sOS()
    {
        this.GetItem(25)?.SetRelativeScale3D(DangoBrawlUtil_1.DangoBrawlUtil.GetFxScale(this.ItemData.MyConfigId))
    }
    ZGS()
    {
        var t = this.Touch?.GetInputPlatform();
        this.GetItem(23)?.SetUIActive(t === DangoBrawlDefine_1.EInputPlatform.Mobile && (this.Fsm?.CheckIsInState(this.Uid, InteractionStateDefine_1.EInteractionState.Holding) ?? !1) && (this.Operations?.CanExecute(DangoBrawlDefine_1.EDangoBrawlOptionType.Confim) ?? !1))
    }
    PlayStarActiveSeq(t)
    {
        t < 0 || t >= this.RTv.length || (this.cOS(EStarShowReason.Activating, !0); this.RTv[t]?.PlayActiveSeq(() =>
        {
            this.cOS(EStarShowReason.Activating, !1)
        }))
    }
    PlayItemActiveSeq()
    {
        this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemActive)
    }
    OnDragSourceBegin()
    {
        super.OnDragSourceBegin();
        this.cOS(EStarShowReason.Drag, !0);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !0);
        this.ZGS()
    }
    OnDragSourceEnd()
    {
        super.OnDragSourceEnd();
        this.cOS(EStarShowReason.Drag, !1);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Drag, !1);
        this.ZGS()
    }
    OnMoving()
    {
        super.OnMoving();
        this.RefreshCombineLineAngles();
        this.dOS()
    }
    OnPointerEnter(t)
    {
        this.Touch?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockHoverEffect() || (super.OnPointerEnter(t); this.GetOwnerRootItem()?.SetAsLastHierarchy(); this.cOS(EStarShowReason.Hover, !0); this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !0))
    }
    OnPointerExit(t)
    {
        super.OnPointerExit(t);
        this.cOS(EStarShowReason.Hover, !1);
        this.SetCombineGuideLineReason(DangoBrawlDefine_1.ECombineLineShowReason.Hover, !1)
    }
    OnDangoBrawlLayerModeChanged(t)
    {
        super.OnDangoBrawlLayerModeChanged(t);
        this.DraggableComponent?.GetRootComponent()?.SetUIActive(!t)
    }
    _OS()
    {
        var t;
        void 0 !== this.eOS && void 0 !== this.RootItem && this.RootItem.IsValid() && (t = this.eOS.MyLeftTopPos; this.RootItem.SetUIRelativeLocation(new UE.Vector(t.ColIndex * this.GridSize, -t.RowIndex * this.GridSize, 0)))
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
        this.GetItem(9)?.SetAlpha(t ? 1 : 0), t && (t = void 0 !== this.Touch && this.Touch.DraggingUid === this.Uid && void 0 !== this.Touch.DraggingVisual ? this.Touch.DraggingVisual.Rotate : this.GetBoundRotate(); this.uOS(t))
    }
    cOS(t, e)
    {
        e = e ? this.YGS | t : this.YGS & ~t;
        e !== this.YGS && (this.YGS = e; this.ZFv(this.YGS !== EStarShowReason.None))
    }
    oOS()
    {
        return void 0 !== this.eOS ? this.eOS.MyStarPanelPosList.length : void 0 !== this.tOS ? DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.tOS.MyConfigId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0).length : 0
    }
    uOS(t)
    {
        void 0 !== this.eOS && void 0 !== this.tOS ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[RefreshStars]：背包数据与备战席数据同时存在！") : void 0 !== this.eOS ? this.mOS(t) : void 0 !== this.tOS && this.gOS(t)
    }
    async mOS(t)
    {
        await Promise.resolve(), await Promise.resolve();
        var e = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.eOS.MyConfigId, t);
        for (let t = 0; t < e.length && t < this.RTv.length; t++)
        {
            var i = e[t];
            this.RTv[t].SetUiRelativeLocation(new UE.Vector2D(i.ColIndex * this.GridSize, -i.RowIndex * this.GridSize))
        }
        this.dOS()
    }
    async gOS(t)
    {
        await Promise.resolve(), await Promise.resolve();
        var e;
        i = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.tOS.MyConfigId, t);
        for (let t = 0; t < this.RTv.length; t++) this.RTv[t].SetStarVisible(!1), t < i.length && (e = i[t]; this.RTv[t].SetUiRelativeLocation(new UE.Vector2D(e.ColIndex * this.GridSize, -e.RowIndex * this.GridSize)))
    }
    dOS()
    {
        DangoBrawlStarUtil_1.DangoBrawlStarUtil.RefreshStarFillByWorldPos(this.RTv; this.Touch?.GetBagDropZoneExtra(); this.ActData; this.MyUid)
    }
    async NQv()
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
        void 0 !== this.gkv && (this.gkv.BindData(this.ItemData.MyConfigId); t = this.wPS?.GetDisplayCost() ?? 0; e = this.ActData.FightersServerData.GetSelfFighter()?.Cost ?? 0; this.gkv.RefreshOverLimitView(e < t))
    }
    bGS()
    {
        var t = !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.ItemData.MyConfigId)?.IsSpeItem;
        this.GetItem(17)?.SetUIActive(t)
    }
    lOS()
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.ItemData.MyConfigId);
        e = t?.Quality ?? 0;
        t = t?.UINiagaraType ?? 0;
        i = 1 === t;
        t = 2 === t;
        a = !i && !t && e >= DangoBrawlDefine_1.EDangoBrawlItemQuality.Orange;
        i = (this.GetItem(21)?.SetUIActive(i); this.GetItem(22)?.SetUIActive(t); this.GetUiNiagara(26));
        i?.SetUIActive(a), i?.SetRelativeScale3D(DangoBrawlUtil_1.DangoBrawlUtil.GetFxScale(this.ItemData.MyConfigId)), i?.SetChangeColor(e >= DangoBrawlDefine_1.EDangoBrawlItemQuality.Red, i.changeColor)
    }
    nOS()
    {
        var t = this.GetItem(15);
        e = this.GetItem(14);
        void 0 === t || void 0 === e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[BagItemView] InitCombineLines template or container null uid=" + this.ItemData?.MyUid) : (this.zGS?.Destroy(); this.zGS = new DangoBrawlCombineGuideLineHost_1.DangoBrawlCombineGuideLineHost(this; this.GetDragSourceKind(); this.ActData, t, e))
    }
    hOS()
    {
        this.zGS?.Destroy();
        this.zGS = void 0
    }
    RefreshCombineLineAngles()
    {
        this.zGS?.RefreshAnglesAndPartners()
    }
    RebuildCombineGuideLinesIfShowing()
    {
        this.zGS?.RebuildShowing()
    }
    SetCombineGuideLineReason(t, e)
    {
        e && !DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode(!1) ? this.zGS?.SetReason(t, !0) : this.zGS?.SetReason(t, e)
    }
    ClearCombineFlyTween()
    {
        this.JGS?.Destroy();
        this.JGS = void 0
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
            g = (e.SetUIRelativeLocation(new UE.Vector(o, h, 0)); e.SetUIActive(!0); this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinB); this.ClearCombineFlyTween(); this.JGS = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
            this.JGS.BindUpdateTween(t =>
            {
                var e;
                n.IsValid() && (e = o + (_ - o) * t; t = h + (l - h) * t; n.SetUIRelativeLocation(new UE.Vector(e, t, 0)))
            });
            this.JGS.BindCompleteTween(() =>
            {
                n.IsValid() && n.SetUIActive(!1);
                g.SetResult(void 0)
            });
            this.JGS.PlayTween(0, 1, DangoBrawlDefine_1.DangoBrawlConst.CombineSubFlyDuration), await g.Promise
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
        this.zGS?.SetPartnerReason(t, e)
    }
    RefreshLineAngles()
    {
        this.zGS?.RefreshAngles()
    }
}
exports.DangoBrawlPnlBagItemView = DangoBrawlPnlBagItemView;
//# sourceMappingURL=DangoBrawlPnlBagItemView.js.map
