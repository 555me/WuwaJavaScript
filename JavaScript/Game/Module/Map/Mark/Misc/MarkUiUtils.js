"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkUiUtils = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    TrackHelper_1 = require("../../../Track/TrackHelper"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    WorldMapDefine_1 = require("../../../WorldMap/WorldMapDefine"),
    WorldMapSecondaryUiDefine_1 = require("../../../WorldMap/WorldMapSecondaryUiDefine"),
    MapController_1 = require("../../Controller/MapController"),
    MapDefine_1 = require("../../MapDefine"),
    DynamicEntityMarkItem_1 = require("../../Marks/MarkItem/DynamicEntityMarkItem"),
    FixedSceneGamePlayMarkItem_1 = require("../../Marks/MarkItem/FixedSceneGamePlayMarkItem"),
    HonamiScanMarkItem_1 = require("../../Marks/MarkItem/HonamiScanMarkItem"),
    SceneGameplayMarkItem_1 = require("../../Marks/MarkItem/SceneGameplayMarkItem"),
    TaskMarkItem_1 = require("../../Marks/MarkItem/TaskMarkItem"),
    TeleportMarkItem_1 = require("../../Marks/MarkItem/TeleportMarkItem"),
    TemporaryTeleportMarkItem_1 = require("../../Marks/MarkItem/TemporaryTeleportMarkItem");
