"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapExtraUiPanelComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Stack_1 = require("../../../../Core/Container/Stack");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiSequenceOncePlayPanel_1 = require("../../../Ui/Common/UiSequenceOncePlayPanel");
UiAudioModel_1 = require("../../../Ui/UiAudioModel");
MapComponent_1 = require("../../Map/Base/MapComponent");
PhantomArenaMapEntrancePanel_1 = require("../../PhantomArena/Prepare/Entrance/PhantomArenaMapEntrancePanel");
SheriffMapPanel_1 = require("../../Sheriff/View/Map/SheriffMapPanel");
class WorldMapExtraUiPanelComponent extends MapComponent_1.MapComponent
{
    constructor()
    {
        super(...arguments);
        this.iaf = new Stack_1.Stack;
        this.OnExtraUiViewOpened = void 0;
        this.OnExtraUiViewClosed = void 0;
        this.raf = void 0;
        this.nT0 = void 0;
        this.sT0 = !0;
        this.QHv = () =>
        {
            this.RefreshDragAndScaleParam()
        };
        this.OnPointerDrag = e =>
        {
            return ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem(), !!this.iaf.Peek()?.OnPointerDrag(e)
        }
    }
    get ComponentType()
    {
        return 19
    }
    get WorldMapUiComponent()
    {
        var e = this.Parent;
        if (void 0 !== e) return e;
        this.LogError(64, "[地图系统]->二级界面组件没有附加到容器下！")
    }
    OnAdd()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapAfterChangeMap; this.QHv)
    }
    OnRemove()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapAfterChangeMap; this.QHv);
        this.CloseAllUi()
    }
    async OpenUi(e, t, i)
    {
        var a = this.iaf.Peek();
        if (a)
        {
            if (a.PanelName === e) return this.LogInfo(88, "外部二级界面无需打开，直接处理逻辑", ["panelName", e]), void a.OnHandleShowParam?.(i);
            a.Hide()
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 88, "打开地图外部二级界面", ["panelName", e]);
        a = WorldMapExtraUiPanelComponent.WdC[e];
        e = new a[0](e, this);
        e.SetOpenParam(i);
        this.iaf.Push(e);
        this.Bev();
        i = e.GetStartSequenceInfo();
        i && (this.ZgS(), await UiSequenceOncePlayPanel_1.UiSequenceOncePlayPanel.PlayAsync(i.ResourceId, t, i.SequenceType); this.RefreshExtraMark()), await e.CreateThenShowByResourceIdAsync(a[1], t);
        this.naf(e)
    }
    CloseUi(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 88, "关闭地图外部二级界面", ["panelName", e.PanelName], ["ComponentId", e.ComponentId]);
        var t = this.iaf.Peek();
        t ? (t === e ? (this.iaf.Pop(); this.XHv(), e.Destroy()) : this.iaf.Delete(e) && (this.XHv(), e.Destroy()); this.saf(e); this.iaf.Peek()?.Show()) : this.LogError(88, "关闭地图外部二级界面失败，栈中没有元素", ["panelName", e.PanelName], ["ComponentId", e.ComponentId])
    }
    CloseAllUi()
    {
        for (; !this.iaf.Empty;) this.CloseUi(this.iaf.Peek())
    }
    Bev()
    {
        this.RefreshExtraMark();
        this.sMy();
        this.aT0(!0);
        this.Y1g();
        this.RefreshDragAndScaleParam();
        this.aMy()
    }
    XHv()
    {
        this.RefreshExtraMark()
    }
    naf(e)
    {
        this.OnExtraUiViewOpened?.(e);
        this.tOt(!0);
        this.lT0(!0);
        this.oXv(e), ModelManager_1.ModelManager.WorldMapModel.WorldExtraUiCount++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldMapExtraUiOpen, e.PanelName);
        this.UpdateMarkItems()
    }
    saf(e)
    {
        this.OnExtraUiViewClosed?.();
        this.tOt(!1);
        this.RefreshDragAndScaleParam();
        this.aT0(!1);
        this.Y1g();
        this.lT0(!1);
        this.aMy();
        this.sMy();
        this.nXv(e), ModelManager_1.ModelManager.WorldMapModel.WorldExtraUiCount--, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldMapExtraUiClose, e.PanelName);
        this.UpdateMarkItems()
    }
    oXv(e)
    {
        var t = e.GetBackgroundMusicAudioEvent();
        i = e.GetRootActor();
        t && i && UiAudioModel_1.UiAudioModel.SetLoopAudioEventShow(e.ComponentId, i, t)
    }
    nXv(e)
    {
        var t = e.GetBackgroundMusicAudioEvent();
        i = e.GetRootActor();
        t && i && UiAudioModel_1.UiAudioModel.SetLoopAudioEventDestroy(e.ComponentId, i, t)
    }
    get IsExtraUiViewOpened()
    {
        return 0 < this.iaf.Size
    }
    tOt(e)
    {
        this.WorldMapUiComponent && (e && 1 === this.iaf.Size && (this.raf = this.WorldMapUiComponent.ScaleComponent.ScaleSlider); e = this.aaf(); this.WorldMapUiComponent.ScaleComponent.ScaleSlider = e; this.WorldMapUiComponent?.ScaleComponent.Initialize())
    }
    aaf()
    {
        return this.iaf.Peek()?.GetScaleSlider?.() ?? this.raf
    }
    ClickEmpty(e)
    {
        return !!this.iaf.Peek()?.OnClickEmpty(e) && (ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem(), !0)
    }
    ClickSingleMark(e)
    {
        var t = this.iaf.Peek()?.OnClickMarkItem(e);
        return !!t?.IsExtraUiLogic && (t?.IsNeedSelected && (this.ClearClickItem(); this.SetClickItem(e)), !0)
    }
    ClickMarks(e, t)
    {
        return !!this.iaf.Peek()?.OnClickMarks(e, t) && (ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem(), !0)
    }
    GetCustomClickRange()
    {
        return this.iaf.Peek()?.GetCustomClickRange()
    }
    SetClickItem(e)
    {
        var t, i;
        e.IsOutOfBound && this.WorldMapUiComponent?.MoveComponent.SetMapPosition(e, !0, 1, void 0, void 0, !0, !0);
        this.WorldMapUiComponent.ClickedItem = e;
        this.WorldMapUiComponent?.ClickedItem?.SetSelected(!0);
        this.WorldMapUiComponent?.UpdateSingleMarkItem(e, !0);
        this.WorldMapUiComponent?.ClickedItem.IsMultiMap() ? (e = this.WorldMapUiComponent?.ClickedItem.GetMultiMapId(), (e = ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigById(e)) && (t = 0 < e.Area.length ? e.Area[0] : this.WorldMapUiComponent?.Map.GetWorldMapCenterAreaId(); i = e.GroupId; e = e.Floor; this.WorldMapUiComponent?.MultiFloorComponent.SelectMultiMapFloor(t, i, e, !0))) : this.WorldMapUiComponent?.MultiFloorComponent.DeSelectMultiMapFloor()
    }
    ClearClickItem()
    {
        this.WorldMapUiComponent?.ClickedItem && (this.WorldMapUiComponent.ClickedItem.IsIgnoreScaleShow = !1; this.WorldMapUiComponent.ClickedItem.SetSelected(!1); this.WorldMapUiComponent.UpdateSingleMarkItem(this.WorldMapUiComponent.ClickedItem, !0); this.WorldMapUiComponent.ClickedItem = void 0)
    }
    get IsEnableMapScale()
    {
        var e = this.iaf.Peek();
        return !e || (e.GetIsEnableMapScale() ?? !0)
    }
    get IsEnableMapCursorButton()
    {
        var e = this.iaf.Peek();
        return !e || (e.GetIsEnableMapCursorButton() ?? !0)
    }
    get MapDefaultScale()
    {
        return this.iaf.Peek()?.GetDefaultMapScale() ?? 0
    }
    get MapMaxScale()
    {
        return this.iaf.Peek()?.GetMaxMapScale() ?? 0
    }
    get MapMinScale()
    {
        return this.iaf.Peek()?.GetMinMapScale() ?? 0
    }
    get TileNum()
    {
        var e = this.iaf.Peek()?.GetTileRange();
        if (e)
        {
            var t = {
                MaxX: -1 / 0,
                MinX: 1 / 0,
                MaxY: -1 / 0,
                MinY: 1 / 0
            };
            for (const r of e)
            {
                var i = r.split("_");
                a = Number(i[0]);
                i = Number(i[1]);
                t.MaxX = Math.max(a, t.MaxX);
                t.MinX = Math.min(a, t.MinX);
                t.MaxY = Math.max(i, t.MaxY);
                t.MinY = Math.min(i, t.MinY)
            }
            return t
        }
    }
    get IsShowPlayerMark()
    {
        return this.iaf.Peek()?.GetIsShowPlayerMark() ?? !0
    }
    RefreshScaleParam()
    {
        var e;
        0 === this.MapDefaultScale || 0 === this.MapMaxScale || 0 === this.MapMinScale ? (ModelManager_1.ModelManager.WorldMapModel.InitScaleTier(), ModelManager_1.ModelManager.WorldMapModel.ResetMapScale()) : (ModelManager_1.ModelManager.WorldMapModel.MapScaleMax = this.MapMaxScale / this.MapDefaultScale; ModelManager_1.ModelManager.WorldMapModel.MapScaleMin = this.MapMinScale / this.MapDefaultScale; e = this.MapDefaultScale / 100; ModelManager_1.ModelManager.WorldMapModel.MapScale = e);
        this.WorldMapUiComponent?.ScaleComponent.Initialize()
    }
    wSf()
    {
        this.TileNum ? (this.WorldMapUiComponent?.Map?.UpdateDraggableParams(this.TileNum), ModelManager_1.ModelManager.MapModel?.SetExtraUiTileRange(2; this.TileNum)) : (this.WorldMapUiComponent?.Map?.ResetDraggableParams(), ModelManager_1.ModelManager.MapModel?.ClearExtraUiTileRange(2));
        this.WorldMapUiComponent?.RecalculateMapSize()
    }
    Y1g()
    {
        this.WorldMapUiComponent?.InitSelfPlayerMark()
    }
    aT0(e)
    {
        var t = this.WorldMapUiComponent?.Map?.MapTileMgr;
        if (t)
        {
            e && 1 === this.iaf.Size && (this.nT0 = t.OpenFogSet);
            var i = this.iaf.Peek()?.GetUnlockFogs();
            if (i && this.nT0)
            {
                var a = new Set;
                for (const r of this.nT0) i.includes(r) && a.add(r);
                t.OpenFogSet = a
            }
            else t.OpenFogSet = this.nT0;
            t.UpdateOpenArea()
        }
    }
    RefreshDragAndScaleParam()
    {
        this.wSf();
        this.RefreshScaleParam()
    }
    UpdateMarkItems()
    {
        this.WorldMapUiComponent?.UpdateMarkItems(!0)
    }
    ZgS()
    {
        var e = this.iaf.Peek();
        e?.GetExtraMarkTypes() && ModelManager_1.ModelManager.MapModel?.InitExtraUiMarkType(2), e?.GetExtraMarkIds() && ModelManager_1.ModelManager.MapModel?.InitExtraUiMarkId(2);
        this.UpdateMarkItems()
    }
    RefreshExtraMark()
    {
        ModelManager_1.ModelManager.MapModel?.ClearExtraUiMarkType(2);
        var e = this.iaf.Peek()?.GetExtraMarkTypes();
        if (e)
            for (const a of e)
            {
                ModelManager_1.ModelManager.MapModel?.AddExtraUiMarkType(2, a);
                var t = this.WorldMapUiComponent?.Map?.GetMarkItemsByType(a);
                if (t)
                    for (var [, i] of t) i.NeedPlayStartSequence = !0
            }
        ModelManager_1.ModelManager.MapModel?.ClearExtraUiMarkId(2);
        e = this.iaf.Peek()?.GetExtraMarkIds();
        if (e)
            for (const r of e) ModelManager_1.ModelManager.MapModel?.AddExtraUiMarkId(2, r)
    }
    lT0(e)
    {
        e && 1 === this.iaf.Size && (this.sT0 = ModelManager_1.ModelManager.WorldMapModel.IsCanAutoPilotTrack);
        e = this.iaf.Peek();
        ModelManager_1.ModelManager.WorldMapModel.IsCanAutoPilotTrack = e ? e.GetIsCanAutoPilotTrack() : this.sT0
    }
    aMy()
    {
        var e = this.iaf.Peek();
        ModelManager_1.ModelManager.WorldMapModel.IsMapRangeVisible = e?.GetIsMapRangeVisible() ?? !0;
        this.WorldMapUiComponent?.Map?.MapRangePanel?.CheckExploreMarkRangeInfo()
    }
    sMy()
    {
        var e = this.iaf.Peek();
        ModelManager_1.ModelManager.WorldMapModel.IsMultiMapVisible = e?.GetIsMultiMapVisible() ?? !0;
        this.WorldMapUiComponent?.MultiFloorComponent.UpdateMultiMap()
    }
    HideTopPanel()
    {
        var e = this.iaf.Peek();
        return !!e && (e.Hide(), !0)
    }
    ShowTopPanel()
    {
        var e = this.iaf.Peek();
        return !!e && (e.Show(), !0)
    }
}(exports.WorldMapExtraUiPanelComponent = WorldMapExtraUiPanelComponent).WdC = {
    PhantomArenaMapEntrance: [PhantomArenaMapEntrancePanel_1.PhantomArenaMapEntrancePanel, "UiView_SoundRemnantArenaMap"],
    SheriffMapPanel: [SheriffMapPanel_1.SheriffMapPanel, "UiView_SkyEyesMap"]
};
//# sourceMappingURL=WorldMapExtraUiPanelComponent.js.map
