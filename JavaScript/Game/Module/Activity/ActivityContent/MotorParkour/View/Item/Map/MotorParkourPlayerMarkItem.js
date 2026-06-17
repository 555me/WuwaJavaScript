"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourPlayerMarkItem = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../../../Core/Utils/Math/Vector2D"),
    ModelManager_1 = require("../../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase"),
    GeneralLogicTreeUtil_1 = require("../../../../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    MapUtil_1 = require("../../../../../../Map/MapUtil"),
    PLAYER_ROTATE_UPDATE_THRESHOLD = 10;
class MotorParkourPlayerMarkItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PlayerId = 0, this.Hzu = Vector2D_1.Vector2D.Create(0, 0), this.hN_ = new UE
            .Rotator(0, 0, 0)
    }
    UpdatePosition(e, r) {
        var t, i, o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        o?.Valid && (o = o.Entity.GetComponent(3)) && (i = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil
            .GetPlayerLocation() ?? Vector_1.Vector.ZeroVectorProxy, i = MapUtil_1.MapUtil
            .WorldPosition2UiPosition2D(new Vector2D_1.Vector2D(i.X, i.Y)), t = Vector2D_1.Vector2D
        .Create(), i.Multiply(e, t)
            .Subtraction(r, t), this.SetAnchorOffset(t), i = -(o.ActorRotationProxy.Yaw + 90), Math.abs(this
                .hN_.Yaw - i) > PLAYER_ROTATE_UPDATE_THRESHOLD) && (this.hN_.Yaw = i, this.RootItem
            .SetUIRelativeRotation(this.hN_))
    }
    UpdateOthersPosition(e, r) {
        var t, i;
        !this.PlayerId || !(t = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(this.PlayerId)
            ?.GetLocation()) || t.Equals(Vector_1.Vector.ZeroVectorProxy) ? this.SetUiActive(!1) : (this
            .SetUiActive(!0), t = MapUtil_1.MapUtil.WorldPosition2UiPosition2D(new Vector2D_1.Vector2D(t.X,
                t.Y)), i = Vector2D_1.Vector2D.Create(), t.Multiply(e, i)
            .Subtraction(r, i), this.SetAnchorOffset(i))
    }
    SetAnchorOffset(e, r) {
        if (!e.Equals(this.Hzu)) {
            var t = this.GetRootItem();
            if (void 0 !== t && t.SetAnchorOffset(e.ToUeVector2D()), void 0 !== r)
                for (const i of r) i.SetAnchorOffset(e.ToUeVector2D());
            this.Hzu.Set(e.X, e.Y)
        }
    }
}
exports.MotorParkourPlayerMarkItem = MotorParkourPlayerMarkItem;
//# sourceMappingURL=MotorParkourPlayerMarkItem.js.map
