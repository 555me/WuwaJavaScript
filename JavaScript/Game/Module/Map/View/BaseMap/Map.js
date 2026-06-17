"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseMap = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    AutoPilotLine_1 = require("../../../AutoPilot/AutoPilotLine"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    MarkGravityReverseIconComponent_1 = require("../../Marks/MarkItemView/Components/MarkGravityReverseIconComponent"),
    MapLogger_1 = require("../../Misc/MapLogger"),
    MapRangePanel_1 = require("../SubView/MapRangePanel"),
    MapMarkMgr_1 = require("./Assistant/MapMarkMgr"),
    MapRoadWaysMgr_1 = require("./Assistant/MapRoadWaysMgr"),
    MapTileMgr_1 = require("./Assistant/MapTileMgr");
class BaseMap extends UiPanelBase_1.UiPanelBase {
        constructor(t) {
            super(), this.SelfPlayerNode = void 0, this.PlayerArrow = void 0, this.PlayerOutOfBoundIndicator =
                void 0, this.MapType = 2, this.dAi = 1, this.lUi = 1, this.CAi = void 0, this.MapTileMgr = void 0,
                this.fAi = void 0, this.pAi = 100, this.vAi = void 0, this.C1a = !1, this.Z3_ = 0, this.e4_ = 0,
                this.bfc = void 0, this.z7m = void 0, this.kGc = void 0, this.uBc = void 0, this.jWf = void 0, this
                .MAi = () => {
                    this.MapTileMgr.OnMapSetUp(), this.MapTileMgr.LoadMapBorder(), this.CAi.OnMapSetup(), this.jWf
                        ?.OnMapSetup(), this.RootItem.SetUIActive(!0)
                }, this.e4_ = t.InstanceId, this.Z3_ = ModelManager_1.ModelManager.MapModel
                .GetDungeonWorldMapConfigId(t.InstanceId), this.MapType = t.MapType, this.dAi = t.MapDefaultScale,
                this.lUi = t.MarkScale ?? 1, this.pAi = t.ClickRange ?? 100, this.fAi = t.PreloadTiles, this.kGc = t
                .Gravity ?? 1
        }
        get MapId() {
            return this.Z3_
        }
        get InstanceDungeonId() {
            return this.e4_
        }
        get MapRangePanel() {
            return this.bfc
        }
        get AutoPilotLine() {
            return this.z7m
        }
        get MapRootItem() {
            return this.RootItem
        }
        get MapGravity() {
            return this.kGc
        }
        Tick() {
            this.CAi?.Tick()
        }
        async ChangeMapAsync(t, e) {
            var i;
            this.MapId !== t || this.kGc !== e ? (i = ModelManager_1.ModelManager.MapModel
                .GetInstanceIdByWorldMapId(t), this.e4_ = i, this.Z3_ = ModelManager_1.ModelManager.MapModel
                .GetDungeonWorldMapConfigId(i), this.kGc = e, i = new UiAsyncTask_1.UiAsyncTask(
                    "Map.ChangeMapAsync", async () => {
                        this.WaitToDestroy || (this.bfc?.Destroy(), this.bfc = new MapRangePanel_1
                            .MapRangePanel(this), this.z7m?.Destroy(), this.z7m = new AutoPilotLine_1
                            .AutoPilotLine(this), await this.MapTileMgr.OnChangeTilesAsync(this.Z3_,
                                this.e4_, this.kGc), this.MapRangePanel.CheckExploreMarkRangeInfo(),
                            this.AutoPilotLine?.CheckAutoPilotLineInfo(), this.CAi.OnChangeWorldMap(this
                                .Z3_, this.e4_, this.kGc), this.jWf?.OnChangeWorldMap(this.Z3_))
                    }), await this.RunAsyncTask(i)) : MapLogger_1.MapLogger.Debug(63,
                "地图系统->切换地图失败， 地图参数没有发生变化", ["InstanceDungeonIdInner", this.e4_], ["instanceId", t], [
                    "MapIdInner", this.Z3_
                ], ["MapGravity", this.kGc], ["gravity", e])
        }
        OnBeforeDestroy() {
            this.UnBindEvents(), this.uBc?.RecycleToPool(), this.uBc = void 0, this.CAi.Dispose(), this.CAi =
                void 0, this.MapTileMgr.Dispose(), this.MapTileMgr = void 0, this.bfc?.Destroy(), this.bfc = void 0,
                this.z7m?.Destroy(), this.z7m = void 0, this.jWf?.Dispose(), this.jWf = void 0
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UITexture],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UITexture],
                [9, UE.UITexture],
                [10, UE.UIItem],
                [11, UE.UIItem],
                [12, UE.UIItem],
                [13, UE.UIItem]
            ]
        }
        async OnBeforeStartAsync() {
            this.SelfPlayerNode = this.GetItem(0), 2 === this.MapType && (this.uBc =
                    new MarkGravityReverseIconComponent_1.MarkGravityReverseIconComponent, await this.uBc
                    .CreateByPoolResourceIdAsync("UiItem_MarkReverse", this.SelfPlayerNode)), this.SetMapScale(this
                    .dAi), this.F$t(this.lUi), this.yWe(), this.RootItem.SetUIActive(!1), this.GetItem(11)
                .SetUIActive(!1), this.GetItem(12)
                .SetUIActive(!1), 2 === this.MapType && await this.pqc()
        }
        OnStart() {
            this.PlayerOutOfBoundIndicator = this.GetItem(2), this.PlayerArrow = this.GetItem(1), this.RootItem
                .SetHierarchyIndex(0);
            var t = this.GetItem(6);
            t.SetWidth(2 * this.pAi), t.SetHeight(2 * this.pAi), t.SetUIActive(!1), this.vAi =
                new LevelSequencePlayer_1.LevelSequencePlayer(t), this.bfc = new MapRangePanel_1.MapRangePanel(
                this), this.bfc.CheckExploreMarkRangeInfo(), this.z7m = new AutoPilotLine_1.AutoPilotLine(this),
                this.z7m.CheckAutoPilotLineInfo()
        }
        F$t(t) {
            var e = this.GetItem(3),
                i = this.GetItem(4);
            let s = this.GetTexture(5);
            2 === BaseMap.MapMaterialVersion && (s = this.GetTexture(9));
            var a = this.GetItem(7),
                r = this.GetTexture(8),
                e = {
                    MapType: this.MapType,
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    MarkContainer: e,
                    MarkScale: t,
                    Gravity: this.kGc
                },
                t = (this.CAi = new MapMarkMgr_1.MapMarkMgr(e), this.CAi.Initialize(), this.GetItem(10)),
                e = {
                    MapRootItem: this.RootItem,
                    TileContainer: i,
                    TileTexture: s,
                    SubMapContainer: a,
                    SubMapTexture: r,
                    MapType: this.MapType,
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    MapVersion: BaseMap.MapMaterialVersion,
                    PreloadTiles: this.fAi,
                    FogUnlockItem: t,
                    Gravity: this.kGc
                };
            this.MapTileMgr = new MapTileMgr_1.MapTileMgr(e), this.MapTileMgr.Initialize(), this.jWf =
                new MapRoadWaysMgr_1.MapRoadWaysMgr({
                    MapId: this.MapId,
                    InstanceDungeonId: this.InstanceDungeonId,
                    Container: this.GetItem(13)
                })
        }
        get MarkContainer() {
            return this.GetItem(3)
        }
        get FogUnlockAnchorItem() {
            return this.GetItem(10)
        }
        yWe() {
            2 !== this.MapType && (ModelManager_1.ModelManager.GameModeModel.WorldDone ? this.MAi() : EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.MAi))
        }
        UnBindEvents() {
            2 !== this.MapType && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDone, this.MAi) &&
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.MAi)
        }
        async pqc() {
            this.MapTileMgr.OnMapSetUp(), await this.MapTileMgr.LoadMapBorder(), this.CAi.OnMapSetup(), this.jWf
                ?.OnMapSetup(), this.RootItem.SetUIActive(!0)
        }
        GetAllMarkItems() {
            return this.CAi.GetAllMarkItems()
        }
        GetMarkItemsByType(t, e = !0) {
            return this.CAi.GetMarkItemsByType(t, e)
        }
        GetMarkItemsByClickPosition(t) {
            return this.CAi.GetMarkItemsByClickPosition(t)
        }
        GetMarkItem(t, e) {
            return this.CAi.GetMarkItem(t, e)
        }
        CreateCustomMark(t) {
            return this.CAi.CreateDynamicMark(t)
        }
        FindNearbyMarkItems(t, e, i) {
            return this.CAi.FindNearbyMarkItems(t, e, i)
        }
        FindNearbyMarkItemsByPosition(t, e, i) {
            return this.CAi.FindNearbyMarkItemsByPosition(t, e, i)
        }
        GetTrackMenuMarkList() {
            return this.CAi.GetTrackMenuMarkList()
        }
        GetNavigateMarkList() {
            return this.CAi.GetNavigateMarkList()
        }
        get MapOffset() {
            return this.MapTileMgr.MapOffset
        }
        get FakeOffset() {
            return this.MapTileMgr.FakeOffset
        }
        ShowSubMapTile(t, e, i) {
            this.MapTileMgr.ShowSubMapByPosition(t, e, i)
        }
        HideSubMapTile() {
            this.MapTileMgr.HideSubMap()
        }
        GetAllMapTileItems() {
            return this.MapTileMgr.GetMapTileItems()
        }
        GetWorldMapCenterPosition() {
            return this.MapTileMgr.GetWorldMapCenterPosition()
        }
        GetMultiMapAreaIdByPosition(t) {
            return this.MapTileMgr.GetMultiMapAreaIdByPosition(t)
        }
        GetSubMapGroupByPosition(t) {
            return this.MapTileMgr.GetSubMapGroupByPosition(t)
        }
        GetWorldMapCenterAreaId() {
            var t = this.MapTileMgr.GetWorldMapCenterPosition();
            return t ? this.MapTileMgr.GetMultiMapAreaIdByPosition(t) : 0
        }
        UpdateCurrentAreaMapGroupId(t) {
            this.MapTileMgr.UpdateCurrentAreaMapGroupId(t)
        }
        SetMapScale(t) {
            this.RootItem.SetUIRelativeScale3D(new UE.Vector(t, t, t))
        }
        HandleFogAreaOpen(t) {
            this.MapTileMgr.HandleFogAreaOpen(t)
        }
        HandleMapTileDelegate() {
            this.MapTileMgr.HandleDelegate()
        }
        UnBindMapTileDelegate() {
            this.MapTileMgr.UnBindDelegate()
        }
        HandleSceneGamePlayMarkItemOpen(t, e, i) {
            t = this.GetMarkItemsByType(t);
            t && t.forEach(t => {
                t && t.MarkConfig && t.MarkConfig.RelativeSubType === i && (t.IsCanShowView = !0, t
                    .ViewUpdateAsync(GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation())
                    .then(() => {
                        t.View?.PlayUnlockSequence()
                    }, void 0))
            })
        }
        SetClickRangeVisible(t, e = Vector2D_1.Vector2D.Create(0, 0)) {
            this._1a(t, e)
        }
        async _1a(t, e) {
            var i;
            return this.C1a !== t && (i = this.GetItem(6), this.C1a = t, this.C1a ? (i.SetUIActive(this.C1a), i
                .D_SetWorldScale3D(new UE.VectorDouble(1, 1, 1)), i?.SetAnchorOffset(e.ToUeVector2D(!0)),
                await this.vAi?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)) : (await this
                .vAi?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise), i?.SetUIActive(this
                    .C1a))), !0
        }
        InValidMapTile(t) {
            return this.MapTileMgr.InValidTile(t)
        }
        UpdateDraggableParams(t) {
            this.MapTileMgr.UpdateDraggableParams(t)
        }
        ResetDraggableParams() {
            this.MapTileMgr.ResetDraggableParams()
        }
        SetPlayerGravityActive(t, e) {
            e && (this.uBc.Gravity = e), this.uBc.SetActive(t)
        }
        SetDebugMarkPosition(t) {
            var e = this.GetItem(11);
            e.SetAsLastHierarchy(), e.SetUIActive(!0), e.SetAnchorOffset(t.ToUeVector2D(!0))
        }
        SetDebugPath(t) {
            var e = this.GetItem(12);
            e.SetUIActive(!0), e.GetOwner()
                .GetComponentByClass(UE.UI2DLineRaw.StaticClass())
                .SetPoints(t)
        }
        SetMarkUnFocal(t, e) {
            this.CAi.RefreshMarkRenderOrderBySelect(t, e, !1)
        }
        SetMarkFocal(t, e) {
            this.CAi.RefreshMarkRenderOrderBySelect(t, e, !0)
        }
    }(exports.BaseMap = BaseMap)
    .MapMaterialVersion = 2;
//# sourceMappingURL=Map.js.map
