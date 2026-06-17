"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSecondaryUiComponent = void 0;
const MapComponent_1 = require("../../Map/Base/MapComponent"),
    RogueResMapEntrancePanel_1 = require("../../PermanentRogue/View/RogueResMapEntrancePanel"),
    ActivityListPanel_1 = require("../SubViews/ActivityListPanel/ActivityListPanel"),
    ParkourEntrancePanel_1 = require("../SubViews/ActivityPanel/ParkourEntrancePanel"),
    BoxPanel_1 = require("../SubViews/BoxPanel/BoxPanel"),
    CaveHoleSecondaryPanel_1 = require("../SubViews/CaveHole/CaveHoleSecondaryPanel"),
    CommonGamePlayPanel_1 = require("../SubViews/CommonGamePlay/CommonGamePlayPanel"),
    CorniceMeetingEntrancePanel_1 = require("../SubViews/CorniceMeeting/CorniceMeetingEntrancePanel"),
    CustomMarkPanel_1 = require("../SubViews/CustomMarkPanel/CustomMarkPanel"),
    DetectorPanel_1 = require("../SubViews/DectetorPanel/DetectorPanel"),
    EnrichmentAreaPanel_1 = require("../SubViews/Enrichment/EnrichmentAreaPanel"),
    WorldMapFishingCageSecondaryPanel_1 = require("../SubViews/Fishing/WorldMapFishingCageSecondaryPanel"),
    WorldMapFishingDockSecondaryPanel_1 = require("../SubViews/Fishing/WorldMapFishingDockSecondaryPanel"),
    WorldMapFishingPointSecondaryPanel_1 = require("../SubViews/Fishing/WorldMapFishingPointSecondaryPanel"),
    WorldMapFishingShipSecondaryPanel_1 = require("../SubViews/Fishing/WorldMapFishingShipSecondaryPanel"),
    GeneralPanel_1 = require("../SubViews/GeneralPanel/GeneralPanel"),
    GreatSwordMarkPanel_1 = require("../SubViews/GreatSword/GreatSwordMarkPanel"),
    HonamiScanItemPanel_1 = require("../SubViews/HonamiPanel/HonamiScanItemPanel"),
    HonamiScanMachinePanel_1 = require("../SubViews/HonamiPanel/HonamiScanMachinePanel"),
    InfrastructureObservatoryPanel_1 = require("../SubViews/InfrastructurePanel/InfrastructureObservatoryPanel"),
    InfrastructureRoadPanel_1 = require("../SubViews/InfrastructurePanel/InfrastructureRoadPanel"),
    InstanceDungeonEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/InstanceDungeonEntrancePanel"),
    RoguelikeEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/RoguelikeEntrancePanel"),
    ShipTowerEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/ShipTowerEntrancePanel"),
    TowerEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/TowerEntrancePanel"),
    WeeklyRogueEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/WeeklyRogueEntrancePanel"),
    WheelTowerEntrancePanel_1 = require("../SubViews/InstanceDungeonEntrancePanel/WheelTowerEntrancePanel"),
    LordGymPanel_1 = require("../SubViews/LordGymPanel/LordGymPanel"),
    MapMarkTogglePanel_1 = require("../SubViews/MapMarkToggle/MapMarkTogglePanel"),
    MapTravelQuestPanel_1 = require("../SubViews/MapTravel/MapTravelQuestPanel"),
    MarkMenu_1 = require("../SubViews/MarkMenu/MarkMenu"),
    PhantomArenaNpcPanel_1 = require("../SubViews/PhantomArenaPanel/PhantomArenaNpcPanel"),
    PunishReportPanel_1 = require("../SubViews/PunishReport/PunishReportPanel"),
    QuestPanel_1 = require("../SubViews/QuestPanel/QuestPanel"),
    SceneGameplayPanel_1 = require("../SubViews/SceneGameplayPanel/SceneGameplayPanel"),
    SheriffCriminalPanel_1 = require("../SubViews/Sheriff/SheriffCriminalPanel"),
    SheriffQuestPanel_1 = require("../SubViews/Sheriff/SheriffQuestPanel"),
    TeleportPanel_1 = require("../SubViews/TeleportPanel/TeleportPanel"),
    TemporaryTeleportPanel_1 = require("../SubViews/TemporaryTeleportPanel/TemporaryTeleportPanel"),
    TraceExploreEntityPanel_1 = require("../SubViews/TraceExploreEntityPanel/TraceExploreEntityPanel"),
    TrackMenuPanel_1 = require("../SubViews/TrackMenu/TrackMenuPanel"),
    VillageInfrPanel_1 = require("../SubViews/VillageInfrPanel/VillageInfrPanel"),
    VillageInfrTreePanel_1 = require("../SubViews/VillageInfrPanel/VillageInfrTreePanel"),
    WorldMapNotePanel_1 = require("../SubViews/WorldMapNote/WorldMapNotePanel"),
    WorldMapQuickNavigatePanel_1 = require("../SubViews/WorldMapQuickNavigate/WorldMapQuickNavigatePanel"),
    WorldMapDefine_1 = require("../WorldMapDefine"),
    WorldMapSecondaryUi_1 = require("./WorldMapSecondaryUi"),
    worldMapSecondaryPanelCtorMap = new Map([
        [WorldMapDefine_1.ESecondaryPanel.CustomMarkPanel, CustomMarkPanel_1.CustomMarkPanel],
        [WorldMapDefine_1.ESecondaryPanel.QuestPanel, QuestPanel_1.QuestPanel],
        [WorldMapDefine_1.ESecondaryPanel.GeneralPanel, GeneralPanel_1.GeneralPanel],
        [WorldMapDefine_1.ESecondaryPanel.MarkMenuPanel, MarkMenu_1.MarkMenu],
        [WorldMapDefine_1.ESecondaryPanel.ParkourPanel, ParkourEntrancePanel_1.ParkourEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.LordGymPanel, LordGymPanel_1.LordGymPanel],
        [WorldMapDefine_1.ESecondaryPanel.SceneGameplayPanel, SceneGameplayPanel_1.SceneGameplayPanel],
        [WorldMapDefine_1.ESecondaryPanel.TemporaryTeleportPanel, TemporaryTeleportPanel_1.TemporaryTeleportPanel],
        [WorldMapDefine_1.ESecondaryPanel.DetectorPanel, DetectorPanel_1.DetectorPanel],
        [WorldMapDefine_1.ESecondaryPanel.BoxPanel, BoxPanel_1.BoxPanel],
        [WorldMapDefine_1.ESecondaryPanel.EnrichmentAreaPanel, EnrichmentAreaPanel_1.EnrichmentAreaPanel],
        [WorldMapDefine_1.ESecondaryPanel.PunishReportPanel, PunishReportPanel_1.PunishReportPanel],
        [WorldMapDefine_1.ESecondaryPanel.TeleportPanel, TeleportPanel_1.TeleportPanel],
        [WorldMapDefine_1.ESecondaryPanel.InstanceDungeonEntrancePanel, InstanceDungeonEntrancePanel_1
            .InstanceDungeonEntrancePanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.TowerEntrancePanel, TowerEntrancePanel_1.TowerEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.ShipTowerEntrancePanel, ShipTowerEntrancePanel_1.ShipTowerEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.RoguelikePanel, RoguelikeEntrancePanel_1.RoguelikeEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.WeeklyRoguePanel, WeeklyRogueEntrancePanel_1.WeeklyRogueEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.RogueResPanel, RogueResMapEntrancePanel_1.RogueResMapEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.CorniceMeetingPanel, CorniceMeetingEntrancePanel_1
            .CorniceMeetingEntrancePanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.QuickNavigatePanel, WorldMapQuickNavigatePanel_1
            .WorldMapQuickNavigatePanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.CaveHole, CaveHoleSecondaryPanel_1.CaveHoleSecondaryPanel],
        [WorldMapDefine_1.ESecondaryPanel.CommonGamePlayPanel, CommonGamePlayPanel_1.CommonGamePlayPanel],
        [WorldMapDefine_1.ESecondaryPanel.TrackMenuPanel, TrackMenuPanel_1.TrackMenuPanel],
        [WorldMapDefine_1.ESecondaryPanel.WorldMapNotePanel, WorldMapNotePanel_1.WorldMapNotePanel],
        [WorldMapDefine_1.ESecondaryPanel.MapMarkTogglePanel, MapMarkTogglePanel_1.MapMarkTogglePanel],
        [WorldMapDefine_1.ESecondaryPanel.MapTravelQuestPanel, MapTravelQuestPanel_1.MapTravelQuestPanel],
        [WorldMapDefine_1.ESecondaryPanel.FishingShip, WorldMapFishingShipSecondaryPanel_1
            .WorldMapFishingShipSecondaryPanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.FishingPoint, WorldMapFishingPointSecondaryPanel_1
            .WorldMapFishingPointSecondaryPanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.FishingCage, WorldMapFishingCageSecondaryPanel_1
            .WorldMapFishingCageSecondaryPanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.FishingDock, WorldMapFishingDockSecondaryPanel_1
            .WorldMapFishingDockSecondaryPanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.TraceExploreEntityPanel, TraceExploreEntityPanel_1
            .TraceExploreEntityPanel],
        [WorldMapDefine_1.ESecondaryPanel.GreatSwordChallengePanel, GreatSwordMarkPanel_1.GreatSwordMarkPanel],
        [WorldMapDefine_1.ESecondaryPanel.ActivityListPanel, ActivityListPanel_1.ActivityListPanel],
        [WorldMapDefine_1.ESecondaryPanel.HonamiScanItemPanel, HonamiScanItemPanel_1.HonamiScanItemPanel],
        [WorldMapDefine_1.ESecondaryPanel.HonamiScanMachinePanel, HonamiScanMachinePanel_1.HonamiScanMachinePanel],
        [WorldMapDefine_1.ESecondaryPanel.InfrRoadPanel, InfrastructureRoadPanel_1.InfrastructureRoadPanel],
        [WorldMapDefine_1.ESecondaryPanel.InfrObservatoryPanel, InfrastructureObservatoryPanel_1
            .InfrastructureObservatoryPanel
        ],
        [WorldMapDefine_1.ESecondaryPanel.PhantomArenaNpcPanel, PhantomArenaNpcPanel_1.PhantomArenaNpcPanel],
        [WorldMapDefine_1.ESecondaryPanel.WheelTowerEntrancePanel, WheelTowerEntrancePanel_1
            .WheelTowerEntrancePanel],
        [WorldMapDefine_1.ESecondaryPanel.VillageInfrPanel, VillageInfrPanel_1.VillageInfrPanel],
        [WorldMapDefine_1.ESecondaryPanel.VillageInfrTreePanel, VillageInfrTreePanel_1.VillageInfrTreePanel],
        [WorldMapDefine_1.ESecondaryPanel.SheriffCriminalPanel, SheriffCriminalPanel_1.SheriffCriminalPanel],
        [WorldMapDefine_1.ESecondaryPanel.SheriffQuestPanel, SheriffQuestPanel_1.SheriffQuestPanel]
    ]);
