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
MapComponent_1 = require("../../Map/Base/MapComponent");
PhantomArenaMapEntrancePanel_1 = require("../../PhantomArena/Prepare/Entrance/PhantomArenaMapEntrancePanel");
class WorldMapExtraUiPanelComponent extends MapComponent_1.MapComponent
{

    constructor()
    {

        super(...arguments);
        this.iaf = new Stack_1.Stack;
        this.OnExtraUiViewOpened = void 0;
        this.OnExtraUiViewClosed = void 0;
        this.raf = void 0;
        this.oaf = (e, t) =>
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 87, "更新地图外部二级界面的标记类型", ["markType", e], ["visible", t]), ModelManager_1.ModelManager.MapModel?.IsExtraUiMarkTypeVisible(2, e) !== t && (ModelManager_1.ModelManager.MapModel?.UpdateExtraUiMarkTypeVisible(2, e, t); this.WorldMapUiComponent?.UpdateMarkItems(!0))
        };
        this.OnPointerDrag = e =>
        {

            ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem();
            this.iaf.Peek()?.OnPointerDrag(e)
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
        this.LogError(63, "[地图系统]->二级界面组件没有附加到容器下！")
    }
    OnAdd()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapExtraMarkTypeVisibleChange; this.oaf)
    }
    OnRemove()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapExtraMarkTypeVisibleChange; this.oaf)
    }
    OpenUi(e, t, i)
    {

        var r = this.iaf.Peek();
        if (r)
        {

            if (r.PanelName === e) return this.LogInfo(87, "外部二级界面无需打开，直接处理逻辑", ["panelName", e]), void r.OnHandleShowParam?.(i);
            r.Hide()
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 87, "打开地图外部二级界面", ["panelName", e]);
        r = WorldMapExtraUiPanelComponent.WdC[e];
        const a = new r[0](e, this);
        a.OpenParam = i;
        this.iaf.Push(a), a.CreateThenShowByResourceIdAsync(r[1], t).then(() =>
        {

            this.naf(a)
        })
    }
    CloseUi(e)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 87, "关闭地图外部二级界面", ["panelName", e.PanelName], ["ComponentId", e.ComponentId]);
        var t = this.iaf.Peek();
        t ? (t === e ? (this.iaf.Pop(), e.Destroy()) : this.iaf.Delete(e) && e.Destroy(); this.saf(); this.iaf.Peek()?.Show()) : this.LogError(87, "关闭地图外部二级界面失败，栈中没有元素", ["panelName", e.PanelName], ["ComponentId", e.ComponentId])
    }
    naf(e)
    {

        this.OnExtraUiViewOpened?.(e);
        this.tOt(!0);
        this.RefreshDragAndScaleParam();
        this.Y1g(), ModelManager_1.ModelManager.WorldMapModel.WorldExtraUiCount++
    }
    saf()
    {

        this.OnExtraUiViewClosed?.();
        this.tOt(!1);
        this.RefreshDragAndScaleParam();
        this.Y1g(), ModelManager_1.ModelManager.WorldMapModel.WorldExtraUiCount--
    }
    get IsExtraUiViewOpened()
    {

        return 0 < this.iaf.Size
    }
    tOt(e)
    {

        this.WorldMapUiComponent && (e && 1 === this.iaf.Size && (this.raf = this.WorldMapUiComponent.ScaleComponent.ScaleSlider); e = this.aaf(e)) && (this.WorldMapUiComponent.ScaleComponent.ScaleSlider = e)
    }
    aaf(e)
    {

        return e || 0 !== this.iaf.Size ? this.iaf.Peek()?.GetScaleSlider?.() : this.raf
    }
    ClickEmpty(e)
    {

        ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem();
        this.iaf.Peek()?.OnClickEmpty?.(e)
    }
    ClickSingleMark(e)
    {

        this.ClearClickItem();
        this.SetClickItem(e);
        this.iaf.Peek()?.OnClickMarkItem?.(e)
    }
    ClickMarks(e, t)
    {

        ControllerHolder_1.ControllerHolder.WorldMapController.ClearFocalMarkItem();
        this.iaf.Peek()?.OnClickMarks?.(e, t)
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

        return this.iaf.Peek()?.GetTileNum()
    }
    get IsShowPlayerMark()
    {

        return this.iaf.Peek()?.GetIsShowPlayerMark() ?? !0
    }
    RSf()
    {

        var e;
        0 === this.MapDefaultScale || 0 === this.MapMaxScale || 0 === this.MapMinScale ? ModelManager_1.ModelManager.WorldMapModel.ResetMapScale() : (ModelManager_1.ModelManager.WorldMapModel.MapScaleMax = this.MapMaxScale / this.MapDefaultScale; ModelManager_1.ModelManager.WorldMapModel.MapScaleMin = this.MapMinScale / this.MapDefaultScale; e = this.MapDefaultScale / 100; ModelManager_1.ModelManager.WorldMapModel.MapScale = e);
        this.WorldMapUiComponent?.ScaleComponent.Initialize()
    }
    wSf()
    {

        this.TileNum ? this.WorldMapUiComponent?.Map?.UpdateDraggableParams(this.TileNum) : this.WorldMapUiComponent?.Map?.ResetDraggableParams();
        this.WorldMapUiComponent?.RecalculateMapSize()
    }
    Y1g()
    {

        this.WorldMapUiComponent?.InitSelfPlayerMark()
    }
    RefreshDragAndScaleParam()
    {

        this.wSf();
        this.RSf()
    }
}(exports.WorldMapExtraUiPanelComponent = WorldMapExtraUiPanelComponent).WdC = {

    PhantomArenaMapEntrance: [PhantomArenaMapEntrancePanel_1.PhantomArenaMapEntrancePanel, "UiView_SoundRemnantArenaMap"]
};
//# sourceMappingURL=WorldMapExtraUiPanelComponent.js.map
