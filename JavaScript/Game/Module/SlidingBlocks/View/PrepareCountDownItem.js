"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PrepareCountDownItem = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SlidingBlocksUtil_1 = require("../SlidingBlocksUtil");
class PrepareCountDownItem extends CommonMarkItem_1.CommonMarkItem {
    constructor() {
        super(...arguments), this.cz = Vector_1.Vector.Create()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {}
    OnTick(e) {
        var t, r = ModelManager_1.ModelManager.SlidingBlocksModel.GameData,
            i = r.CurTetromino;
        i && 0 === i.GetState() ? (this.SetUiActive(!0), t = i.RemainAimTime * TimeUtil_1.TimeUtil.Millisecond, this.GetText(0)?.SetText(Math.ceil(t).toString()), t = i.GetMaxyInMinos(r.PlayerCoord.X), SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(r.PlayerCoord.X, t ?? i.AnchorCoord.Y, r.OriginTransform, this.cz), this.TargetPosition.Set(this.cz.X, this.cz.Y, this.cz.Z), super.OnTick(e)) : this.SetUiActive(!1)
    }
    ClampToEllipse(e, t) {
        return !0
    }
}
exports.PrepareCountDownItem = PrepareCountDownItem;
//# sourceMappingURL=PrepareCountDownItem.js.map