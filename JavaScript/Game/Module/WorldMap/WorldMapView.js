"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    UiDefine_1 = require("../../Ui/Define/UiDefine"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    UiModel_1 = require("../../Ui/UiModel"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    WorldNavigation_1 = require("../Common/WorldNavigation"),
    ItemDefines_1 = require("../Item/Data/ItemDefines"),
    MapController_1 = require("../Map/Controller/MapController"),
    MapDefine_1 = require("../Map/MapDefine"),
    MapHelper_1 = require("../Map/MapHelper"),
    MapUtil_1 = require("../Map/MapUtil"),
    MapDebugger_1 = require("../Map/Mark/Debug/MapDebugger"),
    MapLogger_1 = require("../Map/Misc/MapLogger"),
    MapLifeEventDispatcher_1 = require("../Map/View/BaseMap/Assistant/MapLifeEvent/MapLifeEventDispatcher"),
    Map_1 = require("../Map/View/BaseMap/Map"),
    PowerCurrencyItem_1 = require("../Power/SubViews/PowerCurrencyItem"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    LongPressButton_1 = require("../Util/LongPressButton"),
    VillageInfrController_1 = require("../VillageInfr/VillageInfrController"),
    RegionalTerminalBarItem_1 = require("./RegionalTerminal/View/RegionalTerminalBarItem"),
    ExploreInfoItem_1 = require("./SubItems/ExploreInfoItem"),
    HandleCursorButton_1 = require("./SubItems/HandleCursorButton"),
    HonamiMarkSelectPanel_1 = require("./SubItems/HonamiMarkSelectPanel"),
    WorldMapChangeGravityButtonItem_1 = require("./SubViews/Common/WorldMapChangeGravityButtonItem"),
    UnderseaOverviewItem_1 = require("./SubViews/UnderseaExperimentField/UnderseaOverviewItem"),
    WorldMapUiEntity_1 = require("./ViewComponent/WorldMapUiEntity"),
    WorldMapController_1 = require("./WorldMapController"),
    WorldMapDefine_1 = require("./WorldMapDefine"),
    WorldMapPeriodicActivityItem_1 = require("./WorldMapPeriodicActivityItem"),
    WorldMapSubMapItem_1 = require("./WorldMapSubMapItem"),
    WorldMapUtil_1 = require("./WorldMapUtil"),
    MARKICON_HALFSIZE = 70,
    MAX_INT32_NUMBER = 2147483647,
    VIEW_PORT_BUFFER_REGION = 400;
class WorldMapView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.WorldMapUiEntity = void 0, this.v3o = void 0, this.BFo = void 0, this.M3o =
            void 0, this.zAd = 0, this.R3o = void 0, this.NXs = new PowerCurrencyItem_1.PowerCurrencyItem, this
            .fea = new PowerCurrencyItem_1.PowerCurrencyItem, this.w3o = void 0, this.B3o = new Vector2D_1
            .Vector2D, this.b3o = void 0, this.q3o = void 0, this.G3o = [0, void 0], this.JAd =
            new HandleCursorButton_1.HandleCursorButton, this.ZAd = new ExploreInfoItem_1.ExploreInfoItem, this
            .aMd = new WorldMapPeriodicActivityItem_1.WorldMapPeriodicActivityItem, this.Jvm =
            new HonamiMarkSelectPanel_1.HonamiMarkSelectPanel, this.uwu = void 0, this.H3o = void 0, this.j3o =
            new Map, this.W3o = void 0, this.X3o = void 0, this.DJm = new RegionalTerminalBarItem_1
            .RegionalTerminalBarItem, this.K3o = void 0, this.Q3o = void 0, this.Twl = 0, this.Fxm = !1, this
            .Nxm = !1, this.$Ya = 0, this.z3o = !1, this.tKl = !1, this.Gfc = void 0, this.e4o = () => {
                var t;
                this.Twl <= 0 || (this.Twl = 0, this.Fxm = !1, (t = this.v3o.SelfPlayerNode
                        ?.GetLGUISpaceAbsolutePosition()) && this.H3o?.SetLGUISpaceAbsolutePosition(t), this
                    .H3o?.SetUIActive(!this.Nxm), this.Q3o?.PlayLevelSequenceByName("Start", !0), this.v3o
                    .HandleMapTileDelegate())
            }, this.Shl = new Set(["PowerView", "ExploreProgressView", "MapExploreDetailView"]), this.yhl =
            t => {
                this.Shl.has(t) && (this.u4o(void 0, !1), this.WorldMapUiEntity.SecondaryUiComponent
                    .ExtraSecondaryUiOpen = !0, this.d4o())
            }, this.$Ge = t => {
                this.Shl.has(t) && (this.WorldMapUiEntity.SecondaryUiComponent.ExtraSecondaryUiOpen = !1, this
                    .WorldMapUiEntity.SecondaryUiComponent.IsSecondaryUiOpening || this._4o())
            }, this.u4o = (t, e = !0) => {
                this.WorldMapUiEntity.ClickedItem && this.WorldMapUiEntity.ClickedItem.IsIgnoreScaleShow && (
                        this.WorldMapUiEntity.ClickedItem.IsIgnoreScaleShow = !1, this.WorldMapUiEntity
                        .ClickedItem.SetSelected(!1), this.WorldMapUiEntity.UpdateSingleMarkItem(this
                            .WorldMapUiEntity.ClickedItem, !0)), this.WorldMapUiEntity.SecondaryUiComponent
                    .ExtraSecondaryUiOpen && this.Shl.forEach(t => {
                        UiManager_1.UiManager.IsViewOpen(t) && UiManager_1.UiManager.CloseView(t)
                    }), this.WorldMapUiEntity.SecondaryUiComponent.IsInternalSecondaryUiOpen() ? (this
                        .WorldMapUiEntity.MultiFloorComponent.UpdateMultiMap(), this.WorldMapUiEntity
                        .SecondaryUiComponent.CloseUi(t, e)) : t && t()
            }, this.Ili = () => {
                this.u4o(() => {
                    ControllerHolder_1.ControllerHolder.PowerController.OpenPowerView()
                })
            }, this._4o = (t = !1) => {
                this.v3o.SetClickRangeVisible(!1), this.WorldMapUiEntity.ClickedItem && (this.WorldMapUiEntity
                        .ClickedItem.IsIgnoreScaleShow = !1, this.WorldMapUiEntity.ClickedItem.SetSelected(!1),
                        this.WorldMapUiEntity.UpdateSingleMarkItem(this.WorldMapUiEntity.ClickedItem, !0), this
                        .WorldMapUiEntity.ClickedItem = void 0), this.WorldMapUiEntity.UpdateMarkItems(), this
                    .ZAd.SetMapNotesState(!0), this.WorldMapUiEntity.WorldMapExtraUiPanelComponent
                    .ShowTopPanel() || this.z3o && !t || (this.K3o.StopCurrentSequence(), this.GetItem(14)
                        .SetUIActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .WorldMapPanelHudVisibleChanged, !0), this.K3o.PlayLevelSequenceByName("Show")),
                    this.m4o(Info_1.Info.IsInGamepad()), this.JAd.SetCursorActive(!0), this.iKl()
            }, this.iKl = () => {
                this.tKl && !this.WorldMapUiEntity.SecondaryUiComponent.IsSecondaryUiOpening && (this.tKl = !1,
                    this.ZAd.UpdateNoteOrPlayProgress(), this.bQl(500))
            }, this.d4o = () => {
                this.ZAd.SetMapNotesState(!1), this.WorldMapUiEntity.WorldMapExtraUiPanelComponent
                .HideTopPanel() || (this.z3o ? this.z3o = !1 : (this.K3o.StopCurrentSequence(), this.K3o
                    .PlayLevelSequenceByName("Hide"))), this.JAd.SetCursorActive(!1)
            }, this.Ceh = t => {
                "Hide" === t && (this.GetItem(14)
                    .SetUIActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .WorldMapPanelHudVisibleChanged, !1))
            }, this.vKe = t => {
                this.WorldMapUiEntity.MoveComponent.IsDragMoveDisabled || this.WorldMapUiEntity
                    ?.WorldMapExtraUiPanelComponent.OnPointerDrag(t) || this.u4o()
            }, this.GFo = t => {
                if (2 !== t.mouseButtonType && !this.WorldMapUiEntity.SecondaryUiComponent
                    .ExtraSecondaryUiOpen) {
                    t = t.GetLocalPointInPlane();
                    const _ = Vector2D_1.Vector2D.Create(t.X, t.Y);
                    if (!Info_1.Info.IsBuildShipping && (n = MapUtil_1.MapUtil.UiPosition2WorldPosition(Vector_1
                            .Vector.Create(t.X, t.Y, 0)), e = MapController_1.MapController.GetMarkPosition(
                            t.X, -t.Y)) && (n.Set(e.X * MapDefine_1.UNIT, e.Y * MapDefine_1.UNIT, e.Z *
                            MapDefine_1.UNIT), WorldNavigation_1.WorldNavigation.TestFindPath(n, t => {
                            t ? UiManager_1.UiManager.IsViewOpen("WorldMapView") && UiManager_1
                                .UiManager.CloseViewAsync("WorldMapView") : Log_1.Log.CheckDebug() &&
                                Log_1.Log.Debug("Map", 61, "大世界寻路失败")
                        })), this.WorldMapUiEntity.IsInPlayerMap && this.WorldMapUiEntity.PlayerComponent
                        .PlayerOutOfBound && this.C4o(_, this.v3o.SelfPlayerNode, !0)[0]) this.u2l();
                    else {
                        const l = [];
                        var e = Vector_1.Vector.Create(t.X, t.Y, t.Z),
                            s = [],
                            r = [],
                            a = async t => {
                                var e = await t.GetRootItemAsync();
                                return [t, e]
                            };
                        for (const M of this.v3o.GetMarkItemsByClickPosition(e)) M.View && M
                        .GetInteractiveFlag() && !M.IsOutOfBound && s.push(a(M));
                        let i = s.length <= 1;
                        var h, n = Promise.all(s)
                            .then(t => {
                                for (const e of t) this.C4o(_, e[1], i)[0] && l.push(e[0])
                            });
                        for ([, h] of this.v3o.GetAllMarkItems())
                            for (var [, o] of h) o.IsOutOfBound && r.push(a(o));
                        i = r.length <= 1;
                        t = Promise.all(r)
                            .then(t => {
                                for (const e of t) this.C4o(_, e[1], i)[0] && l.push(e[0])
                            });
                        Promise.all([t, n])
                            .then(() => {
                                var t = l.some(t => t.IsOutOfBound) ? l.filter(t => t.IsOutOfBound) : l;
                                0 === t.length ? this.g4o(_) : 1 === t.length ? this.f4o(t[0]) : 1 < t
                                    .length && this.p4o(t, _)
                            })
                    }
                }
            }, this.f4o = (t, e) => {
                this.WorldMapUiEntity.QuickNavigateComponent.NavigateTo(t.MarkId, t.MarkType, !0)
            }, this.viu = (s, r) => {
                if (!this.WorldMapUiEntity.ClickedItem || this.WorldMapUiEntity.ClickedItem.MarkId !== s
                    .MarkId) {
                    var t = ModelManager_1.ModelManager.WorldMapModel;
                    if (t.CurrentFocalMarkId && t.CurrentFocalMarkType && this.v3o.SetMarkUnFocal(t
                            .CurrentFocalMarkType, t.CurrentFocalMarkId), this.v3o.SetMarkFocal(s.MarkType, s
                            .MarkId), t.CurrentFocalMarkType = s.MarkType, t.CurrentFocalMarkId = s.MarkId, t
                        .EnableDebug && MapDebugger_1.MapDebugger.PrintMarkItemDumpInfo(this.WorldMapUiEntity
                            .Map, s), !this.WorldMapUiEntity?.WorldMapExtraUiPanelComponent.ClickSingleMark(s)
                        ) {
                        let t = !0;
                        this.WorldMapUiEntity.SecondaryUiComponent.IsInternalSecondaryUiOpen() && (!s
                            .IsOutOfBound || r ? this.z3o = !0 : this.z3o = !1, t = !1), this.u4o(() => {
                            var t, e, i;
                            s.IsOutOfBound && (this.WorldMapUiEntity.MoveComponent.SetMapPosition(s, !0,
                                1, void 0, void 0, !0, !0), !r) || (this.R3o && !this.R3o
                                .IsDestroy && this.R3o.GetRootItemAsync()
                                .then(t => {
                                    t && this.v4o(t)
                                        .StopSequenceByKey("Dianji")
                                }), this.R3o = s, this.WorldMapUiEntity.ClickedItem = s, this
                                .WorldMapUiEntity.ClickedItem?.SetSelected(!0), this
                                .WorldMapUiEntity.UpdateSingleMarkItem(s, !0), Log_1.Log
                                .CheckDebug() && Log_1.Log.Debug("Map", 63, "点击图标", ["追踪状态:", s
                                    .IsTracked
                                ], ["MarkId:", s.MarkId], ["IsMultiMap:", s.IsMultiMap()]), this
                                .WorldMapUiEntity.ClickedItem.IsMultiMap() ? (i = this
                                    .WorldMapUiEntity.ClickedItem.GetMultiMapId(), (i =
                                        ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigById(
                                            i)) && (t = 0 < i.Area.length ? i.Area[0] : this
                                        .WorldMapUiEntity.Map.GetWorldMapCenterAreaId(), e = i
                                        .GroupId, i = i.Floor, this.WorldMapUiEntity
                                        .MultiFloorComponent.SelectMultiMapFloor(t, e, i, !0))) :
                                this.WorldMapUiEntity.MultiFloorComponent.DeSelectMultiMapFloor(),
                                this.M4o(s))
                        }, t)
                    }
                }
            }, this.E4o = async (i, s) => {
                var r = i.filter(t => t.IsOutOfBound);
                if (0 === r.length) this.WorldMapUiEntity.SecondaryUiComponent.ShowMarkMenu(this.GetItem(
                    25), i), this.v3o.SetClickRangeVisible(!0, s);
                else {
                    let t = r[0];
                    i = await t.GetRootItemAsync();
                    let e = Vector2D_1.Vector2D.Distance(s, Vector2D_1.Vector2D.Create(i
                .GetAnchorOffset()));
                    var a = [];
                    for (const o of r) o.View && a.push((async t => {
                        var e = await t.GetRootItemAsync();
                        return [t, e]
                    })(o));
                    for (const _ of await Promise.all(a)) {
                        var h = _[0],
                            n = _[1],
                            n = Vector2D_1.Vector2D.Distance(s, Vector2D_1.Vector2D.Create(n
                                .GetAnchorOffset()));
                        e > n && (t = h, e = n)
                    }
                    i = Vector2D_1.Vector2D.Create(t.UiPosition.X, t.UiPosition.Y);
                    i.UnaryNegation(i), i.MultiplyEqual(this.MapScale), this.WorldMapUiEntity.MoveComponent
                        .SetMapPosition(i, !1, 1)
                }
            }, this.I4o = t => {
                t = this.v3o.GetMarkItem(t.MarkType, t.MarkId);
                t && 9 === t.MarkType && (t.IsIgnoreScaleShow = !0)
            }, this.mdl = t => {
                t.IsInConsistentDistrict() || this.WorldMapUiEntity.UpdateSingleMarkItem(t)
            }, this.T4o = (t, e) => {
                var i = this.v3o.GetMarkItem(t, e);
                i && this.WorldMapUiEntity.UpdateSingleMarkItem(i, !0), this.WorldMapUiEntity.ClickedItem
                    ?.MarkType === t && this.WorldMapUiEntity.ClickedItem?.MarkId === e && (this
                        .WorldMapUiEntity.ClickedItem.IsIgnoreScaleShow = !1, this.WorldMapUiEntity
                        .ClickedItem = void 0)
            }, this.R4o = (t, e) => {
                this.WorldMapUiEntity.QuickNavigateComponent.NavigateTo(e, t, !0)
            }, this.XYa = (t, e, i, s, r) => {
                r && !this.v3o.GetMarkItem(e, t) && ModelManager_1.ModelManager.MapModel.CreateTempMapMark(
                    t);
                r = this.v3o.GetMarkItem(e, t);
                r ? (this.WorldMapUiEntity.MoveComponent.PushMap(r, s), i && 1 !== r.MarkType && this.U4o(r
                    .MarkType, t)) : MapLogger_1.MapLogger.Warn(63, "聚焦了不存在的标记", ["地图标记类型:", e], [
                    "地图标记Id", t
                ])
            }, this.eZa = t => {
                this.i2l(t)
            }, this.r2l = t => {
                this.WorldMapUiEntity.UpdateMarkItems()
            }, this.o2l = t => {
                this.WorldMapUiEntity.UpdateMarkItems()
            }, this.s2l = t => {
                var e = this.WorldMapUiEntity?.QuickNavigateComponent.GetNavigateMarkIsNeedChangeMap(t
                    .MarkId, t.MarkType);
                e?.MapId || e?.Gravity ? this.a2l(e.MapId, t, e.Gravity ?? 1) : (this.XYa(t.MarkId, t
                    .MarkType, !1, t.FocusTween ?? !0), this.l2l(t))
            }, this.A8l = (t, e) => {
                UiManager_1.UiManager.IsViewShow("MapExploreDetailView") || (UiManager_1.UiManager
                    .IsViewOpen("MapExploreDetailView") ? UiManager_1.UiManager.CloseViewAsync(
                        "MapExploreDetailView")
                    .then(() => {
                        this.OpenMapExploreAreaDetailView(t, e)
                    }) : this.OpenMapExploreAreaDetailView(t, e))
            }, this.hMd = () => {
                this.aMd.Refresh(this.krh())
            }, this.P4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), this.x4o(WorldMapDefine_1
                    .SCALE_STEP, 1)
            }, this.w4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), this.x4o(-WorldMapDefine_1
                    .SCALE_STEP, 1)
            }, this.AMo = () => {
                UiManager_1.UiManager.ResetToBattleView()
            }, this.x4o = (t, e) => {
                2 === e && this.WorldMapUiEntity.InteractComponent.IsJoystickZoom && this.WorldMapUiEntity
                    .MoveComponent.KillTweening(), !this.WorldMapUiEntity.SecondaryUiComponent
                    .IsSecondaryUiOpening && this.WorldMapUiEntity.WorldMapExtraUiPanelComponent
                    .IsEnableMapScale && this.WorldMapUiEntity.ScaleComponent.AddMapScale(t, e)
            }, this.XBo = () => {
                this.JAd.SetCursorActive(!this.WorldMapUiEntity.SecondaryUiComponent.IsSecondaryUiOpening &&
                    this.WorldMapUiEntity.WorldMapExtraUiPanelComponent.IsEnableMapCursorButton)
            }, this.F4o = () => {
                Info_1.Info.IsInGamepad() && (0 === this.w3o.length ? this.g4o(this.B3o) : 1 === this.w3o
                    .length ? this.f4o(this.w3o[0]) : 1 < this.w3o.length && this.p4o(this.w3o, this
                        .B3o))
            }, this._2l = () => {
                this.WorldMapUiEntity?.IsInPlayerMap && this.WorldMapUiEntity?.IsInPlayerGravity ? this
                .u2l() : this.c2l()
            }, this.u2l = () => {
                this.$lh();
                var t, e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(),
                    i = ConfigManager_1.ConfigManager.MapConfig.GetSubMapConfigByAreaId(e);
                i && (t = i.GroupId, i = i.Floor, this.WorldMapUiEntity.MultiFloorComponent
                        .SelectMultiMapFloor(e, t, i, !0)), this.WorldMapUiEntity?.MoveComponent
                    .FocusPlayer(this.WorldMapUiEntity.PlayerComponent.PlayerUiPosition, !0, 1)
            }, this.m2l = () => {
                const t = this.d2l();
                t.length <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "Tracking_List_Empty_Text") : (this.WorldMapUiEntity.SecondaryUiComponent
                    .IsSecondaryUiOpening && (this.z3o = !0), this.u4o(() => {
                        this.WorldMapUiEntity?.SecondaryUiComponent.ShowTrackMenu(this.GetItem(25),
                            t)
                    }))
            }, this.C2l = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 69, "OnTrackMenuClickItem", ["MarkItemId",
                    t.MarkItem?.MarkId
                ], ["MarkItemName", t.MarkItem?.GetTitleText()], ["IsPlayerSelf", t.IsPlayerSelf], [
                    "Title", t.Title
                ]), this.u4o(() => {
                    this.$lh(), t.IsPlayerSelf ? this.WorldMapUiEntity?.MoveComponent.FocusPlayer(
                            this.WorldMapUiEntity.PlayerComponent.PlayerUiPosition, !0, 1) : t
                        .MarkItem && this.WorldMapUiEntity.MoveComponent.SetMapPosition(t.MarkItem,
                            !0, 1, void 0, void 0, !0, !0)
                })
            }, this.eDd = () => {
                this.ZAd.UpdateAreaProgress()
            }, this.zYa = () => {
                this.$lh(), this.u4o(() => {
                    this.WorldMapUiEntity.MultiFloorComponent.DeSelectMultiMapFloor(), this
                        .WorldMapUiEntity.SecondaryUiComponent.ShowQuickNavigate(this.GetItem(25),
                            this.v3o.GetNavigateMarkList())
                })
            }, this.f2l = () => {
                this.u4o(() => {
                    this.WorldMapUiEntity?.SecondaryUiComponent.ShowMapMarkTogglePanel(this.GetItem(
                        25))
                })
            }, this.Ffc = () => {
                this.WorldMapUiEntity.WorldMapAlterMapComponent.CanChangeMapGravity && (this.$lh(), this
                    .u4o(() => {
                        this.WorldMapUiEntity.MultiFloorComponent.DeSelectMultiMapFloor(), this
                            .WorldMapUiEntity.WorldMapAlterMapComponent.ChangeMapGravity(), this
                            .Nfc()
                    }))
            }, this.Vhl = t => {
                this.dwu()
            }, this.V61 = (t, e) => {
                t === InputMappingsDefine_1.keyMappings.C && this.j61()
            }, this.F61 = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 63, "服务端通知绘制寻路点->世界地图");
                var e = ModelManager_1.ModelManager.WorldMapModel.GetDebugMapPath(),
                    i = (e.Empty(), new Vector2D_1.Vector2D);
                for (const r of t.rS_) {
                    var s = Vector_1.Vector.Create(r);
                    MapUtil_1.MapUtil.WorldPosition2UiPosition2D(Vector2D_1.Vector2D.Create(s.X, s.Y), i), e
                        .Add(i.ToUeVector2D())
                }
                this.WorldMapUiEntity.Map.SetDebugPath(e)
            }, this.haf = t => {
                this.AddChild(t)
            }, this.laf = () => {
                this.WorldMapUiEntity?.WorldMapExtraUiPanelComponent.IsExtraUiViewOpened || (this.ZAd
                    .SetMapNotesState(!0), this.K3o.StopCurrentSequence(), this.GetItem(14)
                    .SetUIActive(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .WorldMapPanelHudVisibleChanged, !0), this.K3o.PlayLevelSequenceByName("Show"))
            }, this._af = (t, e) => {
                this.uaf(t, e)
            }, this.l9f = t => {
                this.JAd.SetCursorActive(t)
            }
    }
    krh() {
        return this.$Ya === MapDefine_1.BIG_WORLD_MAP_ID
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISliderComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UINiagara],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIVerticalLayout],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIText],
            [19, UE.UIButtonComponent],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.AMo],
            [17, this.zYa],
            [6, this.f2l]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.ExploreProgressModel.LoadLocalShowNoteIdMap(), this.M3o = this.OpenParam,
            this.iZa(), this.Zvm(), this.BFo = this.GetItem(12)
            .GetOwner()
            .GetComponentByClass(UE.KuroWorldMapUIParams.StaticClass()), await this.tDd() || this.CloseMe()
    }
    Zvm() {
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
            .CreatureModel.GetInstanceId());
        this.zAd = t.MapShowMode, ModelManager_1.ModelManager.FlagChallengeBattleModel
            .IsInFlagChallengeDungeon && (this.zAd = 1), this.NXs.SetWorldMapSelfShow(this.zAd), this.fea
            .SetWorldMapSelfShow(this.zAd), this.aMd.SetWorldMapSelfShow(this.zAd), this.ZAd
            .SetWorldMapSelfShow(this.zAd), this.DJm.SetWorldMapSelfShow(this.zAd)
    }
    iZa() {
        var t, e;
        this.M3o ? (this.M3o.MarkId && void 0 === this.M3o.MapId && (e = this.M3o.MarkId, t = this.M3o.MarkType,
                    e = ModelManager_1.ModelManager.MapModel.GetMarkMapConfigId(e, t), this.M3o.MapId = e),
                void 0 === this.M3o.MapId && (this.M3o.MapId = ModelManager_1.ModelManager.MapModel
                    .CurrentWorldMapConfigId), this.$Ya = this.M3o.MapId) : this.$Ya = ModelManager_1
            .ModelManager.MapModel.CurrentWorldMapConfigId, void 0 !== this.$Ya && ConfigManager_1.ConfigManager
            .WorldMapConfig.IsMapInWorld(this.$Ya) || this.Sdl(), ModelManager_1.ModelManager.WorldMapModel
            .WorldMapId = this.$Ya, ModelManager_1.ModelManager.WorldMapModel.ResetMapScale()
    }
    Sdl() {
        var t = ModelManager_1.ModelManager.MapModel,
            e = ConfigManager_1.ConfigManager.AreaConfig;
        let i = t.GetDungeonWorldMapConfigId(ModelManager_1.ModelManager.CreatureModel.GetInstanceId());
        var s = ModelManager_1.ModelManager.WorldMapModel.LastBigSceneMiniMapInfo;
        !ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(i) && t.LastHighLevelArea && (t = e
                .GetLevelOneAreaId(t.LastHighLevelArea), i = e.GetAreaInfo(t)
                ?.MapConfigId ?? i), this.$Ya = i, ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(
            i) || (this.$Ya = MapDefine_1.BIG_WORLD_MAP_ID, MapLogger_1.MapLogger.Error(63,
                "[地图系统]->获取上一次大世界区域配置失败", ["MapId:", this.$Ya], ["lastBigSceneMiniMapInfo", s]))
    }
    async tDd() {
        var t = await Promise.all([ControllerHolder_1.ControllerHolder.ExploreProgressController
            .AllExploreProgressAsyncRequest(UiDefine_1.UI_REQUEST_TIMEOUT), ControllerHolder_1
            .ControllerHolder.LordGymController.LordGymInfoRequest(UiDefine_1.UI_REQUEST_TIMEOUT),
            ControllerHolder_1.ControllerHolder.TowerController.RefreshTower(UiDefine_1
                .UI_REQUEST_TIMEOUT), ControllerHolder_1.ControllerHolder.MingSuController
            .SendDarkCoastDeliveryRequestAsync(), ControllerHolder_1.ControllerHolder
            .LevelPlayReportController.RequestSimpleTrackReportAsync(), this.CJC()
        ]);
        return ControllerHolder_1.ControllerHolder.PowerController.SendUpdatePowerRequest([ItemDefines_1.EItemId
            .Power, ItemDefines_1.EItemId.OverPower
        ]), await Promise.all([this.Gkn(), this.Q4o(), this.X4o(), this.iDd(), this.rYs(), this.Y4o(), this
            .J4o(), this.rDd(), this.oDd(), this.eym(), this.UJm()
        ]), this.z4o(), this.nDd(), await this.W3o.OnWorldMapBeforeStartAsync(), t.every(t => t)
    }
    async CJC() {
        return !ModelManager_1.ModelManager.FunctionModel.IsOpen(10150) || VillageInfrController_1
            .VillageInfrController.RequestInfrV2Info()
    }
    async Gkn() {
        var t = ModelManager_1.ModelManager.MapModel.GetInstanceIdByWorldMapId(this.$Ya);
        let e = ModelManager_1.ModelManager.MapModel.GetDungeonWorldMapConfigId(t),
            i = ModelManager_1.ModelManager.WorldMapModel.WorldMapGravity;
        this.M3o && this.M3o.MarkId && (e = ModelManager_1.ModelManager.MapModel.GetMarkMapConfigId(this.M3o
            .MarkId, this.M3o.MarkType), i = ModelManager_1.ModelManager.MapModel.GetMarkMapGravity(this
            .M3o.MarkId, this.M3o.MarkType));
        var s = ModelManager_1.ModelManager.WorldMapModel.SetWorldMapSelectedGravity(e, i);
        this.v3o = new Map_1.BaseMap({
                InstanceId: t,
                MapType: 2,
                MapDefaultScale: this.MapScale,
                Gravity: s,
                ClickRange: this.BFo.MarkMenuRectSize
            }), this.W3o = new MapLifeEventDispatcher_1.MapLifeEventDispatcher(this.v3o), await this.v3o
            .CreateThenShowByResourceIdAsync("UiItem_Map_Prefab", this.GetItem(9), !0)
    }
    async Y4o() {
        await this.NXs.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem", this.GetItem(10)
                .GetParentAsUIItem()), this.NXs.ShowWithoutText(ItemDefines_1.EItemId.Power), this.NXs
            .SetButtonFunction(this.Ili), this.NXs.SetActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(
                10017))
    }
    async rYs() {
        this.GetItem(10)
            ?.SetUIActive(!1), await this.fea.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem", this
                .GetItem(10)
                .GetParentAsUIItem()), this.fea.ShowWithoutText(ItemDefines_1.EItemId.OverPower), this.fea
            .RefreshAddButtonActive(), this.fea.SetActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(
                10066))
    }
    async Q4o() {
        await this.JAd.Initialize(this.GetItem(11), this.F4o), this.JAd.SetCursorActive(!0)
    }
    async X4o() {
        await this.ZAd.Init(this.GetItem(23), this.M3o?.FocusExplorePlayPoint?.[0], this.RootItem)
    }
    async iDd() {
        ModelManager_1.ModelManager.WorldMapModel.UpdateActivityListItemData();
        var t = this.GetItem(13);
        await this.aMd.CreateThenShowByActorAsync(t.GetOwner()), this.aMd.Refresh(this.krh()), this.aMd
            .SetOnClickBtnCb(() => {
                this.u4o(() => {
                    this.WorldMapUiEntity?.SecondaryUiComponent.ShowMapPeriodicActivityPanel(this
                        .GetItem(25))
                })
            })
    }
    async J4o() {
        var t = this.OpenParam;
        this.Twl = t?.OpenFogId ?? 0, this.Fxm = t?.ShowFogEffectInstant ?? !1, this.Nxm = t
            ?.IsNotNeedUnLockEffect ?? !1, 0 < this.Twl && (t = await LguiUtil_1.LguiUtil
                .LoadPrefabByResourceIdAsync("UiItem_MapUnlock", this.RootItem), this.H3o = t
                .GetComponentByClass(UE.UIItem.StaticClass()), this.H3o.SetUIActive(!1), this.Q3o =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.H3o))
    }
    async rDd() {
        var t = this.GetItem(22);
        this.uwu = new UnderseaOverviewItem_1.UnderseaOverviewItem, await this.uwu.Initialize(t, t => {
            t = this.v3o.GetMarkItem(0, t);
            t && (this.$lh(), this.XYa(t.MarkId, t.MarkType, !1, !0))
        })
    }
    async oDd() {
        this.Gfc = new WorldMapChangeGravityButtonItem_1.WorldMapChangeGravityButtonItem, await this.Gfc
            .CreateThenShowByActorAsync(this.GetButton(19)
                .GetOwner()), this.Gfc.SetFunction(this.Ffc)
    }
    z4o() {
        this.b3o = new LongPressButton_1.LongPressButton(this.GetButton(2), this.P4o), this.q3o =
            new LongPressButton_1.LongPressButton(this.GetButton(3), this.w4o)
    }
    nDd() {
        this.X3o = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), () => new WorldMapSubMapItem_1
            .WorldMapSubMapItem)
    }
    async eym() {
        2 === this.zAd && await this.Jvm.CreateThenShowByResourceIdAsync("UiItem_HonamiActiveExplore", this
            .GetItem(14))
    }
    async UJm() {
        this.DJm.OpenParam = this.M3o?.RegionalTerminalBarItemParams, await this.DJm.CreateByActorAsync(this
            .GetItem(24)
            .GetOwner())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MarkMenuClickItem, this.f4o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OpenViewBegined, this.yhl), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldMapPointerDrag, this.vKe), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldMapFingerExpandClose, this.x4o), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldMapWheelAxisInput, this.x4o), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldMapHandleTriggerAxisInput, this.x4o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapZoomBtnInput, this.x4o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapPointerUp, this.GFo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapSecondaryUiClosed, this._4o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapSecondaryUiOpened, this.d4o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapFocusPlayer, this._2l), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldMapShowTrackList, this.m2l), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TrackMenuClickItem, this.C2l), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.GetAreaProgress, this.eDd), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnWorldMapTrackMarkItem, this.R4o), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CreateMapMark, this.I4o), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .AddMapMark, this.mdl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveMapMark,
                this.T4o), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .BlackScreenFadeOnPlotToWorldMap, this.e4o), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldMapFocalMarkItem, this.XYa), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.ChangeWorldMap, this.eZa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ToggleShowCustomMark, this.r2l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ToggleShowCompletedPlayMark, this.o2l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .NavigateMarkAndShowRange, this.s2l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpenExploreAreaDetailViewFromMap, this.A8l), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OpenExtraUiFromMap, this._af), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.MapOpenFogChange, this.Vhl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .WorldMapActivityListDataUpdate, this.hMd), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.SetWorldMapCursorButtonVisible, this.l9f), Info_1.Info.IsBuildShipping || (
                InputDistributeController_1.InputDistributeController.BindKey(InputMappingsDefine_1.keyMappings
                    .C, this.V61), Net_1.Net.Register(20699, this.F61))
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MarkMenuClickItem, this.f4o), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OpenViewBegined, this.yhl), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapPointerDrag, this.vKe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapFingerExpandClose, this.x4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapWheelAxisInput, this.x4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapHandleTriggerAxisInput, this.x4o), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WorldMapZoomBtnInput, this.x4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapPointerUp, this.GFo), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapSecondaryUiClosed, this._4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapSecondaryUiOpened, this.d4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapFocusPlayer, this._2l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapShowTrackList, this.m2l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.TrackMenuClickItem, this.C2l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.GetAreaProgress, this.eDd), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnWorldMapTrackMarkItem, this.R4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CreateMapMark, this.I4o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.AddMapMark, this.mdl), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.RemoveMapMark, this.T4o), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .BlackScreenFadeOnPlotToWorldMap, this.e4o), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.WorldMapFocalMarkItem, this.XYa), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.ChangeWorldMap, this.eZa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ToggleShowCustomMark, this.r2l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ToggleShowCompletedPlayMark, this.o2l), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.NavigateMarkAndShowRange, this.s2l), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OpenExploreAreaDetailViewFromMap, this.A8l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OpenExtraUiFromMap, this._af), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.MapOpenFogChange, this.Vhl), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldMapActivityListDataUpdate, this.hMd), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.SetWorldMapCursorButtonVisible, this.l9f), Info_1.Info
            .IsBuildShipping || (InputDistributeController_1.InputDistributeController.UnBindKey(
                InputMappingsDefine_1.keyMappings.C, this.V61), Net_1.Net.UnRegister(20699))
    }
    OnStart() {
        this.i5o(), this.Tka(), this.K3o = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(14)), this
            .K3o.BindSequenceCloseEvent(this.Ceh), this.GetText(18)
            .ShowTextNew("ChangeMapBtn_Text"), this.ZAd.SetInfo(this.WorldMapUiEntity, this.u4o), this.ZAd
            .UpdateBtnRedOrNew(!1, !1), this.GetText(21)
            .SetUIActive(ModelManager_1.ModelManager.WorldMapModel.EnableDebug), this.sDd()
    }
    sDd() {
        this.NXs?.RefreshWorldMapSelfShow(this.zAd), this.fea?.RefreshWorldMapSelfShow(this.zAd), this.aMd
            ?.RefreshWorldMapSelfShow(this.zAd), this.ZAd?.RefreshWorldMapSelfShow(this.zAd), this.DJm
            ?.RefreshWorldMapSelfShow(this.zAd), this.GetButton(17)
            .RootUIComp.SetUIActive(0 === this.zAd)
    }
    OnBeforeShow() {
        this.e5o(), this.WorldMapUiEntity.Init(), this.WorldMapUiEntity.MultiFloorComponent
            .MultiMapFloorContainer = this.GetItem(16), this.ZAd.SetMapNotesState(!0), this.eDd(), this.Nfc(),
            this.dwu(), 0 < this.Twl && this.v3o.HandleFogAreaOpen(this.Twl), this.W3o.OnWorldMapBeforeShow(),
            this.WorldMapUiEntity.UpdateMarkItems();
        var t, e = this.M3o;
        e && (e.SkipToExtraUiName && this.uaf(e.SkipToExtraUiName, e.SkipToExtraUiParam), (t = this.v3o
                    .GetMarkItem(e.MarkType, e.MarkId)) && (MapHelper_1.MapHelper.CheckAndShowCrossMapTips(e
                        .MarkId, e.MarkType, t.TrackAreaId, t.WorldPosition), this.WorldMapUiEntity
                    .QuickNavigateComponent.NavigateTo(e.MarkId, e.MarkType, !e.IsNotFocal, !e.IsNotFocusTween)
                    ), e.FocusExplorePlayPoint && (t = e.FocusExplorePlayPoint[0], e = e.FocusExplorePlayPoint[
                        1], ModelManager_1.ModelManager.ExploreProgressModel.SetTrackExploreAreaItemData(t, e),
                    ModelManager_1.ModelManager.ExploreProgressModel.CheckTrackExploreAreaItemData()), this.M3o
                ?.SkipToExploreAreaDetailView && (t = this.M3o.SkipToExploreAreaDetailView[0], e = this.M3o
                    .SkipToExploreAreaDetailView[1], this.OpenMapExploreAreaDetailView(t, e)), !this.M3o
                ?.NeedRefreshMultiFloor) || this.WorldMapUiEntity.MultiFloorComponent.InitMultiMap(), this
        .rKl(), this.tKl = this.WorldMapUiEntity.SecondaryUiComponent.IsSecondaryUiOpening, this.tKl || this.ZAd
            .UpdateNoteOrPlayProgress(), this.DJm.IsAvailableShow() && this.DJm.BeforeShow()
    }
    e5o() {
        this.WorldMapUiEntity.PlayerComponent.PlayerRotation = 0;
        var t = this.GetItem(8)
            .GetWidth() / this.RootItem.GetWidth(),
            e = this.GetItem(8)
            .GetHeight() / this.RootItem.GetHeight(),
            i = WorldMapUtil_1.WorldMapUtil.GetViewportSizeByPool();
        this.WorldMapUiEntity.MarkEdgeSize = new UE.Vector2D(i.X / 2 * t - MARKICON_HALFSIZE, i.Y / 2 * e -
            MARKICON_HALFSIZE), this.WorldMapUiEntity.OutOfViewPortSize = Vector2D_1.Vector2D.Create((i.X /
            2 + VIEW_PORT_BUFFER_REGION) * t, (i.Y / 2 + VIEW_PORT_BUFFER_REGION) * e)
    }
    async OnPlayingStartSequenceAsync() {
        await this.WorldMapUiEntity?.UpdateMarkItemsAsync()
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapViewOpened), this.M3o = void 0, this.W3o
            .OnWorldMapAfterShow(), this.WorldMapUiEntity.MultiFloorComponent.UpdateMultiMap(), ModelManager_1
            .ModelManager.ExploreProgressModel.CheckTrackExploreAreaItemData(), this.Fxm && this.e4o()
    }
    OnAfterPlayStartSequence() {
        this.tKl || this.bQl()
    }
    async bQl(t) {
        t && await TimerSystem_1.GameplayTimerSystem.Wait(t), this.IsDestroyOrDestroying || (this.ZAd
            .ResumeMapNoteSequence(), this.ZAd.ResumeRecommendSequence())
    }
    OnBeforeHide() {
        this.DJm.IsAvailableShow() && this.DJm.BeforeHide(), this.v3o.UnBindMapTileDelegate(), this.M3o = void 0
    }
    OnTick(t) {
        void 0 !== this.WorldMapUiEntity && void 0 !== this.WorldMapUiEntity?.Map && (this.WorldMapUiEntity
            .Tick(t), this.IJo(), this.w3o || (this.w3o = new Array), this.WorldMapUiEntity
            .InteractComponent.CheckTouch(), this.WorldMapUiEntity.MoveComponent.TickMoveDirty(), this.m4o()
            )
    }
    IJo() {
        if (Info_1.Info.IsBuildShipping || this.GetText(21)
            .SetUIActive(ModelManager_1.ModelManager.WorldMapModel.EnableDebug), ModelManager_1.ModelManager
            .WorldMapModel.EnableDebug) {
            var e = this.WorldMapUiEntity.Map.GetRootItem()
                .GetAnchorOffset(),
                i = Vector2D_1.Vector2D.Create(0, 0),
                s = (LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(UE.KuroStaticLibrary
                    .GetViewPortMousePosition(), i), ModelManager_1.ModelManager.WorldMapModel.MapScale),
                e = Vector_1.Vector.Create((i.X - e.X) / s * MapDefine_1.UNIT, -(i.Y - e.Y) / s * MapDefine_1
                    .UNIT, 0),
                r = (ModelManager_1.ModelManager.WorldMapModel.LastWorldMapPointerWorldPosition = e, this
                    .WorldMapUiEntity.ClickedItem);
            let t =
                `地图调试信息(编辑器下默认打开)                    
输入GM EnableMapDebugMode#0 可关闭                    
地图Id:${ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId},重力:${ModelManager_1.ModelManager.WorldMapModel.WorldMapGravity},副本Id:${ModelManager_1.ModelManager.CreatureModel.GetInstanceId()},一级区域Id:${MapUtil_1.MapUtil.GetWorldMapLevelOneAreaId()}                    
指针Ui坐标(米): X:${i.X.toFixed(2)},Y:${i.Y.toFixed(2)}                    
指针世界坐标(厘米): X:${Math.floor(e.X)},Y:${Math.floor(e.Y)},Z:${Math.floor(e.Z)}                    
地图缩放:${s},最小缩放:${ModelManager_1.ModelManager.WorldMapModel.MapScaleMin},最大缩放:${ModelManager_1.ModelManager.WorldMapModel.MapScaleMax}                    `;
            void 0 !== r && (i = MapDebugger_1.MapDebugger.DumpMarkItemForUi(this.v3o, r), t = t + `
` + i), this.GetText(21)
                .SetText(t)
        }
    }
    r5o() {
        if (Info_1.Info.IsInGamepad()) {
            var t, e = this.JAd.GetRootItem()
                .D_K2_GetComponentLocation(),
                i = this.v3o.MapRootItem.D_K2_GetComponentToWorld(),
                i = UE.KismetMathLibrary.D_InverseTransformLocation(i, e),
                e = (this.B3o.Set(i.X, i.Y), this.G3o[0] = MAX_INT32_NUMBER, this.w3o.splice(0), this.v3o
                    .GetAllMarkItems()),
                s = e.size <= 1;
            for ([, t] of e)
                for (var [, r] of t) {
                    var [a, h] = this.y2l(this.B3o, Vector2D_1.Vector2D.Create(r.UiPosition.X, r.UiPosition.Y),
                        s, !0), n = r.GetInteractiveFlag();
                    a && n && (this.G3o[0] > h && (this.G3o[0] = h, this.G3o[1] = r), this.w3o.push(r))
                }
            this.JAd.SetSelected(!1)
        }
    }
    n5o(t = !1) {
        (Info_1.Info.IsInGamepad() && this.WorldMapUiEntity.InteractComponent.IsJoystickMoving && !this
            .WorldMapUiEntity.MoveComponent.IsDragMoveDisabled || t) && (this.WorldMapUiEntity.MoveComponent
            .KillTweening(), this.r5o())
    }
    s5o() {
        if (Info_1.Info.IsInGamepad() && !this.WorldMapUiEntity.InteractComponent.IsJoystickMoving && !this
            .WorldMapUiEntity.InteractComponent.IsJoystickZoom) {
            if (this.WorldMapUiEntity.InteractComponent.IsJoystickFocus) {
                if (this.WorldMapUiEntity.MoveComponent.IsTweeningMove) return;
                this.WorldMapUiEntity.InteractComponent.SetJoystickFocus(!1), this.r5o()
            }
            0 < this.w3o.length && void 0 === this.WorldMapUiEntity.ClickedItem && (this.JAd.SetSelected(!0),
                this.WorldMapUiEntity.MoveComponent.SetMapPosition(this.G3o[1], !0, 0, this.BFo
                    .TweenTypeEase, this.BFo.GamePadTweenTime))
        }
    }
    m4o(t = !1) {
        this.n5o(t), this.s5o()
    }
    OnBeforeDestroy() {
        this.u4o(), this.h5o(), this.ZAd.DestroyMapNotes(), this.ZAd.DestroyMapPlayPoints(),
            WorldMapController_1.WorldMapController.ClearFocalMarkItem(), this.b3o.OnDestroy(), this.q3o
            .OnDestroy(), this.Q3o?.Clear(), this.K3o?.Clear(), this.w3o = void 0, this.NXs.Destroy(), this.fea
            .Destroy(), this.v3o.Destroy(), this.JAd.Destroy(), ModelManager_1.ModelManager.WorldMapModel
            .WorldMapAxisInteractValidation.Reset(), ModelManager_1.ModelManager.WorldMapModel.WorldMapId =
            void 0, ModelManager_1.ModelManager.WorldMapModel.WorldMapCurrentMultiMapId = void 0, ModelManager_1
            .ModelManager.MapModel.ClearPendingAddTempMapMarkList(), ModelManager_1.ModelManager.MapModel
            ?.ClearExtraUiMarkType(2), ModelManager_1.ModelManager.MapModel?.ClearExtraUiMarkId(2),
            ModelManager_1.ModelManager.MapModel?.ClearExtraUiTileRange(2), ModelManager_1.ModelManager
            .LevelPlayReportModel.ResetDetailRequestFlag(), ModelManager_1.ModelManager.ExploreProgressModel
            .WorldMapViewClose(), ModelManager_1.ModelManager.ExploreProgressModel.SaveToLocalShowNoteIdMap(),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWorldMapClose)
    }
    async i2l(t) {
        await this.I2l(t), this.XYa(this.M3o.MarkId, this.M3o.MarkType, t.Focal ?? !1, t.FocusTween ?? !0, t
            .NeedTempShow)
    }
    async I2l(t) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapBeforeChangeMap), this.ZAd
            .DestroyMapNotes(), await this.WorldMapUiEntity.WorldMapAlterMapComponent.ChangeMapAsync(t.MapId, t
                .Gravity), this.M3o = {
                MarkId: t.MarkId,
                MarkType: t.MarkType,
                MapId: t.MapId
            }, this.iZa();
        var t = this.GetItem(13),
            e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10055) && this.krh();
        t.SetUIActive(e), this.WorldMapUiEntity.UiParams = this.BFo, this.WorldMapUiEntity.OpenParams = this
            .M3o, this.WorldMapUiEntity.MapId = this.$Ya, this.WorldMapUiEntity.ScaleComponent.Initialize(),
            this.ZAd.SetMapNotesState(!0), this.eDd(), this.ZAd.UpdateNoteOrPlayProgress(), this.Nfc(), this
            .dwu(), this.W3o.OnWorldMapBeforeShow(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .WorldMapAfterChangeMap)
    }
    async c2l() {
        var t, e = ModelManager_1.ModelManager.MapModel,
            i = ConfigManager_1.ConfigManager.AreaConfig;
        let s = e.GetDungeonWorldMapConfigId(ModelManager_1.ModelManager.CreatureModel.GetInstanceId());
        !ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(s) && e.LastHighLevelArea && (t = i
            .GetLevelOneAreaId(e.LastHighLevelArea), s = i.GetAreaInfo(t)
            ?.MapConfigId ?? s);
        i = e.CurrentPlayerGravity;
        await this.I2l({
            MapId: s,
            Gravity: i,
            MarkId: 0,
            MarkType: 0
        }), this.u2l()
    }
    i5o() {
        this.WorldMapUiEntity = new WorldMapUiEntity_1.WorldMapUiEntity, this.WorldMapUiEntity.Map = this.v3o,
            this.WorldMapUiEntity.UiParams = this.BFo, this.WorldMapUiEntity.OpenParams = this.M3o, this
            .WorldMapUiEntity.MapId = this.$Ya, this.WorldMapUiEntity.RegisterComponents(), this
            .WorldMapUiEntity.ScaleComponent.ScaleSlider = this.GetSlider(1), this.WorldMapUiEntity
            .MultiFloorComponent.MultiMapFloorLayout = this.X3o;
        var t = async (t, e) => {
            await this.PlaySequenceAsync(t, e)
        };
        this.WorldMapUiEntity.MultiFloorComponent.WorldMapViewPlaySequenceFunction = t, this.WorldMapUiEntity
            .WorldMapAlterMapComponent.WorldMapViewPlaySequenceFunction = t, this.WorldMapUiEntity
            .WorldMapAlterMapComponent.InverseTowerCtrlRoot = this.GetItem(20), this.WorldMapUiEntity
            .WorldMapAlterMapComponent.InverseTowerCtrlRoot.SetUIActive(!1), this.WorldMapUiEntity
            .WorldMapExtraUiPanelComponent.OnExtraUiViewOpened = this.haf, this.WorldMapUiEntity
            .WorldMapExtraUiPanelComponent.OnExtraUiViewClosed = this.laf
    }
    h5o() {
        this.WorldMapUiEntity.Dispose(), this.WorldMapUiEntity = void 0
    }
    M4o(t, e = 1) {
        Info_1.Info.IsInGamepad() ? this.WorldMapUiEntity.MoveComponent.PushMap(t, !0, 0) : this
            .WorldMapUiEntity.MoveComponent.PushMap(t, !0, 1), this.WorldMapUiEntity.SecondaryUiComponent
            .ShowPanel(t, this.GetItem(25), e)
    }
    rKl() {
        let t = !1;
        for (const e of this.Shl)
            if (UiManager_1.UiManager.IsViewOpen(e)) {
                t = !0;
                break
            } this.WorldMapUiEntity.SecondaryUiComponent.ExtraSecondaryUiOpen = t
    }
    get MapScale() {
        return ModelManager_1.ModelManager.WorldMapModel.MapScale
    }
    C4o(t, e, i) {
        return this.y2l(t, Vector2D_1.Vector2D.Create(e?.GetAnchorOffset()), i)
    }
    y2l(t, e, i, s) {
        t = Vector2D_1.Vector2D.Distance(t, e);
        let r = i ? WorldMapDefine_1.MARK_CLICK_RANGE : this.BFo.MarkMenuRectSize;
        return s && (r *= ModelManager_1.ModelManager.WorldMapModel.JoystickClickMultiplier), [t * this
            .MapScale <= r, t
        ]
    }
    g4o(t) {
        this.WorldMapUiEntity.MoveComponent.IsTweeningMove && this.WorldMapUiEntity.MoveComponent
        .KillTweening(), this.WorldMapUiEntity?.WorldMapExtraUiPanelComponent.ClickEmpty(t) || (ModelManager_1
                .ModelManager.WorldMapModel.CurrentFocalMarkId && ModelManager_1.ModelManager.WorldMapModel
                .CurrentFocalMarkType && this.v3o.SetMarkUnFocal(ModelManager_1.ModelManager.WorldMapModel
                    .CurrentFocalMarkType, ModelManager_1.ModelManager.WorldMapModel.CurrentFocalMarkId),
                WorldMapController_1.WorldMapController.ClearFocalMarkItem(), this.WorldMapUiEntity
                .SecondaryUiComponent.IsSecondaryUiOpening ? (this.z3o = !1, this.WorldMapUiEntity
                    .UpdateMarkItems(), this.u4o()) : ModelManager_1.ModelManager.MapModel.GetMarkCountByType(
                9) === ModelManager_1.ModelManager.WorldMapModel.CustomMarkSize ? ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("WorldMapTagFull") : ModelManager_1.ModelManager
                .WorldMapModel.CustomMarksIsShow && !ModelManager_1.ModelManager.WorldMapModel
                .EnableInstanceDungeonFilterMark && 1 !== this.zAd && (this.WorldMapUiEntity.ClickedItem = this
                    ._5o(t), this.WorldMapUiEntity.ClickedItem && (this.WorldMapUiEntity.ClickedItem
                        .IsIgnoreScaleShow = !0, this.WorldMapUiEntity.ClickedItem.IsCanShowView = !0, this.M4o(
                            this.WorldMapUiEntity.ClickedItem, 0)), AudioSystem_1.AudioSystem.PostEvent(
                        "play_ui_ia_spl_map_click_com")))
    }
    _5o(t) {
        var e = void 0,
            i = t.X,
            s = t.Y,
            i = MapController_1.MapController.GetNewCustomMarkPosition(i, -s),
            s = new MapDefine_1.DynamicMarkCreateInfo({
                MarkId: 1,
                TrackTarget: i,
                MarkConfigId: 1,
                MarkType: 9,
                MapAndDungeonInfo: {
                    MapConfigId: this.$Ya
                }
            });
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 63,
                "[CustomMarkItem Debug]WorldMapView.CreateNewCustomMarkItem->", ["position", t], ["info", s]), (
                e = this.v3o.CreateCustomMark(s))
            ?.SetIsNew(!0), e
    }
    v4o(t) {
        let e = this.j3o.get(t);
        return e || (e = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.j3o.set(t, e)), e
    }
    p4o(t, e) {
        this.WorldMapUiEntity.WorldMapExtraUiPanelComponent.ClickMarks(t, e) || (this.WorldMapUiEntity
            .SecondaryUiComponent.IsSecondaryUiOpening && (this.z3o = !0), this.u4o(() => {
                this.E4o(t, e), AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_spl_map_click_com")
            }), ModelManager_1.ModelManager.WorldMapModel.CurrentFocalMarkId && ModelManager_1.ModelManager
            .WorldMapModel.CurrentFocalMarkType && this.v3o.SetMarkUnFocal(ModelManager_1.ModelManager
                .WorldMapModel.CurrentFocalMarkType, ModelManager_1.ModelManager.WorldMapModel
                .CurrentFocalMarkId), WorldMapController_1.WorldMapController.ClearFocalMarkItem())
    }
    OpenMapExploreAreaDetailView(t, e) {
        UiManager_1.UiManager.OpenView("MapExploreDetailView", {
            AreaId: t,
            ExploreType: e
        }, (t, e) => {
            t && UiModel_1.UiModel.NormalStack.Peek()
                .AddChildViewById(e)
        })
    }
    async a2l(t, e, i) {
        await this.I2l({
            MarkId: e.MarkId,
            MarkType: e.MarkType,
            MapId: t,
            Focal: !1,
            FocusTween: e.FocusTween ?? !0,
            Gravity: i
        }), await this.l2l(e)
    }
    async l2l(t) {
        var e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(t.MarkId);
        let i = void 0;
        if (e) {
            if (!ModelManager_1.ModelManager.MapModel.IsMarkFogUnlock(t.MarkId)) return void ControllerHolder_1
                .ControllerHolder.GenericPromptController.ShowPromptByCode("MapAreaIsLock");
            var s = ModelManager_1.ModelManager.MapModel.GetConfigMarkTrackTarget(t.MarkId);
            i = MapUtil_1.MapUtil.GetTrackUiPositionByTrackTargetConfig(s, e.RelativeDungeonId)
        } else {
            s = ModelManager_1.ModelManager.MapModel.GetMark(t.MarkType, t.MarkId);
            if (void 0 === s) return void ControllerHolder_1.ControllerHolder.GenericPromptController
                .ShowPromptByCode("MapAreaIsLock");
            i = MapUtil_1.MapUtil.GetTrackUiPositionByTrackTargetConfig(s.TrackTarget, s.InstanceDungeonId ?? s
                .MapId)
        }
        var e = this.v3o.GetMarkItem(t.MarkType, t.MarkId),
            s = t.FocusTween ?? !0,
            r = Vector2D_1.Vector2D.Create(i);
        e ? this.WorldMapUiEntity.MoveComponent.PushMap(e, s) : this.WorldMapUiEntity.MoveComponent
            .PushMapByUiPosition(i, s), await this.WorldMapUiEntity?.Map?.MapRangePanel.SetRangeComponentShow(r,
                t.Width, t.Height), t.Tips && ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId(t.Tips)
    }
    U4o(t, e) {
        var i = this.v3o.GetMarkItem(t, e);
        if (i) {
            if (i.GetIsStrictConfigMark()) {
                var s, r = i;
                if (!r.IsFogUnlock) return s = r.MarkConfig.FogHide, s = ConfigManager_1.ConfigManager
                    .WorldMapConfig.GetMapFogConfig(s), void this.u7c(s?.UnlockCondition ?? 0);
                if (!r.IsConditionShouldShow && !i.MarkItemEntity.IsTempMapMark) {
                    if (29 !== r.MarkType && 28 !== r.MarkType) return void this.u7c(r.MarkConfig
                    .ShowCondition);
                    if (!r.IsConditionShouldShowWithoutServerState && !i.MarkItemEntity.IsTempMapMark)
                    return void this.u7c(r.MarkConfig.ShowCondition)
                }
            }
            i.IsCanShowView = !0, i.IsIgnoreScaleShow = !0, i.GetInteractiveFlag() && this.viu(i, !0)
        } else MapLogger_1.MapLogger.Error(63, "申请了不存在的地图标记", ["地图标记类型:", t], ["地图标记Id", e])
    }
    u7c(t) {
        !(t <= 0) && (t = ConfigManager_1.ConfigManager.WorldMapConfig.GetConditionGroup(t)
            ?.HintText) && !StringUtils_1.StringUtils.IsEmpty(t) ? (t = ConfigManager_1.ConfigManager.MapConfig
                .GetLocalText(t), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                    "UnlockCondition", t)) : ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode("MapAreaIsLock")
    }
    d2l() {
        var t = this.v3o.GetTrackMenuMarkList();
        const e = [];
        return this.WorldMapUiEntity?.IsInPlayerMap && e.push({
            IsPlayerSelf: !0,
            Icon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_WorldMapPlayer1"),
            Title: ModelManager_1.ModelManager.FunctionModel.GetPlayerName()
        }), t.forEach(t => {
            e.push({
                Icon: t.IconPath,
                StateIcon: t.GetStateIconPath(),
                MarkItem: t
            })
        }), e
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        let e = void 0;
        var i = t[0];
        if ("BVB_Level" === i) return s = Number(t[1]), (r = this.v3o?.GetMarkItem(45, s)) ? (r = r
            .GetRootItemSync()) ? [r, r] : void 0 : void(Log_1.Log.CheckError() && Log_1.Log.Error(
            "Guide", 95, "聚焦引导的额外参数配置有误, 找不到对应的卡牌NPC标记", ["markId", s]));
        if ("BarItem" === i) return this.DJm?.GetGuideUiItemAndUiItemForShowEx(t);
        if ("SheriffAnomaly" === i) return r = Number(t[1]), (s = ModelManager_1.ModelManager.SheriffModel
            ?.GetAnomalyInfo(r)) && 0 !== s.MarkId ? (i = this.v3o?.GetMarkItem(49, s.MarkId)) ? (i = i
            .GetRootItemSync()) ? [i, i] : void 0 : void(Log_1.Log.CheckError() && Log_1.Log.Error(
            "Guide", 95, "聚焦引导找不到天眼事件地图标记", ["markId", s.MarkId])) : void(Log_1.Log.CheckError() &&
            Log_1.Log.Error("Guide", 95, "聚焦引导的额外参数配置有误, 找不到天眼事件", ["anomalyId", r]));
        if ("PanelIndex" === t[0]) {
            i = Number(t[1]);
            e = this.WorldMapUiEntity.SecondaryUiComponent.GetSecondaryPanelGuideFocusUiItem(i)
        } else {
            var s = Number(t[0]),
                r = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(s)
                ?.ObjectType;
            if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16, "聚焦引导的额外参数配置有误, 找不到地图标记",
                ["markId", s]));
            const a = this.v3o.GetMarkItem(r, s);
            if (this.WorldMapUiEntity.MoveComponent.SetMapPosition(a, !0, 1, void 0, void 0, !0, !0), void 0 ===
                (e = a?.View?.GetIconItem())) return;
            e.GetOwner()
                .AddComponentByClass(UE.UIButtonComponent.StaticClass(), !1, new UE.Transform, !1)
                .OnClickCallBack.Bind(() => {
                    this.f4o(a)
                })
        }
        return void 0 !== e ? [e, e] : void 0
    }
    Tka() {
        if (!LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .HasCleanInvalidCustomMark, !1)) {
            var t = this.v3o.GetMarkItemsByType(9, !1);
            if (t) {
                var e = [];
                for (const i of t.values()) this.v3o.InValidMapTile(i.WorldPosition) || e.push(i.MarkId);
                0 < e.length && MapController_1.MapController.RequestRemoveMapMarks(9, e)
            }
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .HasCleanInvalidCustomMark, !0)
        }
    }
    $lh() {
        this.WorldMapUiEntity.InteractComponent.SetJoystickFocus(!1), this.w3o.splice(0)
    }
    Nfc() {
        var t, e = this.WorldMapUiEntity.WorldMapAlterMapComponent.CanChangeMapGravity;
        this.Gfc.SetUiActive(e), e && (t = 1 === ModelManager_1.ModelManager.WorldMapModel.WorldMapGravity, t =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t ? "SP_BtnOverviewBDown" :
                "SP_BtnOverviewB"), this.Gfc.SetSprite(t)), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnUpdateGravityBtn, e)
    }
    dwu() {
        var t = ModelManager_1.ModelManager.MapModel.GetAllUnlockedAreas()
            ?.get(CommonParamById_1.configCommonParamById.GetIntConfig("UnderseaOverviewUnlockAreaId")) ?? !1;
        this.GetItem(22)
            .SetUIActive(ModelManager_1.ModelManager.WorldMapModel.IsNeedCustomizedThumbnail(this.v3o.MapId) &&
                t)
    }
    j61() {
        var t;
        ModelManager_1.ModelManager.WorldMapModel.EnableDebug && (t = ModelManager_1.ModelManager.WorldMapModel
            .LastWorldMapPointerWorldPosition) && UE.LGUIBPLibrary.ClipBoardCopy(
            `${Math.floor(t.X)},${Math.floor(t.Y)},${Math.floor(t.Z)},` + ModelManager_1.ModelManager
            .WorldMapModel.CurrentWorldMapConfigId)
    }
    uaf(t, e) {
        this.WorldMapUiEntity?.WorldMapExtraUiPanelComponent.IsExtraUiViewOpened || (this.ZAd.SetMapNotesState(!
                1), this.K3o.StopCurrentSequence(), this.K3o.PlayLevelSequenceByName("Hide")), this
            .WorldMapUiEntity?.WorldMapExtraUiPanelComponent?.OpenUi(t, this.GetItem(25), e)
    }
}
exports.WorldMapView = WorldMapView;
//# sourceMappingURL=WorldMapView.js.map
