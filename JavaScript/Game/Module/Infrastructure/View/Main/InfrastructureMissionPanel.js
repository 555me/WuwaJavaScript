"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureMissionPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    InfrastructureMissionItem_1 = require("./InfrastructureMissionItem");
class InfrastructureMissionPanel extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.q5m = void 0, this.LevelSequencePlayer = void 0, this.T8a =
            () => {
                if (0 === this.Pe?.Index) {
                    var r = ModelManager_1.ModelManager.InfrastructureModel.FireLevel;
                    for (const i of ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(r)
                            .QuestIds) {
                        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i);
                        if (e && e.CanShowInUiPanel()) {
                            UiManager_1.UiManager.OpenView("QuestView", i, () => {
                                var e = ModelManager_1.ModelManager.InfrastructureModel
                                .GetActivityData();
                                e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .RefreshCommonActivityRedDot, e.Id)
                            });
                            break
                        }
                    }
                } else {
                    let e = ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId;
                    0 === e && (e = ModelManager_1.ModelManager.InfrastructureModel.RecommendRoadId);
                    var t, r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(e);
                    3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r.BuildConditionQuestId) ? (
                            t = {
                                MarkType: 43,
                                MarkId: r.MarkId
                            }, WorldMapController_1.WorldMapController.OpenView(2, !1, t)) : SkipTaskManager_1
                        .SkipTaskManager.RunByConfigId(r.JumpId)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIVerticalLayout],
            [3, UE.UIText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISpriteTransition],
            [8, UE.UISprite],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.T8a]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(
                11)
            .SetUIActive(!1)
    }
    async OnBeforeStartAsync() {
        return this.q5m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), () => {
            return new InfrastructureMissionItem_1.InfrastructureMissionItem
        }), Promise.resolve()
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("QuestViewItem", this.GetItem(6))
    }
    Refresh(e) {
        this.Pe = e, RedDotController_1.RedDotController.UnBindGivenUi("QuestViewItem", this.GetItem(6)), 0 ===
            e.Index ? this.X5m() : this.Y5m(), this.LevelSequencePlayer.PlayLevelSequenceByName("Start")
    }
    X5m() {
        this.GetText(0)
            .ShowTextNew("BuildRoadNet_CoreTask"), this.GetItem(6)
            .SetUIActive(!0);
        var e = ModelManager_1.ModelManager.InfrastructureModel,
            r = ConfigManager_1.ConfigManager.InfrastructureConfig,
            t = e.GetCurrentQuestId(),
            i = e.FireLevel,
            a = r.GetLevelConfigById(i),
            n = a.QuestIds.indexOf(t);
        RedDotController_1.RedDotController.BindRedDot("QuestViewItem", this.GetItem(6), void 0, t), this
            .GetText(3)
            .ShowTextNew(a.QuestDescriptions[n]), i < r.GetMaxLevel() && (t = r.GetLevelConfigById(i + 1), this
                .GetText(9)
                .SetUIActive(e.FireExp >= t.Exp)), this.SetSpriteByPath(
                "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity30/ActivityInfrastructure/Main/SP_IconActivityInfrastructure8.SP_IconActivityInfrastructure8",
                this.GetSprite(8), !0)
    }
    Y5m() {
        var e = ModelManager_1.ModelManager.InfrastructureModel,
            r = ConfigManager_1.ConfigManager.InfrastructureConfig;
        this.GetItem(6)
            .SetUIActive(!1);
        let t = e.TracedRoadId;
        0 === t && (t = e.RecommendRoadId);
        var i, a, n = r.GetRoadConfigById(t),
            o = [];
        for ([i, a] of Array.from(n?.Requirement.entries())
            .sort((e, r) => e[0] - r[0])) {
            var s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i);
            o.push({
                DesText: s?.Name ?? "",
                MaxCount: a,
                CurrentCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i)
            })
        }
        this.q5m?.RefreshByData(o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                "BuildRoadNet_RoadTask", e.GetCompleteRoadIds()
                .length, r.GetRoadConfigList()
                .length), this.GetText(0)
            .ShowTextNew("BuildRoadNet_RoadTask"), this.GetText(3)
            .ShowTextNew(n.QuestDescription)
    }
    PlayFocusSequence() {
        this.GetItem(11)
            .SetUIActive(!0), this.LevelSequencePlayer.PlayLevelSequenceByName("Update")
    }
}
exports.InfrastructureMissionPanel = InfrastructureMissionPanel;
//# sourceMappingURL=InfrastructureMissionPanel.js.map
