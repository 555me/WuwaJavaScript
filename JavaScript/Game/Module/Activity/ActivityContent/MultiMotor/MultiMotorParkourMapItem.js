"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorParkourMapItem = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    MotorParkourPlayerMarkItem_1 = require("../MotorParkour/View/Item/Map/MotorParkourPlayerMarkItem");
class MultiMotorParkourMapItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.LevelData = t, this.nbf = void 0, this.jjp = void 0, this.$jp = void 0, this.Wzu = Vector2D_1.Vector2D.Create(), this.Qzu = Vector2D_1.Vector2D.Create(), this.Wjp = 0, this.Kjp = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [1, UE.UI2DLineRaw],
            [2, UE.UI2DLineRaw]
        ]
    }
    async OnBeforeStartAsync() {
        this.Wzu.Set(this.LevelData.UiOffset[0], this.LevelData.UiOffset[1]), this.Qzu.Set(this.LevelData.CenterOffset[0], this.LevelData.CenterOffset[1]), this.GetItem(0).SetAnchorOffset(this.Wzu.ToUeVector2D());
        var t = [],
            i = (this.nbf = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, t.push(this.nbf.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), this.jjp = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, t.push(this.jjp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), this.$jp = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, t.push(this.$jp.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())), ModelManager_1.ModelManager.OnlineModel.GetTeamList()),
            e = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        for (const s of i) s.PlayerId !== e && (this.jjp.PlayerId ? this.$jp.PlayerId || (this.$jp.PlayerId = s.PlayerId) : this.jjp.PlayerId = s.PlayerId);
        this.jjp.SetUiActive(0 < this.jjp.PlayerId), this.$jp.SetUiActive(0 < this.$jp.PlayerId), this.DrawMapPathLine();
        var i = this.GetItem(3),
            r = (i.SetAnchorOffset(ModelManager_1.ModelManager.MotorParkourMapModel.EndPointOffset.ToUeVector2D()), ModelManager_1.ModelManager.MotorParkourMapModel.EndPointRotator);
        i.K2_AddRelativeRotation(r, !1, void 0, !1), await Promise.all(t)
    }
    DrawMapPathLine() {
        ModelManager_1.ModelManager.MotorParkourMapModel.InitSplinePoints(this.LevelData.SplineId, this.LevelData.MapScale, this.Qzu, this.LevelData.SplineStartIndex, this.LevelData.SplineEndIndex);
        var t = ModelManager_1.ModelManager.MotorParkourMapModel.SplinePoints;
        this.GetUiLineRaw(1)?.SetPoints(t), this.Wjp = t.Num()
    }
    UpdatePlayerPosition() {
        this.nbf?.UpdatePosition(this.LevelData.MapScale, this.Qzu), this.jjp?.UpdateOthersPosition(this.LevelData.MapScale, this.Qzu), this.$jp?.UpdateOthersPosition(this.LevelData.MapScale, this.Qzu);
        var t = ModelManager_1.ModelManager.MotorParkourMapModel.GetPathTakenSplinePoints();
        this.GetUiLineRaw(2)?.SetPoints(t), this.Kjp !== t.Num() && (this.Kjp = t.Num(), ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController.MotorOnlineProgressReportPush(this.LevelData.Config.InstId, this.Kjp / this.Wjp * 1e4))
    }
}
exports.MultiMotorParkourMapItem = MultiMotorParkourMapItem;
//# sourceMappingURL=MultiMotorParkourMapItem.js.map