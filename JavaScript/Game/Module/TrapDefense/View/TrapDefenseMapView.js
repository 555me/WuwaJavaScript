"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMapView = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    TrapDefenseCampsiteHpPanel_1 = require("../../GameMainView/TrapDefense/ChildPanel/TrapDefenseCampsiteHpPanel"),
    TrapDefenseMiniMapPanel_1 = require("../../GameMainView/TrapDefense/ChildPanel/TrapDefenseMiniMapPanel"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class TrapDefenseMapView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MiniMap = new TrapDefenseMiniMapPanel_1.TrapDefenseMiniMapPanel, this
            .CampsiteHpPanel = new TrapDefenseCampsiteHpPanel_1.TrapDefenseCampsiteHpPanel, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.AMo]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.MiniMap.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), this.CampsiteHpPanel.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner())])
    }
    OnStart() {
        this.RJc(), this.A0d()
    }
    OnBeforeShow() {
        this.CampsiteHpPanel.ShowBattleChildViewPanel()
    }
    OnAfterHide() {
        this.CampsiteHpPanel.HideBattleChildViewPanel()
    }
    OnBeforeDestroy() {
        this.MiniMap.Reset(), this.CampsiteHpPanel.Reset()
    }
    RJc() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel,
            i = e.GetCurInstToLevelData(),
            i = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseWavesByLevelId(i.Id),
            e = e.BattleData.GetBehaviorTreeVarToNumber(IQuest_1.ETrapDefenseSystemVarType.Batch);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "TowerDefense_Map_Progress_Text", e, i.length)
    }
    A0d() {
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetEntityPositions(),
            i = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseWarningDistance();
        let r = !1;
        if (e && 0 < e.length)
            for (const a of e)
                if (a.Distance <= i) {
                    r = !0;
                    break
                } this.CampsiteHpPanel.SetWarningItemActive(r), this.CampsiteHpPanel.SetLightItemActive(!1)
    }
}
exports.TrapDefenseMapView = TrapDefenseMapView;
//# sourceMappingURL=TrapDefenseMapView.js.map
