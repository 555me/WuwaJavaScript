"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MiniMap = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    AutoPilotLine_1 = require("../../../AutoPilot/AutoPilotLine"),
    BattleUiDefine_1 = require("../../../BattleUi/BattleUiDefine"),
    TaskMarkItem_1 = require("../../Marks/MarkItem/TaskMarkItem"),
    TaskMarkItemView_1 = require("../../Marks/MarkItemView/TaskMarkItemView"),
    MapRangePanel_1 = require("../SubView/MapRangePanel"),
    MapMarkMgr_1 = require("./Assistant/MapMarkMgr"),
    MapRoadWaysMgr_1 = require("./Assistant/MapRoadWaysMgr"),
    MapSoundBoxSfxMgr_1 = require("./Assistant/MapSoundBoxSfxMgr"),
    MapTileMgr_1 = require("./Assistant/MapTileMgr");
class MiniMap extends UiPanelBase_1.UiPanelBase {
        constructor(t, i, e, s = 1, a) {
            super(), this.MapType = 1, this.Z3_ = 0, this.e4_ = 0, this.CAi = void 0, this.MapTileMgr = void 0, this
                .ODl = void 0, this.fAi = void 0, this.dAi = 1, this.lUi = 1, this.Lfc = void 0, this.J7m = void 0,
                this.jWf = void 0, this.MAi = () => {
                    this.MapTileMgr.OnMapSetUp(), this.MapTileMgr.LoadMapBorder(), this.CAi.OnMapSetup(), this.jWf
                        ?.OnMapSetup(), this.RootItem.SetUIActive(!0)
                }, this.MapType = t, this.e4_ = i, this.Z3_ = ModelManager_1.ModelManager.MapModel
                .GetDungeonMapConfigId(i), this.dAi = e, this.lUi = s, this.fAi = a
        }
        get MapId() {
            return this.Z3_
        }
        set MapId(t) {
            this.Z3_ = t
        }
        get InstanceDungeonId() {
            return this.e4_
        }
        set InstanceDungeonId(t) {
            this.e4_ = t
        }
        get MapGravity() {
            return ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity
        }
        OnBeforeDestroy() {
            this.UnBindEvents(), this.CAi?.Dispose(), this.CAi = void 0, this.MapTileMgr?.Dispose(), this
                .MapTileMgr = void 0, this.ODl = void 0, this.Lfc?.Destroy(), this.Lfc = void 0, this.J7m
            ?.Destroy(), this.J7m = void 0, this.jWf?.Dispose(), this.jWf = void 0
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [2, UE.UITexture],
                [1, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UITexture],
                [5, UE.UIItem],
                [6, UE.UITexture],
                [7, UE.UIItem]
            ]
        }
        OnStart() {
            this.SetMapScale(this.dAi), this.F$t(this.lUi), this.yWe(), this.RootItem.SetUIActive(!1), this.RootItem
                .SetHierarchyIndex(0), this.Lfc = new MapRangePanel_1.MapRangePanel(this), this.Lfc
                .CheckExploreMarkRangeInfo(), this.J7m = new AutoPilotLine_1.AutoPilotLine(this), this.J7m
                ?.CheckAutoPilotLineInfo()
        }
        F$t(t) {
            var i = this.GetItem(0),
                e = this.GetItem(1);
            let s = this.GetTexture(2);
            var a = this.GetItem(3),
                n = this.GetTexture(4),
                h = (s.SetUIActive(!1), 2 === MiniMap.MapMaterialVersion && (s = this.GetTexture(6))
                    .SetUIActive(!1), this.GetItem(5)),
                i = {
                    MapType: this.MapType,
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    MarkContainer: i,
                    MarkScale: t
                },
                t = (this.CAi = new MapMarkMgr_1.MapMarkMgr(i), this.CAi.Initialize(), {
                    MapRootItem: this.RootItem,
                    TileContainer: e,
                    TileTexture: s,
                    SubMapContainer: a,
                    SubMapTexture: n,
                    MapType: this.MapType,
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    MapVersion: MiniMap.MapMaterialVersion,
                    PreloadTiles: this.fAi,
                    SubMapMask: h
                });
            this.MapTileMgr = new MapTileMgr_1.MapTileMgr(t), this.MapTileMgr.Initialize(), this.ODl =
                new MapSoundBoxSfxMgr_1.MapSoundBoxSfxMgr, this.jWf = new MapRoadWaysMgr_1.MapRoadWaysMgr({
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    Container: this.GetItem(7)
                })
        }
        yWe() {
            ModelManager_1.ModelManager.GameModeModel.WorldDone ? this.MAi() : EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldDone, this.MAi)
        }
        UnBindEvents() {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.MAi) && EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.WorldDone, this.MAi)
        }
        MiniMapUpdateMarkItems(a, n, h) {
            this.CAi.UpdateNearbyMarkItem(h, i => {
                i.LogicUpdate(h), i.IsInAoiRange = !0, i.ViewUpdateAsync(h), this.ODl
                    .OnMarkItemBecomeVisible(i, h);
                var t = i.UiPosition;
                if (t) {
                    const e = Vector2D_1.Vector2D.Create(t.X, t.Y);
                    if (i.CanOutOfBound) {
                        const s = Vector2D_1.Vector2D.Create();
                        e.Multiply(n, s)
                            .Addition(a, s);
                        let t = !1;
                        i instanceof TaskMarkItem_1.TaskMarkItem && i.View instanceof TaskMarkItemView_1
                            .TaskMarkItemView && (t = i.View.IsRangeImageActive() ?? !1), s.Size() >
                            BattleUiDefine_1.CLAMP_RANGE && !t ? (s.DivisionEqual(s.Size())
                                .MultiplyEqual(BattleUiDefine_1.CLAMP_RANGE)
                                .SubtractionEqual(a)
                                .DivisionEqual(n), i.GetRootItemAsync()
                                .then(t => {
                                    t?.IsValid() && i.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(
                                        0) && t.SetAnchorOffset(s.ToUeVector2D(!0))
                                })) : i.GetRootItemAsync()
                            .then(t => {
                                t?.IsValid() && i.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(0) &&
                                    t.SetAnchorOffset(e.ToUeVector2D(!0))
                            })
                    } else i.GetRootItemAsync()
                        .then(t => {
                            t?.IsValid() && i.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(0) && t
                                .SetAnchorOffset(e.ToUeVector2D(!0))
                        })
                }
            }, t => {
                t.IsInAoiRange = !1, t.LogicUpdate(h), t.ViewUpdateAsync(h), this.ODl
                    .OnMarkItemBecomeInvisible(t)
            }), this.Lfc.MiniMapUpdate()
        }
        Tick() {
            this.CAi?.Tick(), this.J7m?.OnMiniMapTick()
        }
        UpdateMinimapTiles(t) {
            this.MapTileMgr.UpdateMinimapTiles(t)
        }
        SetMapScale(t) {
            this.RootItem.D_SetWorldScale3D(new UE.VectorDouble(t, t, t))
        }
        GetMarkItem(t, i) {
            return this.CAi.GetMarkItem(t, i)
        }
        async ChangeMapAsync(t) {
            this.MapId !== t && (t = ModelManager_1.ModelManager.MapModel.GetInstanceIdByWorldMapId(t), this
                .InstanceDungeonId = t, this.Z3_ = ModelManager_1.ModelManager.MapModel
                .GetDungeonWorldMapConfigId(t), t = new UiAsyncTask_1.UiAsyncTask("Map.ChangeMapAsync",
            async () => {
                        this.WaitToDestroy || (this.Lfc?.Destroy(), this.Lfc = new MapRangePanel_1
                            .MapRangePanel(this), this.J7m?.Destroy(), this.J7m = new AutoPilotLine_1
                            .AutoPilotLine(this), await this.MapTileMgr.OnChangeTilesAsync(this.Z3_,
                                this.e4_, this.MapGravity), this.Lfc.CheckExploreMarkRangeInfo(), this
                            .J7m?.CheckAutoPilotLineInfo(), this.CAi.OnChangeWorldMap(this.Z3_, this
                                .e4_, this.MapGravity), this.jWf?.OnChangeWorldMap(this.Z3_))
                    }), await this.RunAsyncTask(t))
        }
        get MarkContainer() {
            return this.GetItem(0)
        }
    }(exports.MiniMap = MiniMap)
    .MapMaterialVersion = 2;
//# sourceMappingURL=MiniMap.js.map
