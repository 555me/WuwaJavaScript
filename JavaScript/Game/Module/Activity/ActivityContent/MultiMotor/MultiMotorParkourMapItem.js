"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorParkourMapItem = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    MotorParkourPlayerMarkItem_1 = require("../MotorParkour/View/Item/Map/MotorParkourPlayerMarkItem"),
    numberToComponent = [7, 5, 6];
class MultiMotorParkourMapItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.LevelData = t, this.nbf = void 0, this.bz0 = [], this.Wzu = Vector2D_1.Vector2D.Create(),
            this.Qzu = Vector2D_1.Vector2D.Create(), this.Mi0 = 0, this.Ei0 = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [7, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [1, UE.UI2DLineRaw],
            [2, UE.UI2DLineRaw]
        ]
    }
    async OnBeforeStartAsync() {
        this.Wzu.Set(this.LevelData.UiOffset[0], this.LevelData.UiOffset[1]), this.Qzu.Set(this.LevelData
                .CenterOffset[0], this.LevelData.CenterOffset[1]), this.GetItem(0)
            .SetAnchorOffset(this.Wzu.ToUeVector2D());
        var e = [],
            r = (this.nbf = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, e.push(this.nbf
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), ModelManager_1.ModelManager.OnlineModel.GetTeamList());
        const o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        var i = r.find(t => t.PlayerId === o)
            ?.PlayerNumber ?? 0;
        for (let t = 0; t < numberToComponent.length; t++) {
            const M = t + 1;
            var s, a, h = this.GetItem(numberToComponent[t]);
            M === i ? h.SetUIActive(!1) : (s = r.find(t => t.PlayerNumber === M), a =
                new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, e.push(a
                    .CreateThenShowByActorAsync(h.GetOwner())), a.PlayerId = s?.PlayerId ?? 0, this.bz0
                .push(a))
        }
        this.DrawMapPathLine();
        var t = this.GetItem(3),
            n = (t.SetAnchorOffset(ModelManager_1.ModelManager.MotorParkourMapModel.EndPointOffset
            .ToUeVector2D()), ModelManager_1.ModelManager.MotorParkourMapModel.EndPointRotator);
        t.K2_AddRelativeRotation(n, !1, void 0, !1), await Promise.all(e)
    }
    DrawMapPathLine() {
        ModelManager_1.ModelManager.MotorParkourMapModel.InitSplinePoints(this.LevelData.SplineId, this
            .LevelData.MapScale, this.Qzu, this.LevelData.SplineStartIndex, this.LevelData.SplineEndIndex);
        var t = ModelManager_1.ModelManager.MotorParkourMapModel.SplinePoints;
        this.GetUiLineRaw(1)
            ?.SetPoints(t), this.Mi0 = t.Num()
    }
    UpdatePlayerPosition() {
        this.nbf?.UpdatePosition(this.LevelData.MapScale, this.Qzu);
        for (const e of this.bz0) e.UpdateOthersPosition(this.LevelData.MapScale, this.Qzu);
        var t = ModelManager_1.ModelManager.MotorParkourMapModel.GetPathTakenSplinePoints();
        this.GetUiLineRaw(2)
            ?.SetPoints(t), this.Ei0 !== t.Num() && (this.Ei0 = t.Num(), ActivityControllerHolder_1
                .ActivityControllerHolder.MultiMotorController.MotorOnlineProgressReportPush(this.LevelData
                    .Config.InstId, this.Ei0 / this.Mi0 * 1e4))
    }
}
exports.MultiMotorParkourMapItem = MultiMotorParkourMapItem;
//# sourceMappingURL=MultiMotorParkourMapItem.js.map
