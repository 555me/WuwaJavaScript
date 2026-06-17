"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourMapItem = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    MotorParkourPlayerMarkItem_1 = require("./Map/MotorParkourPlayerMarkItem");
class MotorParkourMapItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LevelData = e, this.nbf = void 0, this.Wzu = Vector2D_1.Vector2D.Create(), this.Qzu =
            Vector2D_1.Vector2D.Create()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [1, UE.UI2DLineRaw],
            [2, UE.UI2DLineRaw]
        ]
    }
    async OnBeforeStartAsync() {
        this.Wzu.Set(this.LevelData.UiOffset[0], this.LevelData.UiOffset[1]), this.Qzu.Set(this.LevelData
                .CenterOffset[0], this.LevelData.CenterOffset[1]), this.GetItem(0)
            .SetAnchorOffset(this.Wzu.ToUeVector2D());
        var e = [],
            t = (this.nbf = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, e.push(this.nbf
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.DrawMapPathLine(), this.GetItem(3)),
            r = (t.SetAnchorOffset(ModelManager_1.ModelManager.MotorParkourMapModel.EndPointOffset
            .ToUeVector2D()), ModelManager_1.ModelManager.MotorParkourMapModel.EndPointRotator);
        t.K2_AddRelativeRotation(r, !1, void 0, !1), await Promise.all(e)
    }
    DrawMapPathLine() {
        ModelManager_1.ModelManager.MotorParkourMapModel.InitSplinePoints(this.LevelData.SplineId, this
            .LevelData.MapScale, this.Qzu, this.LevelData.SplineStartIndex, this.LevelData.SplineEndIndex);
        var e = ModelManager_1.ModelManager.MotorParkourMapModel.SplinePoints;
        this.GetUiLineRaw(1)
            ?.SetPoints(e)
    }
    UpdatePlayerPosition() {
        this.nbf?.UpdatePosition(this.LevelData.MapScale, this.Qzu);
        var e = ModelManager_1.ModelManager.MotorParkourMapModel.GetPathTakenSplinePoints();
        this.GetUiLineRaw(2)
            ?.SetPoints(e)
    }
}
exports.MotorParkourMapItem = MotorParkourMapItem;
//# sourceMappingURL=MotorParkourMapItem.js.map
