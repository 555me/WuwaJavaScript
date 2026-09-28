"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapUiEntity = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
MapMark_1 = require("../../../../Core/Define/Config/MapMark");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayer_1 = require("../../../Ui/UiLayer");
MapEntity_1 = require("../../Map/Base/MapEntity");
MapDefine_1 = require("../../Map/MapDefine");
MapUtil_1 = require("../../Map/MapUtil");
MapLogger_1 = require("../../Map/Misc/MapLogger");
MapGamePlayRequestPreemptiveFrameQueue_1 = require("../../Map/View/BaseMap/Assistant/MapFrameTaskQueue/MapGamePlayRequestPreemptiveFrameQueue");
MapUpdateTaskPreemptiveFrameQueue_1 = require("../../Map/View/BaseMap/Assistant/MapFrameTaskQueue/MapUpdateTaskPreemptiveFrameQueue");
ScreenShotManager_1 = require("../../ScreenShot/ScreenShotManager");
WorldMapUtil_1 = require("../WorldMapUtil");
RAD_2_DEG = 180 / Math.PI;
DEG_PI_4 = 90;
class WorldMapUiEntity extends MapEntity_1.MapEntity
{
    constructor()
    {
        super(...arguments);
        this.jYa = void 0;
        this.WYa = void 0;
        this.QYa = void 0;
        this.ClickedItem = void 0;
        this.BoxTransitionPlaySequenceFunction = void 0;
        this.BoxScreenCaptureTexture = void 0;
        this.du_ = new MapGamePlayRequestPreemptiveFrameQueue_1.MapGamePlayRequestPreemptiveFrameQueue(200);
        this.f8_ = new MapUpdateTaskPreemptiveFrameQueue_1.MapUpdateTaskPreemptiveFrameQueue(1500);
        this.IsBoxTransitioning = !1;
        this.$iM = (t, e) =>
        {
            0 !== e && 6 !== e && this.WiM(t)
        };
        this.n4o = (s, a, r) =>
        {
            if (this.ClickedItem) this.MoveComponent.PushMap(this.ClickedItem, !1);
            else
            {
                let t = void 0;
                e = void 0;
                var h = Vector2D_1.Vector2D.Create(this.Map.GetRootItem().GetAnchorOffset());
                n = this.MoveComponent.TweenTarget;
                let i = void 0;
                switch (r)
                {
                    case 1:
                    case 2:
                    case 3:
                    case 4:
                    case 5:
                        i = this.s4o()
                }
                r = 0 === s ? 1 : a / s;
                i ? (t = h.SubtractionEqual(i).MultiplyEqual(r).AdditionEqual(i), n && (e = n.SubtractionEqual(i).MultiplyEqual(r).AdditionEqual(i))) : (t = h.MultiplyEqual(r), n && (e = n.MultiplyEqual(r)));
                this.MoveComponent.SetMapPositionCauseByScaling(t, e, 2)
            }
            this.Map?.AutoPilotLine?.RefreshFindPathLine()
        };
        this.MarkEdgeSize = void 0;
        this.OnMarkItemTrackStateChanged = t =>
        {
            t.IsDestroy || this.UpdateSingleMarkItem(t, !0)
        };
        this.OnMarkItemAutoPilotTrackStateChanged = (t, e) =>
        {
            t = this.Map.GetMarkItem(t, e);
            t && !t.IsDestroy && this.UpdateSingleMarkItem(t, !0)
        };
        this.kH_ = (t, e, i) =>
        {
            this.UpdateMarkItems()
        };
        this.Zbn = t =>
        {
            this.UpdateMarkItems()
        };
        this.UpdateMarkItems = t =>
        {
            var e;
            this.UpdateSelfPlayerMark();
            for ([, e] of this.Map.GetAllMarkItems())
                for (var [, i] of e) this.g8_(i, t);
            this.ScaleComponent.FlushScaleDirty()
        };
        this.Fll = (t, e) =>
        {
            t = this.Map.GetMarkItem(t, e);
            t && !t.IsDestroy && this.UpdateSingleMarkItem(t)
        };
        this.OnPlayerMarkPositionChanged = () =>
        {
            if (void 0 !== this.Map)
            {
                var t = this.Map.GetMarkItemsByType(11);
                if (t && 0 !== t.size)
                    for (var [, e] of t) this.UpdateSingleMarkItem(e)
            }
        };
        this.a4o = () =>
        {
            this.WorldMapStreamingComponent.Update();
            this.UpdateMarkItems(!0)
        };
        this.g5l = () =>
        {
            this.MultiFloorComponent.UpdateMultiMap()
        }
    }
    get Map()
    {
        return this.jYa
    }
    set Map(t)
    {
        void 0 !== (this.jYa = t) && this.RecalculateMapSize()
    }
    RecalculateMapSize()
    {
        var t = this.Map.MapTileMgr.GetMapSizeOverride();
        t ? this.MapSize = t : (t = this.Map.GetRootItem(); this.MapSize = Vector2D_1.Vector2D.Create(t.GetWidth(); t.GetHeight()))
    }
    get ViewPortSize()
    {
        return this.PropertyMap.tryGet(0) ?? Vector2D_1.Vector2D.ZeroVector
    }
    set ViewPortSize(t)
    {
        this.PropertyMap.set(0, t)
    }
    get OutOfViewPortSize()
    {
        return this.PropertyMap.tryGet(1) ?? Vector2D_1.Vector2D.ZeroVector
    }
    set OutOfViewPortSize(t)
    {
        this.PropertyMap.set(1, t)
    }
    get MapSize()
    {
        return this.PropertyMap.tryGet(2) ?? Vector2D_1.Vector2D.ZeroVector
    }
    set MapSize(t)
    {
        this.PropertyMap.set(2, t)
    }
    set UiParams(t)
    {
        this.WYa = t
    }
    get UiParams()
    {
        return this.WYa
    }
    set OpenParams(t)
    {
        this.QYa = t
    }
    get OpenParams()
    {
        return this.QYa
    }
    get MapId()
    {
        return this.PropertyMap.tryGet(3) ?? this.OpenParams.MapId ?? MapDefine_1.BIG_WORLD_MAP_ID
    }
    set MapId(t)
    {
        this.PropertyMap.set(3, t)
    }
    get IsInPlayerMap()
    {
        var t = ModelManager_1.ModelManager.MapModel;
        e = ConfigManager_1.ConfigManager.AreaConfig;
        i = ModelManager_1.ModelManager.AreaModel;
        s = i.GetCurrentAreaId(5);
        if (0 !== s)
        {
            s = e.GetAreaInfo(s);
            if (s?.IsPlayerPosNeedCheck && s.MapConfigId === this.MapId) return !0
        }
        s = i.GetCurrentAreaId(2);
        if (0 !== s)
        {
            const a = e.GetAreaInfo(s);
            if (a) return a.MapConfigId === this.MapId
        }
        i = t.LastHighLevelArea;
        if (!i) return t.CurrentWorldMapConfigId === this.MapId;
        const a = e.GetAreaInfo(e.GetLevelOneAreaId(i));
        return a ? a.MapConfigId === this.MapId : t.CurrentWorldMapConfigId === this.MapId
    }
    get IsInPlayerGravity()
    {
        return ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity === ModelManager_1.ModelManager.WorldMapModel.WorldMapSelectGravity
    }
    get SecondaryUiComponent()
    {
        return this.GetComponent(1)
    }
    get InteractComponent()
    {
        return this.GetComponent(2)
    }
    get MoveComponent()
    {
        return this.GetComponent(3)
    }
    get ScaleComponent()
    {
        return this.GetComponent(4)
    }
    get PlayerComponent()
    {
        return this.GetComponent(5)
    }
    get MultiFloorComponent()
    {
        return this.GetComponent(6)
    }
    get QuickNavigateComponent()
    {
        return this.GetComponent(7)
    }
    get WorldMapStreamingComponent()
    {
        return this.GetComponent(8)
    }
    get WorldMapAlterMapComponent()
    {
        return this.GetComponent(9)
    }
    get WorldMapExtraUiPanelComponent()
    {
        return this.GetComponent(19)
    }
    OnInit()
    {
        this.Reset()
    }
    Reset(t = !0)
    {
        var e;
        this.ScaleComponent.Initialize();
        this.InitSelfPlayerMark();
        this.SecondaryUiComponent.IsSecondaryUiOpening || (this.OpenParams && this.OpenParams.IsNotFocusTween && (e = this.Map.GetMarkItem(this.OpenParams.MarkType; this.OpenParams.MarkId)) && (this.OpenParams.StartScale = this.ScaleComponent.MapScale; this.OpenParams.StartWorldPosition = Vector2D_1.Vector2D.Create(-e.UiPosition.X * this.OpenParams.StartScale, -e.UiPosition.Y * this.OpenParams.StartScale)); this.OpenParams?.StartScale && this.ScaleComponent.SetMapScale(this.OpenParams.StartScale, 7, !1); this.OpenParams?.StartWorldPosition || this.OpenParams?.DebugWorldPosition ? t && (this.OpenParams?.StartWorldPosition ? this.MoveComponent.SetMapPosition(this.OpenParams.StartWorldPosition, !1) : this.OpenParams?.DebugWorldPosition && (this.MoveComponent.PushMapByUiPosition(this.OpenParams.DebugWorldPosition, !1); this.Map.SetDebugMarkPosition(Vector2D_1.Vector2D.Create(this.OpenParams.DebugWorldPosition.X; this.OpenParams.DebugWorldPosition.Y)))) : ModelManager_1.ModelManager.MapModel.CurrentInWorld ? this.IsInPlayerMap && (this.UpdateSelfPlayerMark(), t) && this.MoveComponent.FocusPlayer(this.PlayerComponent.PlayerUiPosition, !1, 1) : this.fdl(t));
        this.WorldMapStreamingComponent.BindAll(this.Map.GetAllMapTileItems());
        this.WorldMapStreamingComponent.Update();
        this.OnPlayerMarkPositionChanged();
        this.UpdateMarkItems();
        this.SecondaryUiComponent.AllSecondaryPanelsUpdateMap()
    }
    RegisterComponents()
    {
        this.ViewPortSize = WorldMapUtil_1.WorldMapUtil.GetViewportSize();
        this.AddComponent(19);
        this.AddComponent(1);
        this.AddComponent(2);
        this.AddComponent(3);
        this.AddComponent(5);
        this.AddComponent(6);
        this.AddComponent(7);
        this.AddComponent(8);
        this.AddComponent(9);
        this.AddComponent(4).ScaleChangeEvent = this.n4o, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMarkItemTrackStateChange; this.OnMarkItemTrackStateChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange; this.OnMarkItemAutoPilotTrackStateChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MarkForceVisibleChanged; this.kH_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerLocationChanged; this.OnPlayerMarkPositionChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMapMarkTaskComplete; this.Fll), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapPositionChanged; this.a4o), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapUpdateMultiMap; this.g5l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapSelectMultiMap; this.Zbn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapScaleTierChanged; this.$iM)
    }
    OnDispose()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMarkItemTrackStateChange; this.OnMarkItemTrackStateChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMarkItemAutoPilotTrackStateChange; this.OnMarkItemAutoPilotTrackStateChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MarkForceVisibleChanged; this.kH_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerLocationChanged; this.OnPlayerMarkPositionChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMapMarkTaskComplete; this.Fll), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapPositionChanged; this.a4o), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapUpdateMultiMap; this.g5l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapSelectMultiMap; this.Zbn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapScaleTierChanged; this.$iM);
        this.du_.Dispose();
        this.f8_.Dispose();
        this.Map = void 0;
        this.IsBoxTransitioning = !1
    }
    OnTick()
    {
        this.Map?.Tick();
        this.du_.Process();
        this.f8_.Process()
    }
    CancelAllTasks()
    {
        this.du_.Dispose();
        this.f8_.Dispose()
    }
    async NavigateSwitchTierAsync(t, e, i)
    {
        var s = ModelManager_1.ModelManager.WorldMapModel;
        if (s.SetNavigateBoxArea(this.MapId, e), t !== s.ScaleTier)
        {
            e = 2 !== s.ScaleTier && 2 !== t;
            if (this.ScaleComponent.SetScaleTier(t, 6), e) return void await this.WiM(t, i);
            this.ScaleComponent.Initialize()
        }
        s = this.Map;
        s && (this.IsBoxTransitioning = !0; this.MoveComponent.KillTweening(); this.XiM(!1), s.AutoPilotLine?.RefreshFindPathLine(), await this.aEM(t, i); this.Map === s && this.XiM(!0); this.IsBoxTransitioning = !1)
    }
    async WiM(t, e)
    {
        return this.ScaleComponent.OnScaleTierChanged();
        this.KiM(t, e)
    }
    async KiM(t, e)
    {
        var i;
        s = this.Map;
        s && (this.IsBoxTransitioning = !0, await (this.BoxTransitionPlaySequenceFunction?.("InfoHide", !0) ?? Promise.resolve()); this.Map === s && (i = await WorldMapUiEntity.QiM(); this.Map === s) && (this.BoxScreenCaptureTexture?.SetTexture(i); this.XiM(!1); this.ScaleComponent.ApplyMapScaleToView(); this.MoveComponent.KillTweening(), s.AutoPilotLine?.RefreshFindPathLine(); i = this.BoxTransitionPlaySequenceFunction?.(0 === t ? "BoxIn" : "BoxOut", !0) ?? Promise.resolve(), await this.aEM(t, e); this.Map === s) && (await i; this.Map === s) && (this.XiM(!0), await (this.BoxTransitionPlaySequenceFunction?.("InfoShow", !0) ?? Promise.resolve())); this.IsBoxTransitioning = !1)
    }
    async aEM(t, e)
    {
        var i = this.Map;
        i && (this.ReloadComponent(8), await i.MapTileMgr.RebuildTilesAsync(); this.Map === i) && (this.RecalculateMapSize(), e || this.YiM(t), e && !e.IsDestroy && this.MoveComponent.PushMap(e, !1); this.UpdateMarkItems(); this.WorldMapStreamingComponent.BindAll(i.GetAllMapTileItems() ?? []); this.WorldMapStreamingComponent.Update())
    }
    XiM(t)
    {
        var e = this.Map;
        e && (e.MarkContainer.SetUIActive(t), e.AutoPilotLine?.SetUiActive(t), t ? (this.InitSelfPlayerMark(); this.UpdateMarkItems(!0), e.MapRangePanel.CheckExploreMarkRangeInfo()) : (e.SelfPlayerNode?.SetUIActive(!1), e.MapRangePanel.SetRangeComponentHide(!1)))
    }
    static async QiM()
    {
        var t;
        return Info_1.Info.IsPs5Platform() ? (t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World), ScreenShotManager_1.ScreenShotManager.CreateTextureFromBuffer(0, 0, t.X, t.Y)) : ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync()
    }
    YiM(t)
    {
        for (const i of ModelManager_1.ModelManager.WorldMapModel.GetDisplayAreaList(this.MapId) ?? [])
        {
            var e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(i);
            if (e && 0 !== e.DeliveryMarkId)
            {
                e = this.Map.GetMarkItem(e.DeliveryMarkType, e.DeliveryMarkId);
                if (e) return void this.MoveComponent.PushMap(e, !1)
            }
        }
        MapLogger_1.MapLogger.Warn(87, "[地图系统]匣子切档没有可落点的区域标记", ["档位", t])
    }
    s4o()
    {
        var e = Global_1.Global.CharacterController;
        if (e)
        {
            let t = void 0;
            if (Info_1.Info.IsInKeyBoard() ? t = Vector2D_1.Vector2D.Create(e.GetCursorPosition()) : Info_1.Info.IsInTouch() && (t = this.InteractComponent.MultiTouchOriginCenter), t)
            {
                var i;
                e = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler();
                if (e) return e = e.ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D()), (i = WorldMapUtil_1.WorldMapUtil.GetViewportSizeByPool()).Set(e.X - i.X / 2, e.Y - i.Y / 2), i
            }
        }
    }
    InitSelfPlayerMark()
    {
        var t, e;
        this.WorldMapExtraUiPanelComponent.IsExtraUiViewOpened ? this.Map?.SelfPlayerNode?.SetUIActive(this.WorldMapExtraUiPanelComponent.IsShowPlayerMark) : (t = this.IsInPlayerMap && ModelManager_1.ModelManager.WorldMapModel.IsPlayerInDisplayArea(this.MapId), (e = this.Map.SelfPlayerNode).SetUIActive(t), t && e.SetAsLastHierarchy(); this.dBc())
    }
    dBc()
    {
        var t = ModelManager_1.ModelManager.WorldMapModel.IsGravityMap(this.MapId);
        e = this.Map.PlayerArrow;
        t && !this.IsInPlayerGravity ? (e.SetAlpha(.4); this.Map.SetPlayerGravityActive(!0, ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity)) : (e.SetAlpha(1); this.Map.SetPlayerGravityActive(!1))
    }
    UpdateSelfPlayerMark()
    {
        var t, e, i, s, a;
        this.WorldMapExtraUiPanelComponent.IsExtraUiViewOpened && !this.WorldMapExtraUiPanelComponent.IsShowPlayerMark || (this.PlayerComponent.UpdatePlayerPosition(); t = this.PlayerComponent.PlayerRotation; a = this.PlayerComponent.PlayerUiPosition; i = this.ScaleComponent.MapScale; this.Map.PlayerArrow.SetUIRelativeRotation(new UE.Rotator(0, t, 0)); t = this.MoveComponent.MapUiPosition; e = Vector2D_1.Vector2D.Create(), [a, i] = (a.Multiply(i, e).Addition(t, e); this.ClampToMarkEdge(e)); s = this.Map.PlayerOutOfBoundIndicator, i ? (this.PlayerComponent.PlayerOutOfBound = !0; this.Map.SelfPlayerNode.SetAnchorOffset(a.SubtractionEqual(t).DivisionEqual(this.ScaleComponent.MapScale).ToUeVector2D(!0)); a = Math.atan2(e.Y, e.X) * RAD_2_DEG - DEG_PI_4; s.SetUIRelativeRotation(new UE.Rotator(0, a, 0))) : (this.PlayerComponent.PlayerOutOfBound = !1; this.Map.SelfPlayerNode.SetAnchorOffset(this.PlayerComponent.PlayerUiPosition.ToUeVector2D())); s.SetUIActive(i))
    }
    fdl(t = !0)
    {
        this.UpdateSelfPlayerMark(), t && (t = MapUtil_1.MapUtil.GetLastBigScenePlayerUiPosition(); this.MoveComponent.FocusPlayer(t, !1, 1))
    }
    ClampToMarkEdge(t)
    {
        var e;
        i = this.MarkEdgeSize;
        return Math.abs(t.X) < i.X && Math.abs(t.Y) < i.Y ? [t, !1] : (e = Vector2D_1.Vector2D.Create(), Math.abs(t.X / t.Y) > i.X / i.Y ? t.Multiply(i.X / Math.abs(t.X), e) : t.Multiply(i.Y / Math.abs(t.Y), e), [e, !0])
    }
    async UpdateMarkItemsAsync()
    {
        var t;
        e = [];
        for ([, t] of this.Map.GetAllMarkItems())
            for (var [, i] of t) MapDefine_1.mapLoadDirectlyConfigMarkSet.has(i.MarkType) && e.push(this.UpdateSingleMarkItemAsync(i, !0));
        await Promise.all(e)
    }
    pdl(t)
    {
        return !(!t.PermanentUpdate && !this.WorldMapStreamingComponent.HandleStreamingUpdate(t))
    }
    g8_(t; e = !1)
    {
        if (t.PermanentUpdate || this.ScaleComponent.IsScaleDirty) this.UpdateSingleMarkItem(t, !0);
        else
        {
            const i = {
                MapUiPosition: this.MoveComponent.MapUiPosition,
                MapScale: this.ScaleComponent.MapScale,
                PlayerWorldPosition: this.PlayerComponent.PlayerWorldPosition,
                IsDragging: this.InteractComponent.IsDragging,
                IsScaleDirty: this.ScaleComponent.IsScaleDirty,
                ForceViewUpdate: e
            };
            e = {
                Priority: 0,
                Execute: () =>
                {
                    t.IsDestroy || this.TK_(t, i)
                },
                MarkId: t.MarkId,
                MarkType: t.MarkType
            };
            this.f8_.AddTask(e)
        }
    }
    UpdateSingleMarkItem(t; e = !1)
    {
        e = {
            MapUiPosition: this.MoveComponent.MapUiPosition,
            MapScale: this.ScaleComponent.MapScale,
            PlayerWorldPosition: this.PlayerComponent.PlayerWorldPosition,
            IsDragging: this.InteractComponent.IsDragging,
            IsScaleDirty: this.ScaleComponent.IsScaleDirty,
            ForceViewUpdate: e
        };
        this.TK_(t, e)
    }
    async UpdateSingleMarkItemAsync(t; e = !1)
    {
        e = {
            MapUiPosition: this.MoveComponent.MapUiPosition,
            MapScale: this.ScaleComponent.MapScale,
            PlayerWorldPosition: this.PlayerComponent.PlayerWorldPosition,
            IsDragging: this.InteractComponent.IsDragging,
            IsScaleDirty: this.ScaleComponent.IsScaleDirty,
            ForceViewUpdate: e
        };
        await this.TK_(t, e)
    }
    async TK_(t, e)
    {
        var i, s, a, r;
        this.pdl(t) ? (t.LogicUpdate(this.PlayerComponent.PlayerWorldPosition), (t.MarkItemEntity.ViewLifeCircle.IsChildViewStateDirty(0) || e.ForceViewUpdate) && (await t.ViewUpdateAsync(e.PlayerWorldPosition, e.IsDragging, e.IsScaleDirty); this.mu_(t)), t.View && (i = e.MapScale; s = Vector2D_1.Vector2D.Create(t.UiPosition.X, t.UiPosition.Y), t.CanOutOfBound && (e = e.MapUiPosition; a = Vector2D_1.Vector2D.Create(), [a, r] = (s.Multiply(i, a).Addition(e, a); this.ClampToMarkEdge(a)), r) ? (t.MarkItemEntity.Resource.OutOfBoundDirection = a; t.SetAnchorOffset(a.SubtractionEqual(e).DivisionEqual(i)); t.IsOutOfBound = !0) : (t.IsOutOfBound = !1; t.SetAnchorOffset(s)))) : (t.MarkItemEntity.ViewLifeCircle.SetChildViewVisibility(0, !1), t.CreateOrCycleView())
    }
    mu_(t)
    {
        var e = t.MarkItemEntity.GetComponent(14);
        if (void 0 !== e && e.NeedRequestGamePlayState())
        {
            var i = e.GetRelativeId();
            s = e.GetRelativeDungeonId();
            if (void 0 !== i && void 0 !== s)
            {
                i = {
                    Priority: 0,
                    Execute: () =>
                    {},
                    MarkId: t.MarkId,
                    GamePlayId: i,
                    InstId: s
                };
                s = (this.du_.AddTask(i), t.MarkItemEntity.GetComponent(15).MapMarkConfig);
                if (s instanceof MapMark_1.MapMark)
                    for (const r of s.AssociatedGameplayMarks)
                    {
                        var a = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r);
                        void 0 !== a && (a = {
                            Priority: 0,
                            Execute: () =>
                            {},
                            MarkId: t.MarkId,
                            GamePlayId: a.RelativeId,
                            InstId: a.RelativeDungeonId
                        }; this.du_.AddTask(a))
                    }
                e.HasRequestGamePlay = !0
            }
        }
    }
}
exports.WorldMapUiEntity = WorldMapUiEntity;
//# sourceMappingURL=WorldMapUiEntity.js.map