class MarkUiUtils {
    static IsShowGoto(e) {
        if (e instanceof TeleportMarkItem_1.TeleportMarkItem && !e.IsActivity) return e.IsLocked;
        if (e instanceof HonamiScanMarkItem_1.HonamiScanMarkItem) return e.IsLocked;
        if (24 !== e.MarkType) {
            if (e instanceof SceneGameplayMarkItem_1.SceneGameplayMarkItem) return !!e.IsLocked || void 0 === (r =
                    ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e.MarkConfig.RelativeId)) || r
                .IsClose;
            if (e instanceof FixedSceneGamePlayMarkItem_1.FixedSceneGameplayMarkItem) return e.IsLocked
        }
        if (e instanceof TaskMarkItem_1.TaskMarkItem) return !0;
        if (25 === e.MarkType || 28 === e.MarkType) return e.IsLocked;
        if (this.odl.has(e.MarkType)) return !0;
        if (e instanceof DynamicEntityMarkItem_1.DynamicEntityMarkItem) {
            var r = ConfigManager_1.ConfigManager.MapConfig.GetMonsterDetectionConfig(e.MarkConfigId);
            if (void 0 !== r) {
                r = r.DangerType;
                if (this.E8a.get(r) ?? !1) return !0
            }
            return "number" == typeof e.TrackTarget ? !ModelManager_1.ModelManager.CreatureModel.CheckEntityVisible(
                e.TrackTarget) : !0
        }
        return (WorldMapSecondaryUiDefine_1.markPanelTypeMap.get(e.MarkType) ?? WorldMapDefine_1.ESecondaryPanel
            .GeneralPanel) === WorldMapDefine_1.ESecondaryPanel.GeneralPanel
    }
    static FindNearbyValidGotoMark(e, n) {
        var r = CommonParamById_1.configCommonParamById.GetIntConfig("QuickTransferRange") * MapDefine_1.UNIT;
        const o = n.GetMultiMapId();
        var a, i = 0 !== o,
            e = e.FindNearbyMarkItems(n, r, e => {
                var r, a;
                return !!e.MarkItemEntity?.GamePlay.InGravityLayer && (r = e.MarkItemEntity?.GamePlay.Gravity,
                    0 === (a = n.MarkItemEntity?.GamePlay.Gravity) ? e !== n : e !== n && r === a)
            });
        if (i) {
            r = CommonParamById_1.configCommonParamById.GetIntConfig("SameLayerQuickTransferRange") * MapDefine_1
                .UNIT;
            const M = r * r;
            e.sort((e, r) => {
                var a = e[1] <= M && e[0].GetMultiMapId() === o ? 0 : 1,
                    n = r[1] <= M && r[0].GetMultiMapId() === o ? 0 : 1;
                return a != n ? a - n : e[1] - r[1]
            })
        }
        for ([a] of e) {
            if (a instanceof TeleportMarkItem_1.TeleportMarkItem && !a.IsLocked && a.CanConditionShowView())
            return a;
            if (a instanceof TemporaryTeleportMarkItem_1.TemporaryTeleportMarkItem) return a;
            if ((a instanceof FixedSceneGamePlayMarkItem_1.FixedSceneGameplayMarkItem ||
                    a instanceof SceneGameplayMarkItem_1.SceneGameplayMarkItem) && !a.IsLocked && !a.IsLordGym()) {
                var t = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(a.MarkConfig.RelativeId);
                if (t && !t.IsClose)
                    if (!ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(t.Id)
                        .IsOccupied) return a
            }
            if (a.MarkItemEntity.IsConfigMark) {
                t = a;
                if (1 === t.MarkConfig.EnableQuickTransfer && !t.IsLocked && t.CanConditionShowView()) return t
            }
        }
    }
    static FindNearbyValidGotoMarkByPosition(e, r) {
        var a, n = CommonParamById_1.configCommonParamById.GetIntConfig("QuickTransferRange") * MapDefine_1.UNIT;
        for ([a] of e.FindNearbyMarkItemsByPosition(r, n)) {
            if (a instanceof TeleportMarkItem_1.TeleportMarkItem && !a.IsLocked && a.CanConditionShowView())
            return a.MarkConfigId;
            if ((a instanceof FixedSceneGamePlayMarkItem_1.FixedSceneGameplayMarkItem ||
                    a instanceof SceneGameplayMarkItem_1.SceneGameplayMarkItem) && !a.IsLocked && !a.IsLordGym()) {
                var o = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(a.MarkConfig.RelativeId);
                if (o && !o.IsClose)
                    if (!ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(o.Id)
                        .IsOccupied) return a.MarkConfigId
            }
            if (a.MarkItemEntity.IsConfigMark) {
                o = a;
                if (1 === o.MarkConfig.EnableQuickTransfer && !o.IsLocked && o.CanConditionShowView()) return o
                    .MarkConfigId
            }
        }
    }
    static QuickGotoTeleport(r, a, n) {
        const o = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (o) {
            const M = () => {
                TrackHelper_1.TrackHelper.SetMarkItemTrack(r)
            };
            let e = !0;
            if (e = a instanceof TeleportMarkItem_1.TeleportMarkItem ? !a.IsLocked : e) {
                const l = () => {
                        a instanceof TemporaryTeleportMarkItem_1.TemporaryTeleportMarkItem && MapController_1
                            .MapController.RequestTeleportToTargetByTemporaryTeleport(a.TeleportId, n), a
                            .MarkItemEntity.IsConfigMark && WorldMapController_1.WorldMapController.TryTeleport(a
                                .MarkConfigId, n)
                    },
                    m = () => {
                        M(), l()
                    };
                var i, t = () => {
                    var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id;
                    !MarkUiUtils.IsDungeonBelongDiffMap(e, r.MapId) && Vector_1.Vector.DistSquared(o, r
                            .WorldPosition) <= Vector_1.Vector.DistSquared(a.WorldPosition, r.WorldPosition) ? (
                            (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(223))
                            .FunctionMap.set(2, () => {
                                m()
                            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                        m()
                };
                !ModelManager_1.ModelManager.WorldMapModel.HideQuickTransferConfirmBox ? ((i =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(216))
                    .HasToggle = !0, i.ToggleTextKey = "Text_FastTravelConfirmToggle_text", i.SetToggleFunction(
                        e => {
                            ModelManager_1.ModelManager.WorldMapModel.HideQuickTransferConfirmBox = e
                        }), i.FunctionMap.set(1, () => {
                        ModelManager_1.ModelManager.WorldMapModel.HideQuickTransferConfirmBox = !1
                    }), i.FunctionMap.set(2, t), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(i)) : t()
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63, "[地图系统]MarkUiUtils->没有玩家坐标，快速前往失败", ["markId", a
            .MarkId
        ])
    }
    static IsDungeonBelongDiffMap(e, r) {
        var a = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e),
            n = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(r);
        return (a?.MapConfigId ?? e) !== (n?.MapConfigId ?? r)
    }
}(exports.MarkUiUtils = MarkUiUtils)
.E8a = new Map([
    [0, !0],
    [1, !0],
    [2, !1],
    [3, !1]
]), MarkUiUtils.odl = new Set([26]);
//# sourceMappingURL=MarkUiUtils.js.map