class WorldMapSecondaryUiComponent extends MapComponent_1.MapComponent {
    constructor() {
        super(...arguments), this.vFo = new Map
    }
    get ComponentType() {
        return 1
    }
    get ExtraSecondaryUiOpen() {
        return this.PropertyMap.tryGet(0, !1)
    }
    set ExtraSecondaryUiOpen(e) {
        this.PropertyMap.set(0, e)
    }
    IsInternalSecondaryUiOpen() {
        for (var [, e] of this.vFo)
            if (e instanceof WorldMapSecondaryUi_1.WorldMapSecondaryUi && !e.IsUiCloseComplete) return !0;
        return !1
    }
    get IsSecondaryUiOpening() {
        return this.ExtraSecondaryUiOpen || this.IsInternalSecondaryUiOpen()
    }
    get NYa() {
        var e = this.Parent;
        if (void 0 !== e) return e;
        this.LogError(63, "[地图系统]->二级界面组件没有附加到容器下！")
    }
    OnRemove() {
        this.vFo && this.vFo.clear()
    }
    ShowPanel(e, n, a = 1) {
        var r = e.GetSecondaryUiType();
        this.OpenUi(r, n, e, a)
    }
    ShowMarkMenu(e, n) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.MarkMenuPanel, e, n)
    }
    ShowTrackMenu(e, n) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.TrackMenuPanel, e, n)
    }
    ShowWorldMapNotePanel(e, n) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.WorldMapNotePanel, e, n)
    }
    ShowMapMarkTogglePanel(e, n, a) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.MapMarkTogglePanel, e, n, a)
    }
    ShowMapPeriodicActivityPanel(e) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.ActivityListPanel, e)
    }
    ShowQuickNavigate(e, n) {
        this.OpenUi(WorldMapDefine_1.ESecondaryPanel.QuickNavigatePanel, e, n)
    }
    async OpenUi(e, n, ...a) {
        var r = WorldMapDefine_1.ESecondaryPanel[e];
        let i = this.vFo.get(r);
        i ? i.MarkForOpen() : (e = worldMapSecondaryPanelCtorMap.get(e), i = new e, this.vFo.set(r, i), i
            .MarkForOpen(), await i.CreateByResourceIdAsync(i.GetResourceId(), n));
        e = i, r = this.NYa.Map;
        await e.ShowPanel(r, ...a)
    }
    CloseUi(e, n = !0) {
        for (var [, a] of this.vFo)
            if (a instanceof WorldMapSecondaryUi_1.WorldMapSecondaryUi) {
                var r = a.GetRootItem();
                if (a.IsUiOpen && r) return void a.Close(e, n)
            }
    }
    GetSecondaryPanelGuideFocusUiItem(e) {
        return this.vFo.get(WorldMapDefine_1.ESecondaryPanel[e])
            ?.GetGuideFocusUiItem()
    }
    AllSecondaryPanelsUpdateMap() {
        for (var [, e] of this.vFo) {
            var n = this.NYa.Map;
            e.UpdateMap(n)
        }
    }
    CheckSecondaryUiIsOpen(e) {
        e = WorldMapDefine_1.ESecondaryPanel[e];
        return this.vFo?.get(e)
            ?.IsUiOpen ?? !1
    }
}
exports.WorldMapSecondaryUiComponent = WorldMapSecondaryUiComponent;
//# sourceMappingURL=WorldMapSecondaryUiComponent.js.map
